import { cache } from "react";
import {
  copyFile,
  mkdir,
  readFile,
  rename,
  unlink,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { portfolioSchema, type Portfolio } from "./portfolio-schema";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase";

const dataFile = path.join(process.cwd(), "data", "portfolio.json");
const dataDirectory = path.dirname(dataFile);

const contentTable = "portfolio_content";
const contentRowId = "main";

async function readLocalRaw(): Promise<string> {
  try {
    return await readFile(dataFile, "utf8");
  } catch {
    throw new Error(
      `Portfolio content was not found at ${dataFile}. Restore data/portfolio.json and try again.`,
    );
  }
}

async function readSupabaseRaw(): Promise<string | null> {
  const { data, error } = await getSupabaseAdmin()
    .from(contentTable)
    .select("content")
    .eq("id", contentRowId)
    .maybeSingle();

  if (error) {
    throw new Error(
      `Could not load portfolio content from Supabase: ${error.message}`,
    );
  }

  return data ? JSON.stringify(data.content) : null;
}

/**
 * Read and validate the portfolio content. Uses Supabase when configured and
 * falls back to the bundled `data/portfolio.json` until the first save. `cache`
 * dedupes the read between `generateMetadata`, the page, and other server code
 * in the same request.
 */
export const getPortfolio = cache(async (): Promise<Portfolio> => {
  let raw: string | null = null;

  if (isSupabaseConfigured()) {
    raw = await readSupabaseRaw();
  }

  if (raw === null) {
    raw = await readLocalRaw();
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(
      "Portfolio content is not valid JSON. Fix the syntax and try again.",
    );
  }

  const result = portfolioSchema.safeParse(parsed);

  if (!result.success) {
    console.error(
      "Portfolio content failed validation:",
      result.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    );
    throw new Error(
      "Portfolio content does not match the content schema. Open the admin panel to fix the affected fields.",
    );
  }

  return result.data;
});

/**
 * Validate and persist content. With Supabase configured the document is
 * upserted into `portfolio_content`; otherwise it is written atomically to
 * `data/portfolio.json` (a temporary file is written first so a failed write
 * never leaves the live JSON truncated).
 */
export async function savePortfolio(content: Portfolio): Promise<void> {
  const validated = portfolioSchema.parse(content);

  if (isSupabaseConfigured()) {
    const { error } = await getSupabaseAdmin()
      .from(contentTable)
      .upsert(
        {
          id: contentRowId,
          content: validated,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" },
      );

    if (error) {
      throw new Error(
        `Could not save portfolio content to Supabase: ${error.message}`,
      );
    }

    return;
  }

  const serialized = `${JSON.stringify(validated, null, 2)}\n`;
  const temporaryFile = `${dataFile}.${process.pid}.tmp`;

  await mkdir(dataDirectory, { recursive: true });
  await writeFile(temporaryFile, serialized, "utf8");

  try {
    await rename(temporaryFile, dataFile);
  } catch {
    // Windows can refuse to rename over an existing file in some setups.
    await copyFile(temporaryFile, dataFile);
    await unlink(temporaryFile).catch(() => undefined);
  }
}
