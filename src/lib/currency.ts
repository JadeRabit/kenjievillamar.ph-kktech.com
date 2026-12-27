export const FALLBACK_USD_TO_PHP = 64.18;

const RATE_ENDPOINT = "https://open.er-api.com/v6/latest/USD";
const RATE_TTL_MS = 6 * 60 * 60 * 1000;
const FALLBACK_TTL_MS = 5 * 60 * 1000;

export type Currency = "PHP" | "USD";

export type ExchangeRate = {
  /** How many Philippine pesos one US dollar buys. */
  rate: number;
  /** Formatted date the rate was last updated, when available. */
  asOf: string | null;
  source: "live" | "reference";
};

type CachedRate = {
  value: ExchangeRate;
  expiresAt: number;
};

let cachedRate: CachedRate | null = null;

const referenceRate: ExchangeRate = {
  rate: FALLBACK_USD_TO_PHP,
  asOf: null,
  source: "reference",
};

function formatRateDate(unixSeconds: unknown) {
  if (typeof unixSeconds !== "number" || !Number.isFinite(unixSeconds)) {
    return null;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(unixSeconds * 1000));
}

/**
 * Fetch the USD → PHP rate on the server with a short in-memory cache.
 * Falls back to the reference rate so pricing never breaks if the API is down.
 */
export async function getExchangeRate(): Promise<ExchangeRate> {
  if (cachedRate && cachedRate.expiresAt > Date.now()) {
    return cachedRate.value;
  }

  try {
    const response = await fetch(RATE_ENDPOINT, {
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) {
      throw new Error(`Exchange rate request failed with ${response.status}.`);
    }

    const payload: unknown = await response.json();
    const data = payload as {
      rates?: { PHP?: unknown };
      time_last_update_unix?: unknown;
    };
    const rate = data.rates?.PHP;

    if (typeof rate !== "number" || !Number.isFinite(rate) || rate < 20 || rate > 200) {
      throw new Error("Exchange rate response did not include a valid PHP rate.");
    }

    const value: ExchangeRate = {
      rate,
      asOf: formatRateDate(data.time_last_update_unix),
      source: "live",
    };

    cachedRate = { value, expiresAt: Date.now() + RATE_TTL_MS };
    return value;
  } catch {
    cachedRate = { value: referenceRate, expiresAt: Date.now() + FALLBACK_TTL_MS };
    return referenceRate;
  }
}

export function formatMoney(amount: number, currency: Currency) {
  const rounded = Math.max(currency === "USD" ? 1 : 0, Math.round(amount));
  const formatted = rounded.toLocaleString("en-US");
  return currency === "PHP" ? `₱${formatted}` : `$${formatted}`;
}

export function convertPesoToUsd(amountPhp: number, rate: number) {
  return Math.round(amountPhp / rate);
}

/**
 * Format a PHP price range for display. USD conversions are rounded to the
 * nearest whole dollar so converted ranges stay easy to scan.
 */
export function formatPriceRange(
  minPhp: number,
  maxPhp: number,
  currency: Currency,
  rate: number,
) {
  if (currency === "USD") {
    const minUsd = convertPesoToUsd(minPhp, rate);
    const maxUsd = convertPesoToUsd(maxPhp, rate);

    if (minUsd === maxUsd) return formatMoney(minUsd, "USD");
    return `${formatMoney(minUsd, "USD")} – ${formatMoney(maxUsd, "USD")}`;
  }

  if (minPhp === maxPhp) return formatMoney(minPhp, "PHP");
  return `${formatMoney(minPhp, "PHP")} – ${formatMoney(maxPhp, "PHP")}`;
}
