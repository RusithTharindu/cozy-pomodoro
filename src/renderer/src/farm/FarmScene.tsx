import type { TimerMode, TimerStatus } from "../timer/timerTypes";
import { ambientParticles } from "./particles";

type FarmSceneProps = {
  mode: TimerMode;
  status: TimerStatus;
};

export function FarmScene({ mode, status }: FarmSceneProps) {
  return (
    <section className={`farm-scene farm-scene--${mode} farm-scene--${status}`} aria-label="Cozy farm scene">
      <div className="farm-scene__sky">
        <div className="farm-scene__sun" />
        {ambientParticles.map((particle) => (
          <span
            className="farm-scene__particle"
            key={particle.id}
            style={{
              left: `${particle.left}%`,
              animationDelay: `${particle.delay}s`,
              width: `${particle.size}px`,
              height: `${particle.size}px`
            }}
          />
        ))}
      </div>
      <div className="farm-scene__ground" aria-hidden="true">
        <div className="farm-scene__tree farm-scene__tree--left" />
        <div className="farm-scene__tree farm-scene__tree--right" />
        <div className="farm-scene__fence" />
        <div className="farm-scene__field">
          {Array.from({ length: 24 }, (_, index) => (
            <span className="farm-scene__crop" key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
