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

const dataFile = path.join(process.cwd(), "data", "portfolio.json");
const dataDirectory = path.dirname(dataFile);

/**
 * Read and validate the portfolio content. `cache` dedupes the read between
 * `generateMetadata`, the page, and any other server code in the same request.
 */
export const getPortfolio = cache(async (): Promise<Portfolio> => {
  let raw: string;

  try {
    raw = await readFile(dataFile, "utf8");
  } catch {
    throw new Error(
      `Portfolio content was not found at ${dataFile}. Restore data/portfolio.json and try again.`,
    );
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(
      "data/portfolio.json is not valid JSON. Fix the syntax and try again.",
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
      "data/portfolio.json does not match the content schema. Open the admin panel to fix the affected fields.",
    );
  }

  return result.data;
});

/**
 * Validate and atomically persist content. A temporary file is written first
 * so a failed write never leaves the live JSON truncated.
 */
export async function savePortfolio(content: Portfolio): Promise<void> {
  const validated = portfolioSchema.parse(content);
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
