# Work Section — Image Upload, Live Link & Live Preview

Date: 2026-12-19
Status: Approved & implemented (2026-12-19)

## Intent

Make every Work (Projects) entry richer and verifiable. From the admin panel the
owner can upload a cover image and set a live URL for a project. Visitors then
see the project's live site directly — embedded in the card, in a full preview
panel, and through a direct link — with an automatic **LIVE** indicator. Text
editing for the section already exists in `/admin` → Projects.

## What was agreed in the conversation

- Asked for: editable Work section, image upload, live link so visitors can see
  a live view, and a system-generated LIVE tag (not editable).
- User chose **options 1–3 together**:
  1. LIVE badge + direct "Open live site" link (new tab)
  2. Embedded live iframe preview inside the project card
  3. "Live view" button that opens a large preview modal (iframe) with an
     "Open in new tab" fallback

## Goals

- Per-project cover image upload in `/admin` → Projects (upload, replace,
  remove), stored on disk and served locally.
- Per-project Live URL field, validated, optional.
- Work cards on `/` and `/projects`:
  - Cover image when uploaded (existing generated visual as fallback).
  - Inline live iframe preview when the live URL allows embedding.
  - Automatic LIVE badge (system-derived, never typed).
  - "Live view" modal with large iframe + loading/fallback states.
  - "Open live site" link that always opens the live URL in a new tab.
- Existing `data/portfolio.json` stays valid; no manual JSON edits needed.

## Non-goals

- No remote image URLs, image library, or cropping tool — upload only, one
  image per project.
- No changes to other sections or to the existing custom project link button.
- No third-party screenshot service; the owner uploads the cover image.
- Still file-backed; no database.

## Constraints / anti-goals

- Uploads only from an authenticated admin session; validate MIME type, magic
  bytes, and size (5 MB); generated filenames only (no path traversal).
- Existing JSON must keep passing schema validation (new fields default to "").
- Sites that block framing must never leave a broken blank preview: the cover
  image / generated visual stays as poster, and the modal shows a fallback with
  "Open live site".

## Approaches considered

- **A. Live link button only** — simplest and works everywhere, but no
  in-page live view.
- **B. Inline iframe only** — shows the live site immediately in the card, but
  many sites block framing and interacting inside a card is cramped.
- **C. Modal preview + link** — clean, but the live site is not visible until
  the visitor clicks.
- **Chosen: layered combination of 1–3** — the uploaded image (or generated
  visual) is the poster; the card embeds the live site when the site permits
  it; "Live view" opens a full interactive preview panel; "Open live site" is
  always available. This matches the user's request for all three options.

## Design

### Data & schema

- Add two string fields to each `projects.items[]` entry:
  - `image`: `""` or `/uploads/projects/<filename>` (default `""`)
  - `liveUrl`: `""` or a valid `http://` / `https://` URL (default `""`)
- `isLive` is derived from `liveUrl !== ""`. The LIVE badge is rendered by the
  system only.

### Image uploads

- Admin Projects tab gets a "Cover image" control: preview, Upload / Replace
  button, Remove button, size/type hints and inline error message.
- Selecting a file calls an auth-checked server action
  (`uploadProjectImageAction`). The file is validated (JPEG, PNG, WebP, AVIF,
  GIF; max 5 MB; magic-byte check) and saved to `data/uploads/projects/` with a
  random filename + original extension. Returns the public path
  `/uploads/projects/<filename>`.
- A route handler serves that path from disk with the right content type and
  immutable cache headers.
- Raise `experimental.serverActions.bodySizeLimit` to `8mb` in
  `next.config.ts` so uploads pass the default 1 MB action limit.
- Uploading only updates `project.image` in editor state; the existing **Save
  changes** button persists `data/portfolio.json`. After a successful save,
  files in the uploads folder that are no longer referenced are deleted
  (covers replace, remove, and discarded drafts).
- `data/uploads` is added to `.gitignore`.

### Live URL & embed check

- Admin Projects tab gets a "Live URL" field with a hint that it enables the
  LIVE badge and live preview.
- Server helper `allowsEmbedding(url)` fetches the URL (GET, redirects
  followed, 3 s timeout, in-memory cache 10 min) and inspects
  `X-Frame-Options` and CSP `frame-ancestors`. Checks run in parallel for live
  items during page render.

### Work cards

- Media frame keeps the current gradient, glow, watermark, and browser chrome.
  - With an uploaded image: the image fills the browser content area (cropped,
    top-aligned) as the cover.
  - Without an image: the existing generated faux-dashboard visual.
  - Browser bar shows the live hostname instead of the empty pill, and the LIVE
    badge (green pulsing dot + "LIVE") on the right when live; otherwise the
    existing "Preview" label.
- When live and embeddable: an embedded iframe loads lazily when the card nears
  the viewport, fades in over the cover/poster, and is non-interactive
  (`pointer-events-none`, desktop-scaled for a thumbnail-like view).
- Clicking the media of a live project opens the preview modal; hover shows a
  "Live preview" affordance.
- Actions for live projects: "Live view" pill button (opens modal) + "Open live
  site ↗" (new tab). The existing custom link row remains below.
- Both the home section (first 4) and `/projects` archive use the same card
  component.

### Live preview modal

- Portal-rendered accessible dialog: backdrop click, Escape, close button,
  body scroll lock, focus returns to trigger.
- Header: project title, live URL/host, LIVE badge, "Open live site" button,
  close.
- Body:
  - Embeddable: iframe with loading spinner; slow-load timeout shows a notice
    with "Open live site"; persistent small footer hint "Preview not working?
    Open live site ↗".
  - Not embeddable: designed fallback panel explaining the site blocks
    embedding, with a prominent "Open live site" button. No blank iframe.

### Files affected

- `src/lib/portfolio-schema.ts` — new project fields.
- `src/lib/project-image-rules.ts` (new) — client-safe upload limits/type list.
- `src/lib/project-images.ts` (new) — upload validation, save, cleanup, read.
- `src/lib/embed-check.ts` (new) — `allowsEmbedding`.
- `src/lib/project-url.ts` (new) — live URL helpers (`isLiveProject`,
  `getLiveAddress`).
- `src/app/uploads/projects/[filename]/route.ts` (new) — serve uploads.
- `src/app/admin/actions.ts` — upload action, cleanup after save.
- `src/components/live-badge.tsx` (new) — system LIVE indicator.
- `src/components/project-card.tsx` (new, client) — media, inline preview,
  actions.
- `src/components/live-preview-modal.tsx` (new, client) — preview dialog.
- `src/components/projects.tsx` — async `ProjectList` runs embed checks and
  renders the new card; footer unchanged.
- `src/app/admin/(protected)/project-image-field.tsx` (new, client) — cover
  image control.
- `src/app/admin/(protected)/panels.tsx` — image control, Live URL field,
  defaults for new projects.
- `next.config.ts`, `.gitignore`.

## Verification

- `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Run the dev server and check `/` and `/projects` render with existing
  content.
- Exercise the admin upload / save / replace / remove flow and confirm files
  appear under `data/uploads/projects/` and are served at `/uploads/...`.
