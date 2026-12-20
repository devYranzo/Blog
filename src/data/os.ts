import type { CategoryIcon } from "./categories";

export interface OsDefinition {
  label: string;
  icon: CategoryIcon;
  color: string;
}

// Operating system of the target machine.
// To add one: add an entry here and use its key as `os` in a post.
export const operatingSystems = {
  linux: {
    label: "Linux",
    icon: "terminal",
    color: "202, 138, 4",
  },

  windows: {
    label: "Windows",
    icon: "windows",
    color: "14, 165, 233",
  },
} satisfies Record<string, OsDefinition>;

export type OsKey = keyof typeof operatingSystems;

export const osKeys = Object.keys(operatingSystems) as [OsKey, ...OsKey[]];

export function getOs(os: string): OsDefinition {
  return (
    operatingSystems[os as OsKey] ?? {
      label: os,
      icon: "tag",
      color: "107, 114, 128",
    }
  );
}
