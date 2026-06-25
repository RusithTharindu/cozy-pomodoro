import type { CSSProperties } from "react";
import type { TimerMode, TimerStatus } from "../timer/timerTypes";
import { assetMap } from "./assetMap";
import { ambientParticles } from "./particles";

type FarmSceneProps = {
  mode: TimerMode;
  status: TimerStatus;
};

export function FarmScene({ mode, status }: FarmSceneProps) {
  return (
    <section
      className={`farm-scene farm-scene--${mode} farm-scene--${status}`}
      aria-label="Cozy farm scene"
      style={
        {
          "--harvest-bg": `url("${assetMap.harvestBackgroundUrl}")`,
          "--leaf-frames": `url("${assetMap.leafFramesUrl}")`,
          "--fence-sheet": `url("${assetMap.fenceSheetUrl}")`,
          "--object-sheet": `url("${assetMap.objectSheetUrl}")`,
          "--tree-sheet": `url("${assetMap.treeSheetUrl}")`
        } as CSSProperties
      }
    >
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
        <div className="farm-scene__tree farm-scene__tree--center" />
        <div className="farm-scene__fence farm-scene__fence--left" />
        <div className="farm-scene__fence farm-scene__fence--right" />
        <div className="farm-scene__leaf farm-scene__leaf--one" />
        <div className="farm-scene__leaf farm-scene__leaf--two" />
        <div className="farm-scene__leaf farm-scene__leaf--three" />
        <div className="farm-scene__basket farm-scene__basket--one" />
        <div className="farm-scene__basket farm-scene__basket--two" />
      </div>
    </section>
  );
}
