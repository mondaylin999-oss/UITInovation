export type CorePalette = {
  name: string;
  prefix: string;
  shades: string[];
};

export type SemanticToken = {
  group: "Surface" | "Text" | "Border" | "Action" | "Icon" | "Overlay";
  name: string;
  cssVar: string;
  light: string;
  dark: string;
};

export const corePalettes: CorePalette[] = [
  {
    name: "Primary",
    prefix: "--color-primary-",
    shades: ["00", "100", "200", "300", "400", "500", "600", "700", "800", "900", "1000"],
  },
  {
    name: "Secondary",
    prefix: "--color-secondary-",
    shades: ["00", "100", "200", "300", "400", "500", "600", "700", "800", "900", "1000"],
  },
  {
    name: "Accent",
    prefix: "--color-accent-",
    shades: ["00", "100", "200", "300", "400", "500", "600", "700", "800", "900", "1000"],
  },
  {
    name: "Grayscale",
    prefix: "--color-grayscale-",
    shades: ["00", "50", "100", "200", "300", "400", "500", "600", "700", "800", "850", "900", "950", "1000"],
  },
  {
    name: "Red",
    prefix: "--color-red-",
    shades: ["00", "100", "200", "300", "400", "500", "600", "700", "800", "900", "1000"],
  },
  {
    name: "Green",
    prefix: "--color-green-",
    shades: ["00", "100", "200", "300", "400", "500", "600", "700", "800", "900", "1000"],
  },
  {
    name: "Yellow",
    prefix: "--color-yellow-",
    shades: ["00", "100", "200", "300", "400", "500", "600", "700", "800", "900", "1000"],
  },
  {
    name: "Grayscale-Alpha",
    prefix: "--color-grayscale-alpha-",
    shades: ["700-16", "700-32", "700-48", "700-64", "700-80"],
  },
];

