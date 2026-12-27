"use client";

import type { Dispatch, SetStateAction } from "react";
import type { Portfolio, SectionHeader } from "@/lib/portfolio-schema";
import {
  Field,
  Repeater,
  Section,
  SelectField,
  StringList,
} from "./editor-ui";
import { ProjectImageField } from "./project-image-field";

type PanelProps = {
  content: Portfolio;
  setContent: Dispatch<SetStateAction<Portfolio>>;
};

type SocialIcon = Portfolio["profile"]["socials"][number]["icon"];
type ProjectTheme = Portfolio["projects"]["items"][number]["theme"];
type ServiceIcon = Portfolio["services"]["items"][number]["icon"];

const socialIconOptions: { value: SocialIcon; label: string }[] = [
  { value: "github", label: "GitHub" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "website", label: "Website" },
];

const projectThemeOptions: { value: ProjectTheme; label: string }[] = [
  { value: "blue", label: "Electric blue" },
  { value: "emerald", label: "Emerald" },
  { value: "violet", label: "Violet" },
  { value: "cyan", label: "Cyan" },
];

const serviceIconOptions: { value: ServiceIcon; label: string }[] = [
  { value: "code", label: "Code" },
  { value: "layout", label: "Layout" },
  { value: "paintbrush", label: "Paintbrush" },
  { value: "users", label: "Users" },
  { value: "shield", label: "Shield" },
  { value: "network", label: "Network" },
  { value: "server", label: "Server" },
  { value: "headset", label: "Headset" },
  { value: "megaphone", label: "Megaphone" },
  { value: "search", label: "Search" },
];

const navSectionOptions = [
  { value: "home", label: "Home (#home)" },
  { value: "about", label: "About (#about)" },
  { value: "skills", label: "Skills (#skills)" },
  { value: "projects", label: "Projects (#projects)" },
  { value: "experience", label: "Experience (#experience)" },
  { value: "services", label: "Services (/services)" },
  { value: "contact", label: "Contact (#contact)" },
];

function HeaderFields({
  value,
  onChange,
  title = "Section header",
  description = "The small index and eyebrow, the two-part headline, and the intro paragraph for this section.",
}: {
  value: SectionHeader;
  onChange: (value: SectionHeader) => void;
  title?: string;
  description?: string;
}) {
  const update = (patch: Partial<SectionHeader>) =>
    onChange({ ...value, ...patch });

  return (
    <Section title={title} description={description}>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          label="Index"
          value={value.index}
          onChange={(index) => update({ index })}
          hint="For example 01."
        />
        <div className="sm:col-span-2">
          <Field
            label="Eyebrow label"
            value={value.label}
            onChange={(label) => update({ label })}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Headline"
          value={value.title}
          onChange={(title) => update({ title })}
          hint="Rendered in white."
        />
        <Field
          label="Accent phrase"
          value={value.accent}
          onChange={(accent) => update({ accent })}
          hint="Rendered in muted grey."
        />
      </div>
      <Field
        label="Description"
        value={value.description}
        onChange={(description) => update({ description })}
        multiline
        rows={3}
      />
    </Section>
  );
}

