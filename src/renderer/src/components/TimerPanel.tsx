import { IconButton } from "./IconButton";
import type { TimerState } from "../timer/timerTypes";

type TimerPanelProps = {
  timer: TimerState;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
};

export function TimerPanel({ timer, onStart, onPause, onReset, onSkip }: TimerPanelProps) {
  const minutes = Math.floor(timer.remainingSeconds / 60).toString().padStart(2, "0");
  const seconds = (timer.remainingSeconds % 60).toString().padStart(2, "0");
  const isRunning = timer.status === "running";

  return (
    <section className="timer-panel" aria-label="Timer controls">
      <p className="timer-panel__status">{modeLabel(timer.mode)}</p>
      <div className="timer-panel__time" aria-live="polite">
        {minutes}:{seconds}
      </div>
      <div className="timer-panel__controls">
        <IconButton
          icon={isRunning ? "II" : ">"}
          label={isRunning ? "Pause" : "Start"}
          onClick={isRunning ? onPause : onStart}
          type="button"
        />
        <IconButton icon="R" label="Reset" onClick={onReset} type="button" />
        <IconButton icon=">>" label="Skip" onClick={onSkip} type="button" />
      </div>
    </section>
  );
}

function modeLabel(mode: TimerState["mode"]): string {
  if (mode === "shortBreak") {
    return "Short Break";
  }

  if (mode === "longBreak") {
    return "Long Break";
  }

  return "Focus";
}
