/**
 * Shared project image limits. Kept free of Node-only imports so the admin
 * client can validate files before sending them to the upload action.
 */

export const PROJECT_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

export const PROJECT_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
] as const;

export const PROJECT_IMAGE_ACCEPT = PROJECT_IMAGE_MIME_TYPES.join(",");

export const PROJECT_IMAGE_SIZE_LABEL = "5 MB";

export const PROJECT_IMAGE_TYPE_LABEL = "JPG, PNG, WebP, GIF, or AVIF";
