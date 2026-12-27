"use client";

import { useId, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
} from "lucide-react";

const controlClass =
  "w-full rounded-xl border border-border/80 bg-background/60 px-3.5 py-2.5 text-sm text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] placeholder:text-muted-foreground/40 transition-colors focus:border-accent focus:outline-none";

const labelClass =
  "block font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground";

const hintClass = "mt-1.5 text-[11px] leading-relaxed text-muted-foreground/70";

const miniButtonClass =
  "flex h-7 w-7 items-center justify-center rounded-lg border border-border/70 text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30";

export function Field({
  label,
  value,
  onChange,
  placeholder,
  hint,
  multiline = false,
  rows = 3,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  multiline?: boolean;
  rows?: number;
  type?: "text" | "email" | "url" | "number";
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={rows}
          aria-describedby={hintId}
          className={`${controlClass} mt-2 resize-y leading-relaxed`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          aria-describedby={hintId}
          className={`${controlClass} mt-2`}
        />
      )}
      {hint ? (
        <p id={hintId} className={hintClass}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  onChange,
  options,
  hint,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
  hint?: string;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative mt-2">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value as T)}
          aria-describedby={hintId}
          className={`${controlClass} appearance-none pr-10`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
      </div>
      {hint ? (
        <p id={hintId} className={hintClass}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-border/70 bg-card/40 p-5 md:p-6">
      <div className="mb-5">
        <h2 className="font-display text-lg font-medium tracking-tight text-foreground">
          {title}
        </h2>
        {description ? (
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

function MiniButton({
  label,
  onClick,
  disabled,
  danger = false,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`${miniButtonClass} ${
        danger ? "hover:border-red-400/50 hover:text-red-300" : ""
      }`}
    >
      {children}
    </button>
  );
}

export function Repeater<T>({
  title,
  description,
  items,
  onChange,
  createItem,
  renderItem,
  itemLabel,
  minItems = 1,
  maxItems = 50,
  addLabel,
  pageSize,
}: {
  title: string;
  description?: string;
  items: T[];
  onChange: (items: T[]) => void;
  createItem: () => T;
  renderItem: (
    item: T,
    index: number,
    update: (item: T) => void,
  ) => ReactNode;
  itemLabel?: (item: T, index: number) => string;
  minItems?: number;
  maxItems?: number;
  addLabel?: string;
  pageSize?: number;
}) {
  const [page, setPage] = useState(0);

  const pageCount = pageSize
    ? Math.max(1, Math.ceil(items.length / pageSize))
    : 1;
  const currentPage = Math.min(page, pageCount - 1);
  const start = pageSize ? currentPage * pageSize : 0;
  const end = pageSize ? Math.min(start + pageSize, items.length) : items.length;
  const visibleItems = pageSize ? items.slice(start, end) : items;

  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
    if (pageSize) setPage(Math.floor(to / pageSize));
  };

  const addItem = () => {
    onChange([...items, createItem()]);
    if (pageSize) setPage(Math.floor(items.length / pageSize));
  };

  const pagination =
    pageSize && pageCount > 1 ? (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/30 px-3.5 py-2.5">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
          Page {currentPage + 1} / {pageCount}
          <span aria-hidden="true" className="mx-2 text-muted-foreground/40">
            ·
          </span>
          {String(start + 1).padStart(2, "0")}–
          {String(end).padStart(2, "0")} of{" "}
          {String(items.length).padStart(2, "0")}
        </p>
        <div className="flex items-center gap-1">
          <MiniButton
            label="Previous page"
            onClick={() => setPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
          >
            <ChevronLeft size={12} aria-hidden="true" />
          </MiniButton>
          <MiniButton
            label="Next page"
            onClick={() => setPage(Math.min(pageCount - 1, currentPage + 1))}
            disabled={currentPage >= pageCount - 1}
          >
            <ChevronRight size={12} aria-hidden="true" />
          </MiniButton>
        </div>
      </div>
    ) : null;

  return (
    <Section title={title} description={description}>
      <div className="space-y-4">
        {pagination}

        {visibleItems.map((item, offset) => {
          const index = start + offset;

          return (
            <div
              key={index}
              className="rounded-2xl border border-border/70 bg-background/40 p-4"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  {itemLabel
                    ? itemLabel(item, index)
                    : String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-1">
                  <MiniButton
                    label="Move up"
                    onClick={() => move(index, index - 1)}
                    disabled={index === 0}
                  >
                    <ArrowUp size={12} aria-hidden="true" />
                  </MiniButton>
                  <MiniButton
                    label="Move down"
                    onClick={() => move(index, index + 1)}
                    disabled={index === items.length - 1}
                  >
                    <ArrowDown size={12} aria-hidden="true" />
                  </MiniButton>
                  <MiniButton
                    label="Remove"
                    onClick={() =>
                      onChange(
                        items.filter((_, itemIndex) => itemIndex !== index),
                      )
                    }
                    disabled={items.length <= minItems}
                    danger
                  >
                    <Trash2 size={12} aria-hidden="true" />
                  </MiniButton>
                </div>
              </div>

              {renderItem(item, index, (nextItem) =>
                onChange(
                  items.map((current, itemIndex) =>
                    itemIndex === index ? nextItem : current,
                  ),
                ),
              )}
            </div>
          );
        })}

        {pagination}

        <button
          type="button"
          onClick={addItem}
          disabled={items.length >= maxItems}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={12} aria-hidden="true" />
          {addLabel ?? `Add ${title.toLowerCase()}`}
        </button>
      </div>
    </Section>
  );
}

export function StringList({
  label,
  values,
  onChange,
  addValue = "New item",
  placeholder,
  hint,
  multiline = false,
  minItems = 1,
  maxItems = 30,
}: {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  addValue?: string;
  placeholder?: string;
  hint?: string;
  multiline?: boolean;
  minItems?: number;
  maxItems?: number;
}) {
  return (
    <div>
      <span className={labelClass}>{label}</span>
      <div className="mt-2 space-y-2">
        {values.map((value, index) => (
          <div key={index} className="flex items-start gap-2">
            {multiline ? (
              <textarea
                value={value}
                onChange={(event) =>
                  onChange(
                    values.map((current, itemIndex) =>
                      itemIndex === index ? event.target.value : current,
                    ),
                  )
                }
                placeholder={placeholder}
                rows={3}
                aria-label={`${label} ${index + 1}`}
                className={`${controlClass} min-w-0 resize-y leading-relaxed`}
              />
            ) : (
              <input
                type="text"
                value={value}
                onChange={(event) =>
                  onChange(
                    values.map((current, itemIndex) =>
                      itemIndex === index ? event.target.value : current,
                    ),
                  )
                }
                placeholder={placeholder}
                aria-label={`${label} ${index + 1}`}
                className={`${controlClass} min-w-0`}
              />
            )}
            <button
              type="button"
              onClick={() =>
                onChange(values.filter((_, itemIndex) => itemIndex !== index))
              }
              disabled={values.length <= minItems}
              aria-label={`Remove ${label} ${index + 1}`}
              className={`${miniButtonClass} mt-1 shrink-0`}
            >
              <Trash2 size={12} aria-hidden="true" />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => onChange([...values, addValue])}
          disabled={values.length >= maxItems}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={11} aria-hidden="true" />
          Add item
        </button>
      </div>
      {hint ? <p className={hintClass}>{hint}</p> : null}
    </div>
  );
}
