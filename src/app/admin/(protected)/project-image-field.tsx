"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ImageIcon, Loader2, Trash2, Upload } from "lucide-react";
import { uploadProjectImageAction } from "@/app/admin/actions";
import {
  PROJECT_IMAGE_ACCEPT,
  PROJECT_IMAGE_MAX_BYTES,
  PROJECT_IMAGE_MIME_TYPES,
  PROJECT_IMAGE_SIZE_LABEL,
  PROJECT_IMAGE_TYPE_LABEL,
} from "@/lib/project-image-rules";

export function ProjectImageField({
  value,
  onChange,
  alt,
}: {
  value: string;
  onChange: (value: string) => void;
  alt?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;

    setError(null);

    if (
      !(PROJECT_IMAGE_MIME_TYPES as readonly string[]).includes(file.type)
    ) {
      setError(`Unsupported file type. Use ${PROJECT_IMAGE_TYPE_LABEL}.`);
      return;
    }

    if (file.size > PROJECT_IMAGE_MAX_BYTES) {
      setError(
        `That image is larger than ${PROJECT_IMAGE_SIZE_LABEL}. Choose a smaller file.`,
      );
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const result = await uploadProjectImageAction(formData);

      if (result.status === "success") {
        onChange(result.url);
      } else {
        setError(result.message);
      }
    } catch {
      setError("The upload failed. Check your connection and try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
        Cover image
      </span>

      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl border border-border/80 bg-background/60 sm:w-56">
          {value ? (
            <Image
              src={value}
              alt={alt ? `${alt} cover preview` : "Project cover preview"}
              fill
              unoptimized
              sizes="224px"
              className="object-cover object-top"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground/50">
              <ImageIcon size={22} aria-hidden="true" />
              <span className="font-mono text-[9px] uppercase tracking-[0.18em]">
                No image yet
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept={PROJECT_IMAGE_ACCEPT}
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                void handleFile(file);
              }}
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-foreground transition-colors hover:border-accent/60 hover:text-accent disabled:cursor-wait disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 size={12} className="animate-spin" aria-hidden="true" />
              ) : (
                <Upload size={12} aria-hidden="true" />
              )}
              {uploading
                ? "Uploading…"
                : value
                  ? "Replace image"
                  : "Upload image"}
            </button>

            {value ? (
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  onChange("");
                }}
                disabled={uploading}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-red-400/50 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={12} aria-hidden="true" />
                Remove
              </button>
            ) : null}
          </div>

          <p className="text-[11px] leading-relaxed text-muted-foreground/70">
            {PROJECT_IMAGE_TYPE_LABEL} · max {PROJECT_IMAGE_SIZE_LABEL}. Shown as
            the card cover, and as the poster while the live preview loads.
          </p>

          {error ? (
            <p
              role="alert"
              className="rounded-xl border border-red-400/30 bg-red-400/[0.08] px-3 py-2 text-[11px] leading-relaxed text-red-200"
            >
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
