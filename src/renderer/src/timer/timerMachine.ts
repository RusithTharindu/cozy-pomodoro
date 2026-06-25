import type { TimerAction, TimerDurations, TimerMode, TimerState } from "./timerTypes";

export const defaultDurations: TimerDurations = {
  focus: 1500,
  shortBreak: 300,
  longBreak: 900
};

export function createInitialTimerState(overrides: Partial<TimerState> = {}): TimerState {
  const durations = overrides.durations ?? defaultDurations;

  return {
    mode: "focus",
    status: "idle",
    durationSeconds: durations.focus,
    remainingSeconds: durations.focus,
    endsAt: null,
    completedFocusSessions: 0,
    autoStartNext: false,
    longBreakEvery: 4,
    durations,
    ...overrides
  };
}

export function timerReducer(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case "start": {
      if (state.status === "running") {
        return state;
      }

      return {
        ...state,
        status: "running",
        endsAt: action.now + state.remainingSeconds * 1000
      };
    }

    case "pause": {
      if (state.status !== "running" || state.endsAt === null) {
        return state;
      }

      return {
        ...state,
        status: "paused",
        remainingSeconds: secondsRemaining(state.endsAt, action.now),
        endsAt: null
      };
    }

    case "reset":
      return {
        ...state,
        status: "idle",
        remainingSeconds: state.durationSeconds,
        endsAt: null
      };

    case "tick": {
      if (state.status !== "running" || state.endsAt === null) {
        return state;
      }

      const remainingSeconds = secondsRemaining(state.endsAt, action.now);
      if (remainingSeconds > 0) {
        return { ...state, remainingSeconds };
      }

      return completeSession(state);
    }

    case "skip":
      return completeSession(state);

    case "setMode":
      return switchMode(state, action.mode);

    case "setAutoStartNext":
      return { ...state, autoStartNext: action.autoStartNext };

    default:
      return state;
  }
}

function secondsRemaining(endsAt: number, now: number): number {
  return Math.max(0, Math.ceil((endsAt - now) / 1000));
}

function completeSession(state: TimerState): TimerState {
  const completedFocusSessions =
    state.mode === "focus" ? state.completedFocusSessions + 1 : state.completedFocusSessions;
  const nextMode = getNextMode(state.mode, completedFocusSessions, state.longBreakEvery);
  const nextDuration = state.durations[nextMode];

  return {
    ...state,
    mode: nextMode,
    status: state.autoStartNext ? "running" : "completed",
    durationSeconds: nextDuration,
    remainingSeconds: nextDuration,
    endsAt: state.autoStartNext ? Date.now() + nextDuration * 1000 : null,
    completedFocusSessions
  };
}

function switchMode(state: TimerState, mode: TimerMode): TimerState {
  const durationSeconds = state.durations[mode];

  return {
    ...state,
    mode,
    status: "idle",
    durationSeconds,
    remainingSeconds: durationSeconds,
    endsAt: null
  };
}

function getNextMode(
  mode: TimerMode,
  completedFocusSessions: number,
  longBreakEvery: number
): TimerMode {
  if (mode !== "focus") {
    return "focus";
  }

  return completedFocusSessions % longBreakEvery === 0 ? "longBreak" : "shortBreak";
}