export const semanticTokens: SemanticToken[] = [
  // Surface
  { group: "Surface", name: "Surface/Primary", cssVar: "--color-surface-primary", light: "Grayscale/00", dark: "Grayscale/950" },
  { group: "Surface", name: "Surface/Secondary", cssVar: "--color-surface-secondary", light: "Grayscale/50", dark: "Grayscale/900" },
  { group: "Surface", name: "Surface/Subtle", cssVar: "--color-surface-subtle", light: "Grayscale/100", dark: "Grayscale/800" },
  { group: "Surface", name: "Surface/Raised", cssVar: "--color-surface-raised", light: "Grayscale/00", dark: "Grayscale/850" },
  { group: "Surface", name: "Surface/Strong", cssVar: "--color-surface-strong", light: "Grayscale/1000", dark: "Grayscale/900" },
  { group: "Surface", name: "Surface/Inverted", cssVar: "--color-surface-inverted", light: "Grayscale/1000", dark: "Grayscale/00" },
  { group: "Surface", name: "Surface/Error", cssVar: "--color-surface-error", light: "Red/600", dark: "Red/400" },
  { group: "Surface", name: "Surface/Error-subtle", cssVar: "--color-surface-error-subtle", light: "Red/100", dark: "Red/900" },
  { group: "Surface", name: "Surface/Success", cssVar: "--color-surface-success", light: "Green/600", dark: "Green/300" },
  { group: "Surface", name: "Surface/Success-subtle", cssVar: "--color-surface-success-subtle", light: "Green/100", dark: "Green/900" },
  { group: "Surface", name: "Surface/Warning", cssVar: "--color-surface-warning", light: "Yellow/500", dark: "Yellow/400" },
  { group: "Surface", name: "Surface/Warning-subtle", cssVar: "--color-surface-warning-subtle", light: "Yellow/100", dark: "Yellow/900" },

  // Text
  { group: "Text", name: "Text/Primary", cssVar: "--color-text-primary", light: "Grayscale/1000", dark: "Grayscale/00" },
  { group: "Text", name: "Text/Secondary", cssVar: "--color-text-secondary", light: "Grayscale/700", dark: "Grayscale/300" },
  { group: "Text", name: "Text/Tertiary", cssVar: "--color-text-tertiary", light: "Grayscale/600", dark: "Grayscale/400" },
  { group: "Text", name: "Text/Inverted", cssVar: "--color-text-inverted", light: "Grayscale/00", dark: "Grayscale/1000" },
  { group: "Text", name: "Text/On-Strong", cssVar: "--color-text-on-strong", light: "Grayscale/00", dark: "Grayscale/00" },
  { group: "Text", name: "Text/On-Strong-Muted", cssVar: "--color-text-on-strong-muted", light: "Grayscale/300", dark: "Grayscale/300" },
  { group: "Text", name: "Text/On-Accent", cssVar: "--color-text-on-accent", light: "Grayscale/1000", dark: "Grayscale/1000" },
  { group: "Text", name: "Text/Error", cssVar: "--color-text-error", light: "Red/600", dark: "Red/300" },
  { group: "Text", name: "Text/Success", cssVar: "--color-text-success", light: "Green/700", dark: "Green/300" },
  { group: "Text", name: "Text/Info", cssVar: "--color-text-info", light: "Secondary/700", dark: "Secondary/300" },
  { group: "Text", name: "Text/Warning", cssVar: "--color-text-warning", light: "Yellow/700", dark: "Yellow/300" },
  { group: "Text", name: "Text/Hero-Start", cssVar: "--color-text-hero-start", light: "Grayscale/1000", dark: "Grayscale/00" },
  { group: "Text", name: "Text/Hero-End", cssVar: "--color-text-hero-end", light: "Grayscale/500", dark: "Grayscale/300" },

  // Border
  { group: "Border", name: "Border/Primary", cssVar: "--color-border-primary", light: "Grayscale-Alpha/700-32", dark: "Grayscale/700" },
  { group: "Border", name: "Border/Secondary", cssVar: "--color-border-secondary", light: "Grayscale-Alpha/700-16", dark: "Grayscale/800" },
  { group: "Border", name: "Border/Strong", cssVar: "--color-border-strong", light: "Grayscale-Alpha/700-64", dark: "Grayscale/500" },
  { group: "Border", name: "Border/Focus", cssVar: "--color-border-focus", light: "Primary/500", dark: "Primary/500" },
  { group: "Border", name: "Border/On-Strong", cssVar: "--color-border-on-strong", light: "Grayscale/700", dark: "Grayscale/700" },
  { group: "Border", name: "Border/Error", cssVar: "--color-border-error", light: "Red/500", dark: "Red/300" },
  { group: "Border", name: "Border/Success", cssVar: "--color-border-success", light: "Green/500", dark: "Green/300" },
  { group: "Border", name: "Border/Info", cssVar: "--color-border-info", light: "Secondary/500", dark: "Secondary/300" },
  { group: "Border", name: "Border/Warning", cssVar: "--color-border-warning", light: "Yellow/500", dark: "Yellow/300" },

  // Action
  { group: "Action", name: "Action/Primary", cssVar: "--color-action-primary", light: "Primary/500", dark: "Primary/500" },
  { group: "Action", name: "Action/Primary-Hover", cssVar: "--color-action-primary-hover", light: "Primary/400", dark: "Primary/400" },
  { group: "Action", name: "Action/Primary-Click", cssVar: "--color-action-primary-click", light: "Primary/300", dark: "Primary/300" },
  { group: "Action", name: "Action/Primary-Disabled", cssVar: "--color-action-primary-disabled", light: "Grayscale/200", dark: "Grayscale/700" },
  { group: "Action", name: "Action/Secondary", cssVar: "--color-action-secondary", light: "Grayscale/1000", dark: "Grayscale/00" },
  { group: "Action", name: "Action/Secondary-Hover", cssVar: "--color-action-secondary-hover", light: "Grayscale/900", dark: "Grayscale/100" },
  { group: "Action", name: "Action/Secondary-Click", cssVar: "--color-action-secondary-click", light: "Grayscale/800", dark: "Grayscale/200" },
  { group: "Action", name: "Action/Secondary-Disabled", cssVar: "--color-action-secondary-disabled", light: "Grayscale/200", dark: "Grayscale/700" },
  { group: "Action", name: "Action/Tertiary", cssVar: "--color-action-tertiary", light: "Grayscale/100", dark: "Grayscale/800" },
  { group: "Action", name: "Action/Tertiary-Hover", cssVar: "--color-action-tertiary-hover", light: "Grayscale/200", dark: "Grayscale/700" },
  { group: "Action", name: "Action/Tertiary-Click", cssVar: "--color-action-tertiary-click", light: "Grayscale/300", dark: "Grayscale/600" },
  { group: "Action", name: "Action/Tertiary-Disabled", cssVar: "--color-action-tertiary-disabled", light: "Grayscale/50", dark: "Grayscale/900" },
  { group: "Action", name: "Action/Error", cssVar: "--color-action-error", light: "Red/600", dark: "Red/400" },
  { group: "Action", name: "Action/Error-Hover", cssVar: "--color-action-error-hover", light: "Red/700", dark: "Red/300" },
  { group: "Action", name: "Action/Error-Click", cssVar: "--color-action-error-click", light: "Red/800", dark: "Red/200" },
  { group: "Action", name: "Action/Error-Disabled", cssVar: "--color-action-error-disabled", light: "Red/100", dark: "Red/900" },
  { group: "Action", name: "Action/Warning", cssVar: "--color-action-warning", light: "Yellow/500", dark: "Yellow/400" },
  { group: "Action", name: "Action/Warning-Hover", cssVar: "--color-action-warning-hover", light: "Yellow/400", dark: "Yellow/300" },
  { group: "Action", name: "Action/Warning-Click", cssVar: "--color-action-warning-click", light: "Yellow/300", dark: "Yellow/200" },
  { group: "Action", name: "Action/Warning-Disabled", cssVar: "--color-action-warning-disabled", light: "Yellow/100", dark: "Yellow/900" },

  // Icon
  { group: "Icon", name: "Icon/Default", cssVar: "--color-icon-default", light: "Grayscale/1000", dark: "Grayscale/00" },
  { group: "Icon", name: "Icon/Secondary", cssVar: "--color-icon-secondary", light: "Grayscale/600", dark: "Grayscale/300" },
  { group: "Icon", name: "Icon/Subtle", cssVar: "--color-icon-subtle", light: "Grayscale/500", dark: "Grayscale/400" },
  { group: "Icon", name: "Icon/Disabled", cssVar: "--color-icon-disabled", light: "Grayscale/300", dark: "Grayscale/700" },
  { group: "Icon", name: "Icon/On-Strong", cssVar: "--color-icon-on-strong", light: "Grayscale/00", dark: "Grayscale/00" },
  { group: "Icon", name: "Icon/On-Accent", cssVar: "--color-icon-on-accent", light: "Grayscale/1000", dark: "Grayscale/1000" },
  { group: "Icon", name: "Icon/Info", cssVar: "--color-icon-info", light: "Secondary/500", dark: "Secondary/300" },
  { group: "Icon", name: "Icon/Success", cssVar: "--color-icon-success", light: "Green/600", dark: "Green/300" },

  // Overlay
  { group: "Overlay", name: "Overlay/xs", cssVar: "--color-overlay-xs", light: "Grayscale-Alpha/700-16", dark: "Grayscale-Alpha/700-16" },
  { group: "Overlay", name: "Overlay/sm", cssVar: "--color-overlay-sm", light: "Grayscale-Alpha/700-32", dark: "Grayscale-Alpha/700-32" },
  { group: "Overlay", name: "Overlay/md", cssVar: "--color-overlay-md", light: "Grayscale-Alpha/700-48", dark: "Grayscale-Alpha/700-48" },
  { group: "Overlay", name: "Overlay/lg", cssVar: "--color-overlay-lg", light: "Grayscale-Alpha/700-64", dark: "Grayscale-Alpha/700-64" },
  { group: "Overlay", name: "Overlay/xlg", cssVar: "--color-overlay-xlg", light: "Grayscale-Alpha/700-80", dark: "Grayscale-Alpha/700-80" },
];