export function ProfilePanel({ content, setContent }: PanelProps) {
  const value = content.profile;

  const updateProfile = (patch: Partial<Portfolio["profile"]>) =>
    setContent((previous) => ({
      ...previous,
      profile: { ...previous.profile, ...patch },
    }));

  return (
    <div className="space-y-5">
      <Section
        title="Identity"
        description="Used across the navigation, hero-adjacent cards, contact section, and footer."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Full name"
            value={value.name}
            onChange={(name) => updateProfile({ name })}
          />
          <Field
            label="Short name"
            value={value.shortName}
            onChange={(shortName) => updateProfile({ shortName })}
          />
          <Field
            label="Initials"
            value={value.initials}
            onChange={(initials) => updateProfile({ initials })}
            hint="Two letters work best in the logo mark."
          />
          <Field
            label="Role"
            value={value.role}
            onChange={(role) => updateProfile({ role })}
          />
          <Field
            label="Role line"
            value={value.roleLine}
            onChange={(roleLine) => updateProfile({ roleLine })}
            hint="Shown under your name in the About card."
          />
          <Field
            label="Email"
            type="email"
            value={value.email}
            onChange={(email) => updateProfile({ email })}
          />
        </div>
        <Field
          label="Availability label"
          value={value.availability}
          onChange={(availability) => updateProfile({ availability })}
          hint="Shown in the mobile menu and around the site."
        />
      </Section>

      <Repeater
        title="Social links"
        description="These power the contact list and footer links. The GitHub entry also controls the projects footer button."
        items={value.socials}
        onChange={(socials) => updateProfile({ socials })}
        createItem={() => ({
          label: "Website",
          handle: "yoursite.com",
          url: "https://example.com",
          icon: "website" as SocialIcon,
        })}
        maxItems={6}
        addLabel="Add social link"
        renderItem={(social, _index, updateSocial) => (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Label"
              value={social.label}
              onChange={(label) => updateSocial({ ...social, label })}
            />
            <SelectField
              label="Icon"
              value={social.icon}
              options={socialIconOptions}
              onChange={(icon) => updateSocial({ ...social, icon })}
            />
            <Field
              label="Handle / display text"
              value={social.handle}
              onChange={(handle) => updateSocial({ ...social, handle })}
            />
            <Field
              label="URL"
              type="url"
              value={social.url}
              onChange={(url) => updateSocial({ ...social, url })}
            />
          </div>
        )}
      />

      <Repeater
        title="Navigation links"
        description="Choose which sections appear in the menu. Labels are used by both the header and the footer menu. Services links to its own /services page; the others jump to home-page sections."
        items={content.navigation}
        onChange={(navigation) =>
          setContent((previous) => ({ ...previous, navigation }))
        }
        createItem={() => ({ id: "about", label: "New link" })}
        maxItems={8}
        addLabel="Add navigation link"
        renderItem={(link, _index, updateLink) => (
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Section"
              value={link.id}
              options={navSectionOptions}
              onChange={(id) => updateLink({ ...link, id })}
            />
            <Field
              label="Label"
              value={link.label}
              onChange={(label) => updateLink({ ...link, label })}
            />
          </div>
        )}
      />
    </div>
  );
}

export function HeroPanel({ content, setContent }: PanelProps) {
  const value = content.hero;

  const updateHero = (patch: Partial<Portfolio["hero"]>) =>
    setContent((previous) => ({
      ...previous,
      hero: { ...previous.hero, ...patch },
    }));

  const updateHeadingLine = (index: number, line: string) => {
    const headingLines = value.headingLines.map((current, currentIndex) =>
      currentIndex === index ? line : current,
    ) as Portfolio["hero"]["headingLines"];

    updateHero({ headingLines });
  };

  return (
    <div className="space-y-5">
      <Section
        title="Eyebrow"
        description="The small line above the giant headline."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Accent text"
            value={value.eyebrow}
            onChange={(eyebrow) => updateHero({ eyebrow })}
            hint="Rendered in electric blue."
          />
          <Field
            label="Role"
            value={value.eyebrowRole}
            onChange={(eyebrowRole) => updateHero({ eyebrowRole })}
          />
        </div>
      </Section>

      <Section
        title="Headline"
        description="Three lines stack on top of each other. Each line receives a different treatment: solid, outline, gradient."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {value.headingLines.map((line, index) => (
            <Field
              key={index}
              label={`Line ${index + 1}`}
              value={line}
              onChange={(nextLine) => updateHeadingLine(index, nextLine)}
            />
          ))}
        </div>
        <Field
          label="Description"
          value={value.description}
          onChange={(description) => updateHero({ description })}
          multiline
          rows={4}
        />
      </Section>

      <Section
        title="Call-to-action buttons"
        description="The primary button is filled, the secondary button is a text link, and the resume button is an outlined pill that opens in a new tab when given a full URL. Hrefs can be anchors like #projects or full URLs."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Primary label"
            value={value.primaryCta.label}
            onChange={(label) =>
              updateHero({ primaryCta: { ...value.primaryCta, label } })
            }
          />
          <Field
            label="Primary href"
            value={value.primaryCta.href}
            onChange={(href) =>
              updateHero({ primaryCta: { ...value.primaryCta, href } })
            }
          />
          <Field
            label="Secondary label"
            value={value.secondaryCta.label}
            onChange={(label) =>
              updateHero({ secondaryCta: { ...value.secondaryCta, label } })
            }
          />
          <Field
            label="Secondary href"
            value={value.secondaryCta.href}
            onChange={(href) =>
              updateHero({ secondaryCta: { ...value.secondaryCta, href } })
            }
          />
          <Field
            label="Resume button label"
            value={value.resumeCta.label}
            onChange={(label) =>
              updateHero({ resumeCta: { ...value.resumeCta, label } })
            }
          />
          <Field
            label="Resume button href"
            value={value.resumeCta.href}
            onChange={(href) =>
              updateHero({ resumeCta: { ...value.resumeCta, href } })
            }
            hint="Full URLs open in a new tab."
          />
        </div>
      </Section>

      <Repeater
        title="Stats"
        description="Small proof points under the hero copy. Up to four."
        items={value.stats}
        onChange={(stats) => updateHero({ stats })}
        createItem={() => ({ value: "0", label: "New stat" })}
        maxItems={4}
        addLabel="Add stat"
        renderItem={(stat, _index, updateStat) => (
          <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
            <Field
              label="Value"
              value={stat.value}
              onChange={(nextValue) => updateStat({ ...stat, value: nextValue })}
            />
            <Field
              label="Label"
              value={stat.label}
              onChange={(label) => updateStat({ ...stat, label })}
            />
          </div>
        )}
      />

      <Section
        title="Tech marquee"
        description="The scrolling strip at the bottom of the hero."
      >
        <StringList
          label="Technologies"
          values={value.stack}
          onChange={(stack) => updateHero({ stack })}
          addValue="New technology"
          maxItems={30}
          hint="Order is preserved. Keep entries short for the best rhythm."
        />
      </Section>

      <Section
        title="3D frame labels"
        description="Small mono labels around the WebGL preview."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <Field
            label="Status"
            value={value.frame.status}
            onChange={(status) =>
              updateHero({ frame: { ...value.frame, status } })
            }
          />
          <Field
            label="Index"
            value={value.frame.index}
            onChange={(index) =>
              updateHero({ frame: { ...value.frame, index } })
            }
          />
          <Field
            label="Hint"
            value={value.frame.hint}
            onChange={(hint) =>
              updateHero({ frame: { ...value.frame, hint } })
            }
          />
        </div>
      </Section>
    </div>
  );
}

