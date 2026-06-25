export type TimerMode = "focus" | "shortBreak" | "longBreak";
export type TimerStatus = "idle" | "running" | "paused" | "completed";

export type TimerDurations = Record<TimerMode, number>;

export type TimerState = {
  mode: TimerMode;
  status: TimerStatus;
  durationSeconds: number;
  remainingSeconds: number;
  endsAt: number | null;
  completedFocusSessions: number;
  autoStartNext: boolean;
  longBreakEvery: number;
  durations: TimerDurations;
};

export type TimerAction =
  | { type: "start"; now: number }
  | { type: "pause"; now: number }
  | { type: "reset" }
  | { type: "skip"; now: number }
  | { type: "tick"; now: number }
  | { type: "setMode"; mode: TimerMode }
  | { type: "setAutoStartNext"; autoStartNext: boolean };
