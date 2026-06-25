import { useEffect, useReducer } from "react";
import { createInitialTimerState, timerReducer } from "./timerMachine";
import type { TimerMode, TimerState } from "./timerTypes";

export function useTimer(initialState?: Partial<TimerState>) {
  const [state, dispatch] = useReducer(
    timerReducer,
    initialState,
    createInitialTimerState
  );

  useEffect(() => {
    if (state.status !== "running") {
      return;
    }

    const id = window.setInterval(() => {
      dispatch({ type: "tick", now: Date.now() });
    }, 250);

    return () => window.clearInterval(id);
  }, [state.status]);

  return {
    state,
    start: () => dispatch({ type: "start", now: Date.now() }),
    pause: () => dispatch({ type: "pause", now: Date.now() }),
    reset: () => dispatch({ type: "reset" }),
    skip: () => dispatch({ type: "skip", now: Date.now() }),
    setMode: (mode: TimerMode) => dispatch({ type: "setMode", mode }),
    setAutoStartNext: (autoStartNext: boolean) =>
      dispatch({ type: "setAutoStartNext", autoStartNext })
  };
}
