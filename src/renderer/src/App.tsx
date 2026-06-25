import { useEffect } from "react";
import { FarmScene } from "./farm/FarmScene";
import { ModeTabs } from "./components/ModeTabs";
import { SessionStats } from "./components/SessionStats";
import { SettingsPanel } from "./components/SettingsPanel";
import { TimerPanel } from "./components/TimerPanel";
import { useTimer } from "./timer/useTimer";

export function App() {
  const timer = useTimer();

  useEffect(() => {
    if (timer.state.status !== "completed") {
      return;
    }

    window.cozyPomodoro.notifySessionComplete({
      mode: timer.state.mode,
      nextMode: timer.state.mode
    });
  }, [timer.state.mode, timer.state.status]);

  return (
    <main className="app-shell">
      <FarmScene mode={timer.state.mode} status={timer.state.status} />
      <div className="app-shell__controls">
        <ModeTabs activeMode={timer.state.mode} onModeChange={timer.setMode} />
        <TimerPanel
          timer={timer.state}
          onPause={timer.pause}
          onReset={timer.reset}
          onSkip={timer.skip}
          onStart={timer.start}
        />
        <SessionStats completedFocusSessions={timer.state.completedFocusSessions} />
        <SettingsPanel
          autoStartNext={timer.state.autoStartNext}
          onAutoStartNextChange={timer.setAutoStartNext}
        />
      </div>
    </main>
  );
}