export const semanticGroups = ["Surface", "Text", "Border", "Action", "Icon", "Overlay"] as const;

export const spacingTokens = [
  { name: "Spacing-0", cssVar: "--space-0", value: "0" },
  { name: "Spacing-2", cssVar: "--space-2", value: "2" },
  { name: "Spacing-4", cssVar: "--space-4", value: "4" },
  { name: "Spacing-8", cssVar: "--space-8", value: "8" },
  { name: "Spacing-12", cssVar: "--space-12", value: "12" },
  { name: "Spacing-16", cssVar: "--space-16", value: "16" },
  { name: "Spacing-24", cssVar: "--space-24", value: "24" },
  { name: "Spacing-32", cssVar: "--space-32", value: "32" },
  { name: "Spacing-40", cssVar: "--space-40", value: "40" },
  { name: "Spacing-48", cssVar: "--space-48", value: "48" },
  { name: "Spacing-64", cssVar: "--space-64", value: "64" },
  { name: "Spacing-80", cssVar: "--space-80", value: "80" },
  { name: "Spacing-96", cssVar: "--space-96", value: "96" },
];

export const radiusTokens = [
  { name: "radius/0", cssVar: "--radius-0", value: "0" },
  { name: "radius/2", cssVar: "--radius-2", value: "2" },
  { name: "radius/4", cssVar: "--radius-4", value: "4" },
  { name: "radius/6", cssVar: "--radius-6", value: "6" },
  { name: "radius/8", cssVar: "--radius-8", value: "8" },
  { name: "radius/12", cssVar: "--radius-12", value: "12" },
  { name: "radius/16", cssVar: "--radius-16", value: "16" },
  { name: "radius/24", cssVar: "--radius-24", value: "24" },
  { name: "radius/full", cssVar: "--radius-full", value: "full" },
];

