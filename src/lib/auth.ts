import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE = "kv_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8;

type SessionPayload = {
  exp: number;
};

function getSecret(): string | null {
  return process.env.AUTH_SECRET?.trim() || null;
}

function getAdminPassword(): string | null {
  return process.env.ADMIN_PASSWORD ?? null;
}

export function isAdminConfigured(): boolean {
  return Boolean(getAdminPassword() && getSecret());
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function verifyPassword(input: string): boolean {
  const expected = getAdminPassword();

  if (!expected) {
    return false;
  }

  // Hash both values first so the comparison is always the same length.
  const suppliedHash = createHash("sha256").update(input).digest();
  const expectedHash = createHash("sha256").update(expected).digest();

  return timingSafeEqual(suppliedHash, expectedHash);
}

export async function createSession(): Promise<void> {
  const secret = getSecret();

  if (!secret) {
    throw new Error("AUTH_SECRET is not configured.");
  }

  const payload: SessionPayload = {
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const token = `${encoded}.${sign(encoded, secret)}`;
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function isAuthenticated(): Promise<boolean> {
  const secret = getSecret();

  if (!secret) {
    return false;
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return false;
  }

  const [encoded, signature] = token.split(".");

  if (!encoded || !signature) {
    return false;
  }

  const expected = Buffer.from(sign(encoded, secret), "base64url");
  const supplied = Buffer.from(signature, "base64url");

  if (expected.length !== supplied.length) {
    return false;
  }

  if (!timingSafeEqual(expected, supplied)) {
    return false;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as SessionPayload;

    return typeof payload.exp === "number" && payload.exp > Date.now();
  } catch {
    return false;
  }
}