export function AboutPanel({ content, setContent }: PanelProps) {
  const value = content.about;

  const updateAbout = (patch: Partial<Portfolio["about"]>) =>
    setContent((previous) => ({
      ...previous,
      about: { ...previous.about, ...patch },
    }));

  return (
    <div className="space-y-5">
      <HeaderFields
        value={value.header}
        onChange={(header) => updateAbout({ header })}
      />

      <Section
        title="Manifesto"
        description="The large statement is assembled from four fields. The accent phrase is blue; the outline phrase is stroked."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Before"
            value={value.manifesto.before}
            onChange={(before) =>
              updateAbout({
                manifesto: { ...value.manifesto, before },
              })
            }
          />
          <Field
            label="Accent phrase"
            value={value.manifesto.accent}
            onChange={(accent) =>
              updateAbout({
                manifesto: { ...value.manifesto, accent },
              })
            }
          />
          <Field
            label="Middle"
            value={value.manifesto.middle}
            onChange={(middle) =>
              updateAbout({
                manifesto: { ...value.manifesto, middle },
              })
            }
          />
          <Field
            label="Outline phrase"
            value={value.manifesto.outline}
            onChange={(outline) =>
              updateAbout({
                manifesto: { ...value.manifesto, outline },
              })
            }
          />
        </div>
        <StringList
          label="Paragraphs"
          values={value.manifesto.paragraphs}
          onChange={(paragraphs) =>
            updateAbout({
              manifesto: { ...value.manifesto, paragraphs },
            })
          }
          addValue="New paragraph"
          multiline
          maxItems={4}
          hint="Up to four short paragraphs."
        />
        <Field
          label="Footer note"
          value={value.manifesto.footerNote}
          onChange={(footerNote) =>
            updateAbout({
              manifesto: { ...value.manifesto, footerNote },
            })
          }
        />
      </Section>

      <Section
        title="Profile card"
        description="The avatar card uses your initials and full name from the Profile tab."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Role line"
            value={value.card.roleLine}
            onChange={(roleLine) =>
              updateAbout({ card: { ...value.card, roleLine } })
            }
          />
          <Field
            label="Status badge"
            value={value.card.badge}
            onChange={(badge) =>
              updateAbout({ card: { ...value.card, badge } })
            }
          />
        </div>
      </Section>

      <Repeater
        title="Profile facts"
        description="Small labelled facts in the profile card."
        items={value.card.facts}
        onChange={(facts) =>
          updateAbout({ card: { ...value.card, facts } })
        }
        createItem={() => ({ label: "Fact", value: "Value" })}
        maxItems={4}
        addLabel="Add fact"
        renderItem={(fact, _index, updateFact) => (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Label"
              value={fact.label}
              onChange={(label) => updateFact({ ...fact, label })}
            />
            <Field
              label="Value"
              value={fact.value}
              onChange={(nextValue) => updateFact({ ...fact, value: nextValue })}
            />
          </div>
        )}
      />

      <Section title="Focus card">
        <Field
          label="Card label"
          value={value.focus.label}
          onChange={(label) => updateAbout({ focus: { ...value.focus, label } })}
        />
        <StringList
          label="Focus areas"
          values={value.focus.items}
          onChange={(items) =>
            updateAbout({ focus: { ...value.focus, items } })
          }
          addValue="New focus area"
          maxItems={8}
        />
      </Section>

      <Section title="Toolbox card">
        <Field
          label="Card label"
          value={value.toolbox.label}
          onChange={(label) =>
            updateAbout({ toolbox: { ...value.toolbox, label } })
          }
        />
        <StringList
          label="Tools"
          values={value.toolbox.items}
          onChange={(items) =>
            updateAbout({ toolbox: { ...value.toolbox, items } })
          }
          addValue="New tool"
          maxItems={20}
        />
      </Section>

      <Section title="Currently card">
        <Field
          label="Card label"
          value={value.currently.label}
          onChange={(label) =>
            updateAbout({ currently: { ...value.currently, label } })
          }
        />
        <Field
          label="Statement"
          value={value.currently.title}
          onChange={(title) =>
            updateAbout({ currently: { ...value.currently, title } })
          }
          multiline
          rows={3}
        />
        <Field
          label="Supporting line"
          value={value.currently.description}
          onChange={(description) =>
            updateAbout({ currently: { ...value.currently, description } })
          }
          multiline
          rows={2}
        />
      </Section>
    </div>
  );
}

