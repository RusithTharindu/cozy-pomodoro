type SessionStatsProps = {
  completedFocusSessions: number;
};

export function SessionStats({ completedFocusSessions }: SessionStatsProps) {
  return (
    <section className="session-stats" aria-label="Daily focus session count">
      <span>Today</span>
      <strong>{completedFocusSessions}</strong>
      <span>focus sessions</span>
    </section>
  );
}
