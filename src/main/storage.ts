import { app } from "electron";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

export type TimerModeDurations = {
  focus: number;
  shortBreak: number;
  longBreak: number;
};

export type StoredSettings = {
  durations: TimerModeDurations;
  longBreakEvery: number;
  autoStartNext: boolean;
  soundEnabled: boolean;
  minimizeToTray: boolean;
  alwaysOnTop: boolean;
  stats: Record<string, { completedFocusSessions: number }>;
};

export const defaultSettings: StoredSettings = {
  durations: {
    focus: 1500,
    shortBreak: 300,
    longBreak: 900
  },
  longBreakEvery: 4,
  autoStartNext: false,
  soundEnabled: true,
  minimizeToTray: false,
  alwaysOnTop: false,
  stats: {}
};

const settingsPath = (): string => join(app.getPath("userData"), "settings.json");

export async function readSettings(): Promise<StoredSettings> {
  try {
    const raw = await readFile(settingsPath(), "utf8");
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return defaultSettings;
  }
}

export async function saveSettings(settings: StoredSettings): Promise<StoredSettings> {
  const target = settingsPath();
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, JSON.stringify(settings, null, 2), "utf8");
  return settings;
}