export function SkillsPanel({ content, setContent }: PanelProps) {
  const value = content.skills;

  const updateSkills = (patch: Partial<Portfolio["skills"]>) =>
    setContent((previous) => ({
      ...previous,
      skills: { ...previous.skills, ...patch },
    }));

  return (
    <div className="space-y-5">
      <HeaderFields
        value={value.header}
        onChange={(header) => updateSkills({ header })}
      />

      <Repeater
        title="Skills"
        description="Each row shows a name and a short category. Reorder them with the arrows."
        items={value.items}
        onChange={(items) => updateSkills({ items })}
        createItem={() => ({ name: "New skill", category: "Category" })}
        maxItems={30}
        addLabel="Add skill"
        itemLabel={(item) => item.name}
        renderItem={(skill, _index, updateSkill) => (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Skill"
              value={skill.name}
              onChange={(name) => updateSkill({ ...skill, name })}
            />
            <Field
              label="Category"
              value={skill.category}
              onChange={(category) => updateSkill({ ...skill, category })}
            />
          </div>
        )}
      />

      <Section title="Closing note">
        <Field
          label="Note"
          value={value.footerNote}
          onChange={(footerNote) => updateSkills({ footerNote })}
          multiline
          rows={3}
        />
        <StringList
          label="Extra tags"
          values={value.extras}
          onChange={(extras) => updateSkills({ extras })}
          addValue="New tag"
          maxItems={10}
          hint="These pills sit to the right of the closing note."
        />
      </Section>
    </div>
  );
}

