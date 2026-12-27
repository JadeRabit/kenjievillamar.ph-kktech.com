import { z } from "zod";

/**
 * Single source of truth for every editable piece of site content.
 * `data/portfolio.json` is validated against this schema before it is used
 * by the public site and before the admin panel writes it back to disk.
 */

const text = (max = 300) =>
  z
    .string()
    .trim()
    .min(1, "This field is required.")
    .max(max, `Keep this under ${max} characters.`);

const longText = (max = 2000) => text(max);

export const sectionHeaderSchema = z.object({
  index: text(8),
  label: text(80),
  title: text(160),
  accent: text(160),
  description: longText(500),
});

export type SectionHeader = z.infer<typeof sectionHeaderSchema>;

const ctaSchema = z.object({
  label: text(60),
  href: text(200),
});

const socialSchema = z.object({
  label: text(40),
  handle: text(120),
  url: z.url("Enter a valid URL, including https://."),
  icon: z.enum(["github", "linkedin", "website"]),
});

/**
 * Uploaded project cover images live in Supabase Storage and are referenced by
 * their public URL. Local development without Supabase stores files on disk and
 * references them by their public path. An empty string means "no cover image
 * yet".
 */
const projectImageSchema = z
  .union([
    z.literal(""),
    z
      .string()
      .trim()
      .max(300)
      .regex(
        /^(?:\/uploads\/projects\/[a-f0-9-]+\.(?:png|jpe?g|webp|gif|avif)|https:\/\/[a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\/project-images\/[a-f0-9-]+\.(?:png|jpe?g|webp|gif|avif))$/,
        "Use an image uploaded from the admin panel.",
      ),
  ])
  .default("");

/**
 * Optional live deployment URL. When present, the site automatically shows
 * the LIVE badge and enables the live preview — it is never a manual label.
 */
const liveUrlSchema = z
  .union([
    z.literal(""),
    z
      .string()
      .trim()
      .max(500)
      .refine((value) => {
        try {
          const url = new URL(value);

          return url.protocol === "http:" || url.protocol === "https:";
        } catch {
          return false;
        }
      }, "Enter a full URL starting with http:// or https://."),
  ])
  .default("");

const pricingPackageSchema = z
  .object({
    name: text(100),
    description: longText(300),
    includes: z.array(text(90)).min(1).max(8),
    priceMin: z.number().int().positive(),
    priceMax: z.number().int().positive(),
  })
  .refine((pkg) => pkg.priceMax >= pkg.priceMin, {
    message: "Maximum price must be greater than or equal to the minimum price.",
    path: ["priceMax"],
  });

const pricingGroupSchema = z.object({
  title: text(80),
  navLabel: text(40),
  description: longText(400),
  packages: z.array(pricingPackageSchema).min(1).max(12),
});

export const portfolioSchema = z.object({
  seo: z.object({
    title: text(120),
    description: longText(320),
    keywords: z.array(text(40)).min(1, "Add at least one keyword.").max(20),
  }),

  profile: z.object({
    name: text(80),
    shortName: text(80),
    initials: text(4),
    role: text(80),
    roleLine: text(120),
    email: z.email("Enter a valid email address."),
    availability: text(120),
    socials: z
      .array(socialSchema)
      .min(1, "Add at least one social link.")
      .max(6),
  }),

  navigation: z
    .array(
      z.object({
        id: z
          .string()
          .trim()
          .min(1)
          .max(40)
          .regex(
            /^[a-z0-9-]+$/,
            "Use lowercase letters, numbers, and dashes only.",
          ),
        label: text(40),
      }),
    )
    .min(1)
    .max(8),

  hero: z.object({
    eyebrow: text(80),
    eyebrowRole: text(80),
    headingLines: z.tuple([text(40), text(40), text(40)]),
    description: longText(500),
    primaryCta: ctaSchema,
    secondaryCta: ctaSchema,
    resumeCta: ctaSchema,
    stats: z
      .array(
        z.object({
          value: text(20),
          label: text(60),
        }),
      )
      .min(1)
      .max(4),
    stack: z.array(text(30)).min(1).max(30),
    frame: z.object({
      status: text(40),
      index: text(40),
      hint: text(40),
    }),
  }),

  about: z.object({
    header: sectionHeaderSchema,
    manifesto: z.object({
      before: text(160),
      accent: text(60),
      middle: text(160),
      outline: text(60),
      paragraphs: z.array(longText(500)).min(1).max(4),
      footerNote: text(120),
    }),
    card: z.object({
      roleLine: text(120),
      badge: text(80),
      facts: z
        .array(
          z.object({
            label: text(40),
            value: text(80),
          }),
        )
        .min(1)
        .max(4),
    }),
    focus: z.object({
      label: text(40),
      items: z.array(text(80)).min(1).max(8),
    }),
    toolbox: z.object({
      label: text(40),
      items: z.array(text(40)).min(1).max(20),
    }),
    currently: z.object({
      label: text(40),
      title: longText(200),
      description: longText(300),
    }),
  }),

  skills: z.object({
    header: sectionHeaderSchema,
    items: z
      .array(
        z.object({
          name: text(60),
          category: text(80),
        }),
      )
      .min(1)
      .max(30),
    footerNote: longText(300),
    extras: z.array(text(40)).max(10),
  }),

  projects: z.object({
    header: sectionHeaderSchema,
    items: z
      .array(
        z.object({
          year: text(20),
          short: text(40),
          title: text(120),
          description: longText(500),
          technologies: z.array(text(40)).min(1).max(12),
          theme: z.enum(["blue", "emerald", "violet", "cyan"]),
          image: projectImageSchema,
          liveUrl: liveUrlSchema,
          linkLabel: text(60),
          linkHref: text(200),
        }),
      )
      .min(1)
      .max(12),
    footerNote: longText(300),
    githubLabel: text(40),
  }),

  experience: z.object({
    header: sectionHeaderSchema,
    items: z
      .array(
        z.object({
          period: text(40),
          role: text(100),
          type: text(40),
          description: longText(500),
        }),
      )
      .min(1)
      .max(12),
  }),

  services: z.object({
    header: sectionHeaderSchema,
    items: z
      .array(
        z.object({
          title: text(80),
          description: longText(400),
          icon: z.enum([
            "code",
            "layout",
            "paintbrush",
            "users",
            "shield",
            "network",
            "server",
            "headset",
            "megaphone",
            "search",
          ]),
          deliverables: z.array(text(90)).max(8),
        }),
      )
      .min(1)
      .max(12),
    page: z.object({
      header: sectionHeaderSchema,
      capabilitiesHeader: sectionHeaderSchema,
      pricingHeader: sectionHeaderSchema,
      pricingNote: longText(400),
      cta: z.object({
        label: text(40),
        title: text(120),
        accent: text(120),
        description: longText(300),
        primaryLabel: text(60),
        secondaryLabel: text(60),
      }),
    }),
    pricingGroups: z.array(pricingGroupSchema).min(1).max(6),
  }),

  contact: z.object({
    header: sectionHeaderSchema,
    emailLabel: text(40),
    availability: z.object({
      label: text(80),
      description: longText(300),
    }),
    form: z.object({
      title: text(80),
      submitLabel: text(40),
      note: text(160),
      successTitle: text(100),
      successBody: longText(300),
      resetLabel: text(60),
      nameLabel: text(40),
      namePlaceholder: text(80),
      emailFieldLabel: text(40),
      emailPlaceholder: text(80),
      messageLabel: text(40),
      messagePlaceholder: text(160),
    }),
  }),

  footer: z.object({
    blurb: longText(300),
    menuLabel: text(40),
    connectLabel: text(40),
    bigWord: text(40),
    credit: text(120),
    backToTopLabel: text(40),
  }),
});

export type Portfolio = z.infer<typeof portfolioSchema>;