export const textStyles = [
  { name: "Heading / Heading 1", className: "heading-1", scale: "text-6xl", spec: "60 / 60, Semibold", sample: "Four student tools" },
  { name: "Heading / Heading 2", className: "heading-2", scale: "text-5xl", spec: "48 / 48, Semibold", sample: "How this showcase works" },
  { name: "Heading / Heading 3", className: "heading-3", scale: "text-4xl", spec: "36 / 40, Semibold", sample: "They turned open data" },
  { name: "Heading / Heading 4", className: "heading-4", scale: "text-3xl", spec: "30 / 36, Semibold", sample: "ChainSa — Myanmar EarthLens" },
  { name: "Heading / Heading 5", className: "heading-5", scale: "text-2xl", spec: "24 / 32, Semibold", sample: "Key features" },
  { name: "Heading / Heading 6", className: "heading-6", scale: "text-xl", spec: "20 / 28, Semibold", sample: "Project file" },
  { name: "Title / Title 1", className: "title-1", scale: "text-xl", spec: "20 / 28, Medium", sample: "UIT Innovation" },
  { name: "Title / Title 2", className: "title-2", scale: "text-lg", spec: "18 / 28, Medium", sample: "Open a project" },
  { name: "Title / Title 3", className: "title-3", scale: "text-base", spec: "16 / 24, Medium", sample: "Mission: Moonbound" },
  { name: "Title / Title 4", className: "title-4", scale: "text-sm", spec: "14 / 20, Medium", sample: "Projects" },
  { name: "Title / Title 5", className: "title-5", scale: "text-xs", spec: "12 / 16, Medium", sample: "Explore" },
  { name: "Body / Body 1", className: "body-1", scale: "text-base", spec: "16 / 24, Semibold", sample: "Every live link opens the team's website." },
  { name: "Body / Body 2", className: "body-2", scale: "text-base", spec: "16 / 24, Medium", sample: "The showcase has no accounts and no sign in." },
  { name: "Body / Body 3", className: "body-3", scale: "text-base", spec: "16 / 24, Regular", sample: "Teams from the University of Information Technology built these projects." },
  { name: "Body / Body 4", className: "body-4", scale: "text-sm", spec: "14 / 20, Semibold", sample: "Best Innovation Award" },
  { name: "Body / Body 5", className: "body-5", scale: "text-sm", spec: "14 / 20, Medium", sample: "Yangon, Myanmar" },
  { name: "Body / Body 6", className: "body-6", scale: "text-sm", spec: "14 / 20, Regular", sample: "Parami Road, Hlaing Campus, Yangon, Myanmar" },
  { name: "Body / Body 7", className: "body-7", scale: "text-lg", spec: "18 / 28, Regular", sample: "Open each project and try its live website." },
  { name: "Body / Body 8", className: "body-8", scale: "text-xl", spec: "20 / 28, Regular", sample: "Teams from UIT built four tools with open NASA data." },
  { name: "Button / Button-lg", className: "button-lg", scale: "text-lg", spec: "18 / 28, Semibold", sample: "See the projects" },
  { name: "Button / Button-md", className: "button-md", scale: "text-base", spec: "16 / 24, Semibold", sample: "See the projects" },
  { name: "Button / Button-sm", className: "button-sm", scale: "text-sm", spec: "14 / 20, Semibold", sample: "Open live site" },
  { name: "Button / Button-Xsm", className: "button-xsm", scale: "text-xs", spec: "12 / 16, Semibold", sample: "View on GitHub" },
  { name: "Caption / Caption 1", className: "caption-1", scale: "text-sm", spec: "14 / 20, Medium", sample: "Best Innovation Award" },
  { name: "Caption / Caption 2", className: "caption-2", scale: "text-sm", spec: "14 / 20, Regular", sample: "Four projects, two awards" },
  { name: "Caption / Caption 3", className: "caption-3", scale: "text-xs", spec: "12 / 16, Semibold", sample: "Yangon, Myanmar" },
  { name: "Caption / Caption 4", className: "caption-4", scale: "text-xs", spec: "12 / 16, Medium", sample: "Ground track" },
  { name: "Caption / Caption 5", className: "caption-5", scale: "text-xs", spec: "12 / 16, Regular", sample: "© 2026 University of Information Technology" },
];

export const buttonTypes = ["primary", "secondary", "tertiary", "error", "warning"] as const;

export const buttonStates = ["default", "hover", "pressed", "focus", "disabled"] as const;