export function ProjectsPanel({ content, setContent }: PanelProps) {
  const value = content.projects;

  const updateProjects = (patch: Partial<Portfolio["projects"]>) =>
    setContent((previous) => ({
      ...previous,
      projects: { ...previous.projects, ...patch },
    }));

  return (
    <div className="space-y-5">
      <HeaderFields
        value={value.header}
        onChange={(header) => updateProjects({ header })}
      />

      <Repeater
        title="Projects"
        description="The first four projects appear on the home page; every project appears on the /projects archive. Upload a cover image and add a Live URL to show the automatic LIVE badge, embedded live preview, and Live view panel. Use the pager or the arrows to reorder the list."
        items={value.items}
        onChange={(items) => updateProjects({ items })}
        createItem={() => ({
          year: "2026",
          short: "New",
          title: "New project",
          description: "A short description of the project and what it does.",
          technologies: ["React"],
          theme: "blue" as ProjectTheme,
          image: "",
          liveUrl: "",
          linkLabel: "Request case study",
          linkHref: "#contact",
        })}
        maxItems={12}
        addLabel="Add project"
        itemLabel={(project) => project.title}
        pageSize={2}
        renderItem={(project, _index, updateProject) => (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field
                label="Year"
                value={project.year}
                onChange={(year) => updateProject({ ...project, year })}
              />
              <Field
                label="Short name"
                value={project.short}
                onChange={(short) => updateProject({ ...project, short })}
                hint="Used as the oversized watermark."
              />
              <SelectField
                label="Color theme"
                value={project.theme}
                options={projectThemeOptions}
                onChange={(theme) => updateProject({ ...project, theme })}
              />
            </div>
            <Field
              label="Title"
              value={project.title}
              onChange={(title) => updateProject({ ...project, title })}
            />
            <Field
              label="Description"
              value={project.description}
              onChange={(description) =>
                updateProject({ ...project, description })
              }
              multiline
              rows={3}
            />
            <StringList
              label="Technologies"
              values={project.technologies}
              onChange={(technologies) =>
                updateProject({ ...project, technologies })
              }
              addValue="New technology"
              maxItems={12}
            />

            <ProjectImageField
              value={project.image}
              onChange={(image) => updateProject({ ...project, image })}
              alt={project.title}
            />

            <Field
              label="Live URL"
              type="url"
              value={project.liveUrl}
              onChange={(liveUrl) => updateProject({ ...project, liveUrl })}
              placeholder="https://your-project.com"
              hint="Optional. When set, the card automatically shows the LIVE badge, embeds a live preview when the site allows it, and enables the Live view panel. Leave empty for projects that are not deployed."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Link label"
                value={project.linkLabel}
                onChange={(linkLabel) =>
                  updateProject({ ...project, linkLabel })
                }
                hint="Secondary button shown on the card."
              />
              <Field
                label="Link href"
                value={project.linkHref}
                onChange={(linkHref) =>
                  updateProject({ ...project, linkHref })
                }
                hint="#contact for an anchor, or a full https:// URL."
              />
            </div>
          </div>
        )}
      />

      <Section title="Footer">
        <Field
          label="Note"
          value={value.footerNote}
          onChange={(footerNote) => updateProjects({ footerNote })}
          multiline
          rows={2}
        />
        <Field
          label="GitHub button label"
          value={value.githubLabel}
          onChange={(githubLabel) => updateProjects({ githubLabel })}
          hint="The URL comes from the GitHub entry in Profile → Social links."
        />
      </Section>
    </div>
  );
}

export function ExperiencePanel({ content, setContent }: PanelProps) {
  const value = content.experience;

  const updateExperience = (patch: Partial<Portfolio["experience"]>) =>
    setContent((previous) => ({
      ...previous,
      experience: { ...previous.experience, ...patch },
    }));

  return (
    <div className="space-y-5">
      <HeaderFields
        value={value.header}
        onChange={(header) => updateExperience({ header })}
      />

      <Repeater
        title="Timeline"
        description="Roles, internships, and education appear in this order."
        items={value.items}
        onChange={(items) => updateExperience({ items })}
        createItem={() => ({
          period: "2026 — Present",
          role: "New role",
          type: "Full-time",
          description: "What you worked on and what you learned.",
        })}
        maxItems={12}
        addLabel="Add timeline entry"
        itemLabel={(entry) => entry.role}
        pageSize={4}
        renderItem={(entry, _index, updateEntry) => (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field
                label="Period"
                value={entry.period}
                onChange={(period) => updateEntry({ ...entry, period })}
              />
              <Field
                label="Type"
                value={entry.type}
                onChange={(type) => updateEntry({ ...entry, type })}
                hint="e.g. Independent, Team, Education."
              />
              <Field
                label="Role"
                value={entry.role}
                onChange={(role) => updateEntry({ ...entry, role })}
              />
            </div>
            <Field
              label="Description"
              value={entry.description}
              onChange={(description) => updateEntry({ ...entry, description })}
              multiline
              rows={3}
            />
          </div>
        )}
      />
    </div>
  );
}

