"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createSession,
  destroySession,
  isAdminConfigured,
  isAuthenticated,
  verifyPassword,
} from "@/lib/auth";
import { portfolioSchema } from "@/lib/portfolio-schema";
import {
  cleanupUnusedProjectImages,
  saveProjectImage,
} from "@/lib/project-images";
import { savePortfolio } from "@/lib/portfolio-store";

export type LoginState = {
  error?: string;
};

export type SaveState = {
  status: "idle" | "success" | "error";
  message?: string;
  issues?: string[];
};

export type UploadState =
  | { status: "success"; url: string }
  | { status: "error"; message: string };

export async function uploadProjectImageAction(
  formData: FormData,
): Promise<UploadState> {
  if (!(await isAuthenticated())) {
    return {
      status: "error",
      message: "Your session has expired. Sign in again to upload images.",
    };
  }

  const file = formData.get("file");

  if (!(file instanceof File)) {
    return { status: "error", message: "Choose an image file to upload." };
  }

  try {
    const result = await saveProjectImage(file);

    if (!result.ok) {
      return { status: "error", message: result.message };
    }

    return { status: "success", url: result.url };
  } catch (error) {
    console.error("Failed to save project image:", error);

    return {
      status: "error",
      message:
        "The image could not be saved. Check the server logs and try again.",
    };
  }
}

export async function loginAction(
  _previousState: LoginState | null,
  formData: FormData,
): Promise<LoginState> {
  if (!isAdminConfigured()) {
    return {
      error:
        "Admin access is not configured yet. Add ADMIN_PASSWORD and AUTH_SECRET to .env.local, then restart the server.",
    };
  }

  const password = String(formData.get("password") ?? "");

  if (!verifyPassword(password)) {
    return { error: "That password does not match. Please try again." };
  }

  await createSession();
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}

export async function savePortfolioAction(
  _previousState: SaveState,
  formData: FormData,
): Promise<SaveState> {
  if (!(await isAuthenticated())) {
    return {
      status: "error",
      message: "Your session has expired. Sign in again to keep editing.",
    };
  }

  const payload = formData.get("payload");

  if (typeof payload !== "string" || payload.length === 0) {
    return {
      status: "error",
      message: "Nothing was submitted. Reload the page and try again.",
    };
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(payload);
  } catch {
    return {
      status: "error",
      message: "The editor sent invalid JSON. Reload the page and try again.",
    };
  }

  const result = portfolioSchema.safeParse(parsed);

  if (!result.success) {
    const issues = result.error.issues.slice(0, 10).map((issue) => {
      const field = issue.path.length > 0 ? issue.path.join(".") : "content";
      return `${field}: ${issue.message}`;
    });

    console.warn("Portfolio save rejected by validation:", issues);

    return {
      status: "error",
      message: "Some fields need attention before this can be saved.",
      issues,
    };
  }

  try {
    await savePortfolio(result.data);
  } catch (error) {
    console.error("Failed to save portfolio content:", error);

    return {
      status: "error",
      message:
        "The content could not be saved. Check the server logs and try again.",
    };
  }

  // Replaced, removed, or discarded uploads are cleaned up after a good save.
  await cleanupUnusedProjectImages(result.data).catch((error) => {
    console.error("Failed to clean up unused project images:", error);
  });

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/services");
  revalidatePath("/admin");

  return {
    status: "success",
    message: "Saved. Your public site is up to date.",
  };
}
