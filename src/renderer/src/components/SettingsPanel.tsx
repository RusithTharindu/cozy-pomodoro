type SettingsPanelProps = {
  autoStartNext: boolean;
  onAutoStartNextChange: (value: boolean) => void;
};

export function SettingsPanel({ autoStartNext, onAutoStartNextChange }: SettingsPanelProps) {
  return (
    <section className="settings-panel" aria-label="Timer settings">
      <label className="settings-panel__toggle">
        <input
          checked={autoStartNext}
          onChange={(event) => onAutoStartNextChange(event.target.checked)}
          type="checkbox"
        />
        <span>Auto-start next session</span>
      </label>
    </section>
  );
}