export function ServicesPanel({ content, setContent }: PanelProps) {
  const value = content.services;

  const updateServices = (patch: Partial<Portfolio["services"]>) =>
    setContent((previous) => ({
      ...previous,
      services: { ...previous.services, ...patch },
    }));

  const updatePage = (patch: Partial<Portfolio["services"]["page"]>) =>
    updateServices({ page: { ...value.page, ...patch } });

  const updateCta = (patch: Partial<Portfolio["services"]["page"]["cta"]>) =>
    updatePage({ cta: { ...value.page.cta, ...patch } });

  return (
    <div className="space-y-5">
      <HeaderFields
        title="Home section header"
        description="Intro shown above the service cards on the home page."
        value={value.header}
        onChange={(header) => updateServices({ header })}
      />

      <Repeater
        title="Service cards"
        description="These appear as cards on the home page and as the service index on /services. The first service is the large featured card on the home page."
        items={value.items}
        onChange={(items) => updateServices({ items })}
        createItem={() => ({
          title: "New service",
          description: "Describe what this service includes and who it is for.",
          icon: "code" as ServiceIcon,
          deliverables: ["Deliverable"],
        })}
        maxItems={12}
        addLabel="Add service"
        itemLabel={(service) => service.title}
        pageSize={3}
        renderItem={(service, _index, updateService) => (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
              <Field
                label="Title"
                value={service.title}
                onChange={(title) => updateService({ ...service, title })}
              />
              <SelectField
                label="Icon"
                value={service.icon}
                options={serviceIconOptions}
                onChange={(icon) => updateService({ ...service, icon })}
              />
            </div>
            <Field
              label="Description"
              value={service.description}
              onChange={(description) =>
                updateService({ ...service, description })
              }
              multiline
              rows={3}
            />
            <StringList
              label="Deliverables"
              values={service.deliverables}
              onChange={(deliverables) =>
                updateService({ ...service, deliverables })
              }
              addValue="New deliverable"
              minItems={0}
              maxItems={8}
              hint="Optional. Leave empty to hide the list."
            />
          </div>
        )}
      />

      <HeaderFields
        title="Services page hero"
        description="The eyebrow, large headline, and intro at the top of /services."
        value={value.page.header}
        onChange={(header) => updatePage({ header })}
      />

      <HeaderFields
        title="Capabilities header"
        description="The heading above the nine-service index on /services."
        value={value.page.capabilitiesHeader}
        onChange={(capabilitiesHeader) => updatePage({ capabilitiesHeader })}
      />

      <HeaderFields
        title="Pricing header"
        description="The heading above the package list on /services."
        value={value.page.pricingHeader}
        onChange={(pricingHeader) => updatePage({ pricingHeader })}
      />

      <Repeater
        title="Pricing groups"
        description="Categories shown on the /services pricing board. Enter prices in PHP; the page converts them to USD using the dollar rate shown beside the toggle."
        items={value.pricingGroups}
        onChange={(pricingGroups) => updateServices({ pricingGroups })}
        createItem={() => ({
          title: "New pricing group",
          navLabel: "New group",
          description: "Describe who this group of packages is for.",
          packages: [
            {
              name: "New package",
              description: "Describe what this package includes.",
              includes: ["Feature"],
              priceMin: 5000,
              priceMax: 10000,
            },
          ],
        })}
        maxItems={6}
        addLabel="Add pricing group"
        itemLabel={(group) => group.title}
        renderItem={(group, _index, updateGroup) => (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
              <Field
                label="Group title"
                value={group.title}
                onChange={(title) => updateGroup({ ...group, title })}
              />
              <Field
                label="Tab label"
                value={group.navLabel}
                onChange={(navLabel) => updateGroup({ ...group, navLabel })}
                hint="Short label for the sticky pricing tabs."
              />
            </div>
            <Field
              label="Group description"
              value={group.description}
              onChange={(description) =>
                updateGroup({ ...group, description })
              }
              multiline
              rows={2}
            />

            <Repeater
              title="Packages"
              items={group.packages}
              onChange={(packages) => updateGroup({ ...group, packages })}
              createItem={() => ({
                name: "New package",
                description: "Describe what this package includes.",
                includes: ["Feature"],
                priceMin: 5000,
                priceMax: 10000,
              })}
              maxItems={12}
              addLabel="Add package"
              itemLabel={(pkg) => pkg.name}
              pageSize={2}
              renderItem={(pkg, _pkgIndex, updatePackage) => (
                <div className="space-y-4">
                  <Field
                    label="Package name"
                    value={pkg.name}
                    onChange={(name) => updatePackage({ ...pkg, name })}
                  />
                  <Field
                    label="Description"
                    value={pkg.description}
                    onChange={(description) =>
                      updatePackage({ ...pkg, description })
                    }
                    multiline
                    rows={2}
                  />
                  <StringList
                    label="What's included"
                    values={pkg.includes}
                    onChange={(includes) =>
                      updatePackage({ ...pkg, includes })
                    }
                    addValue="New feature"
                    minItems={1}
                    maxItems={8}
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Minimum price (PHP)"
                      type="number"
                      value={String(pkg.priceMin)}
                      onChange={(price) =>
                        updatePackage({
                          ...pkg,
                          priceMin: Number(price) || 0,
                        })
                      }
                      hint="Whole pesos, no commas."
                    />
                    <Field
                      label="Maximum price (PHP)"
                      type="number"
                      value={String(pkg.priceMax)}
                      onChange={(price) =>
                        updatePackage({
                          ...pkg,
                          priceMax: Number(price) || 0,
                        })
                      }
                      hint="USD prices are calculated from these amounts."
                    />
                  </div>
                </div>
              )}
            />
          </div>
        )}
      />

      <Section
        title="Pricing note"
        description="Shown below the packages alongside the live conversion note."
      >
        <Field
          label="Note under the packages"
          value={value.page.pricingNote}
          onChange={(pricingNote) => updatePage({ pricingNote })}
          multiline
          rows={3}
        />
      </Section>

      <Section
        title="Closing call to action"
        description="The final panel on /services. The primary button opens an email draft; the secondary link returns to the home page."
      >
        <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
          <Field
            label="Eyebrow"
            value={value.page.cta.label}
            onChange={(label) => updateCta({ label })}
          />
          <Field
            label="Headline"
            value={value.page.cta.title}
            onChange={(title) => updateCta({ title })}
          />
        </div>
        <Field
          label="Accent phrase"
          value={value.page.cta.accent}
          onChange={(accent) => updateCta({ accent })}
          hint="Rendered in muted grey after the headline."
        />
        <Field
          label="Description"
          value={value.page.cta.description}
          onChange={(description) => updateCta({ description })}
          multiline
          rows={3}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Primary button label"
            value={value.page.cta.primaryLabel}
            onChange={(primaryLabel) => updateCta({ primaryLabel })}
          />
          <Field
            label="Secondary link label"
            value={value.page.cta.secondaryLabel}
            onChange={(secondaryLabel) => updateCta({ secondaryLabel })}
          />
        </div>
      </Section>
    </div>
  );
}

