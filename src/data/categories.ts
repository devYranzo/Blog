export type CategoryIcon =
  | "code"
  | "wrench"
  | "monitor"
  | "server"
  | "rocket"
  | "architecture"
  | "terminal"
  | "windows"
  | "bars"
  | "tag";

export interface CategoryDefinition {
  label: string;
  icon: CategoryIcon;
  color: string;
}

// Categories are the platforms the CTFs come from.
// To add one: add an entry here and use its key as `platform` in a post.
export const categories = {
  hackthebox: {
    label: "Hack The Box",
    icon: "server",
    color: "101, 163, 13",
  },

  hackmyvm: {
    label: "HackMyVM",
    icon: "monitor",
    color: "6, 182, 212",
  },

  tryhackme: {
    label: "TryHackMe",
    icon: "rocket",
    color: "239, 68, 68",
  },

  vulnhub: {
    label: "VulnHub",
    icon: "wrench",
    color: "139, 92, 246",
  },

  dockerlabs: {
    label: "DockerLabs",
    icon: "code",
    color: "59, 130, 246",
  },

  other: {
    label: "Other",
    icon: "tag",
    color: "107, 114, 128",
  },
} satisfies Record<string, CategoryDefinition>;

export type CategoryKey = keyof typeof categories;

export const categoryKeys = Object.keys(categories) as [
  CategoryKey,
  ...CategoryKey[],
];

export function getCategory(category: string): CategoryDefinition {
  return (
    categories[category as CategoryKey] ?? {
      label: category,
      icon: "tag",
      color: "107, 114, 128",
    }
  );
}
