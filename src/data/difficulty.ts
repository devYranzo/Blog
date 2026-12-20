export interface DifficultyDefinition {
  label: string;
  color: string;
}

// Difficulty levels, shared by most CTF platforms.
// To add one: add an entry here and use its key as `difficulty` in a post.
export const difficulties = {
  easy: {
    label: "Easy",
    color: "34, 197, 94",
  },

  medium: {
    label: "Medium",
    color: "245, 158, 11",
  },

  hard: {
    label: "Hard",
    color: "239, 68, 68",
  },

  insane: {
    label: "Insane",
    color: "168, 85, 247",
  },
} satisfies Record<string, DifficultyDefinition>;

export type DifficultyKey = keyof typeof difficulties;

export const difficultyKeys = Object.keys(difficulties) as [
  DifficultyKey,
  ...DifficultyKey[],
];

export function getDifficulty(difficulty: string): DifficultyDefinition {
  return (
    difficulties[difficulty as DifficultyKey] ?? {
      label: difficulty,
      color: "107, 114, 128",
    }
  );
}