export function ContactPanel({ content, setContent }: PanelProps) {
  const value = content.contact;

  const updateContact = (patch: Partial<Portfolio["contact"]>) =>
    setContent((previous) => ({
      ...previous,
      contact: { ...previous.contact, ...patch },
    }));

  const updateForm = (patch: Partial<Portfolio["contact"]["form"]>) =>
    updateContact({ form: { ...value.form, ...patch } });

  return (
    <div className="space-y-5">
      <HeaderFields
        value={value.header}
        onChange={(header) => updateContact({ header })}
      />

      <Section
        title="Email + availability"
        description="The email address itself is managed in the Profile tab. This section controls its label and the availability panel."
      >
        <Field
          label="Email label"
          value={value.emailLabel}
          onChange={(emailLabel) => updateContact({ emailLabel })}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Availability label"
            value={value.availability.label}
            onChange={(label) =>
              updateContact({
                availability: { ...value.availability, label },
              })
            }
          />
          <Field
            label="Availability description"
            value={value.availability.description}
            onChange={(description) =>
              updateContact({
                availability: { ...value.availability, description },
              })
            }
            multiline
            rows={2}
          />
        </div>
      </Section>

      <Section
        title="Form copy"
        description="The contact form opens the visitor's email app; nothing is stored on the server."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Form title"
            value={value.form.title}
            onChange={(title) => updateForm({ title })}
          />
          <Field
            label="Submit button label"
            value={value.form.submitLabel}
            onChange={(submitLabel) => updateForm({ submitLabel })}
          />
        </div>
        <Field
          label="Small note under the button"
          value={value.form.note}
          onChange={(note) => updateForm({ note })}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Success heading"
            value={value.form.successTitle}
            onChange={(successTitle) => updateForm({ successTitle })}
          />
          <Field
            label="Reset button label"
            value={value.form.resetLabel}
            onChange={(resetLabel) => updateForm({ resetLabel })}
          />
        </div>
        <Field
          label="Success message"
          value={value.form.successBody}
          onChange={(successBody) => updateForm({ successBody })}
          multiline
          rows={2}
          hint="The site appends a line with your email address and a fallback link."
        />
      </Section>

      <Section title="Form field labels">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Name label"
            value={value.form.nameLabel}
            onChange={(nameLabel) => updateForm({ nameLabel })}
          />
          <Field
            label="Name placeholder"
            value={value.form.namePlaceholder}
            onChange={(namePlaceholder) => updateForm({ namePlaceholder })}
          />
          <Field
            label="Email label"
            value={value.form.emailFieldLabel}
            onChange={(emailFieldLabel) => updateForm({ emailFieldLabel })}
          />
          <Field
            label="Email placeholder"
            value={value.form.emailPlaceholder}
            onChange={(emailPlaceholder) => updateForm({ emailPlaceholder })}
          />
          <Field
            label="Message label"
            value={value.form.messageLabel}
            onChange={(messageLabel) => updateForm({ messageLabel })}
          />
          <Field
            label="Message placeholder"
            value={value.form.messagePlaceholder}
            onChange={(messagePlaceholder) =>
              updateForm({ messagePlaceholder })
            }
          />
        </div>
      </Section>
    </div>
  );
}

