import type { TimerMode } from "../timer/timerTypes";

type ModeTabsProps = {
  activeMode: TimerMode;
  onModeChange: (mode: TimerMode) => void;
};

const modes: Array<{ mode: TimerMode; label: string }> = [
  { mode: "focus", label: "Focus" },
  { mode: "shortBreak", label: "Short" },
  { mode: "longBreak", label: "Long" }
];

export function ModeTabs({ activeMode, onModeChange }: ModeTabsProps) {
  return (
    <div className="mode-tabs" role="tablist" aria-label="Timer modes">
      {modes.map(({ mode, label }) => (
        <button
          aria-selected={activeMode === mode}
          className="mode-tabs__tab"
          key={mode}
          onClick={() => onModeChange(mode)}
          role="tab"
          type="button"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
