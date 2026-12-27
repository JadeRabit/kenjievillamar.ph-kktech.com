/**
 * Best-effort server-side check for whether a live site allows being shown in
 * an iframe. Inspected headers:
 *  - X-Frame-Options
 *  - Content-Security-Policy: frame-ancestors
 *
 * Results are cached in memory so page renders do not re-fetch the same site
 * on every request. When the check cannot confirm embedding, the UI falls back
 * to the cover image and always offers "Open live site".
 */

const CACHE_TTL_MS = 10 * 60 * 1000;
const FETCH_TIMEOUT_MS = 3000;
const MAX_CACHE_ENTRIES = 100;

type CacheEntry = {
  allowed: boolean;
  expiresAt: number;
};

const cache = new Map<string, CacheEntry>();
const pending = new Map<string, Promise<boolean>>();

function blockedByXFrameOptions(value: string): boolean {
  return value
    .toLowerCase()
    .split(",")
    .map((token) => token.trim())
    .some(
      (token) =>
        token === "deny" || token === "sameorigin" || token.startsWith("allow-from"),
    );
}

function blockedByFrameAncestors(value: string): boolean {
  const directive = value
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.toLowerCase().startsWith("frame-ancestors"));

  if (!directive) {
    return false;
  }

  const sources = directive
    .split(/\s+/)
    .slice(1)
    .map((source) => source.toLowerCase());

  return !sources.includes("*");
}

async function checkEmbedding(url: URL): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      cache: "no-store",
      signal: controller.signal,
      headers: {
        accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 PortfolioLivePreview/1.0",
      },
    });

    // Only the response headers matter; release the body immediately.
    void response.body?.cancel().catch(() => undefined);

    if (response.status >= 500) {
      return false;
    }

    const xFrameOptions = response.headers.get("x-frame-options");

    if (xFrameOptions && blockedByXFrameOptions(xFrameOptions)) {
      return false;
    }

    const csp = response.headers.get("content-security-policy");

    if (csp && blockedByFrameAncestors(csp)) {
      return false;
    }

    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function allowsEmbedding(rawUrl: string): Promise<boolean> {
  let url: URL;

  try {
    url = new URL(rawUrl);
  } catch {
    return false;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return false;
  }

  const key = url.toString();
  const now = Date.now();
  const cached = cache.get(key);

  if (cached && cached.expiresAt > now) {
    return cached.allowed;
  }

  const inFlight = pending.get(key);

  if (inFlight) {
    return inFlight;
  }

  const check = checkEmbedding(url)
    .then((allowed) => {
      cache.set(key, { allowed, expiresAt: Date.now() + CACHE_TTL_MS });

      if (cache.size > MAX_CACHE_ENTRIES) {
        for (const [cacheKey, entry] of cache) {
          if (entry.expiresAt <= Date.now()) {
            cache.delete(cacheKey);
          }
        }
      }

      return allowed;
    })
    .finally(() => {
      pending.delete(key);
    });

  pending.set(key, check);

  return check;
}