export function FooterPanel({ content, setContent }: PanelProps) {
  const value = content.footer;

  const updateFooter = (patch: Partial<Portfolio["footer"]>) =>
    setContent((previous) => ({
      ...previous,
      footer: { ...previous.footer, ...patch },
    }));

  return (
    <div className="space-y-5">
      <Section
        title="Footer copy"
        description="The large word, email, menu, socials, credit line, and back-to-top link."
      >
        <Field
          label="Blurb"
          value={value.blurb}
          onChange={(blurb) => updateFooter({ blurb })}
          multiline
          rows={3}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Menu heading"
            value={value.menuLabel}
            onChange={(menuLabel) => updateFooter({ menuLabel })}
          />
          <Field
            label="Connect heading"
            value={value.connectLabel}
            onChange={(connectLabel) => updateFooter({ connectLabel })}
          />
          <Field
            label="Oversized word"
            value={value.bigWord}
            onChange={(bigWord) => updateFooter({ bigWord })}
            hint="Usually your first name, in uppercase."
          />
          <Field
            label="Credit line"
            value={value.credit}
            onChange={(credit) => updateFooter({ credit })}
          />
          <Field
            label="Back-to-top label"
            value={value.backToTopLabel}
            onChange={(backToTopLabel) => updateFooter({ backToTopLabel })}
          />
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground/70">
          The copyright line is generated from your full name and the current
          year.
        </p>
      </Section>
    </div>
  );
}

export function SeoPanel({ content, setContent }: PanelProps) {
  const value = content.seo;

  const updateSeo = (patch: Partial<Portfolio["seo"]>) =>
    setContent((previous) => ({
      ...previous,
      seo: { ...previous.seo, ...patch },
    }));

  return (
    <div className="space-y-5">
      <Section
        title="Browser + search metadata"
        description="The browser tab title and the description search engines and link previews may use."
      >
        <Field
          label="Page title"
          value={value.title}
          onChange={(title) => updateSeo({ title })}
        />
        <Field
          label="Meta description"
          value={value.description}
          onChange={(description) => updateSeo({ description })}
          multiline
          rows={4}
          hint="Aim for roughly 150–160 characters."
        />
        <StringList
          label="Keywords"
          values={value.keywords}
          onChange={(keywords) => updateSeo({ keywords })}
          addValue="new keyword"
          maxItems={20}
        />
      </Section>
    </div>
  );
}
