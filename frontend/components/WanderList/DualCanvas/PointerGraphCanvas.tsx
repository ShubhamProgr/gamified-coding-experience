"use client";

import { getLevelLandmarks } from "../config/landmarksConfig";

export default function PointerGraphCanvas({
  level = 1,
  circular = false,
  doubly = false,
}: {
  level?: number;
  circular?: boolean;
  doubly?: boolean;
}) {
  const landmarks = getLevelLandmarks(level);
  return (
    <section className="wander-graph">
      <div className="wander-city-header"><span>🔗 POINTER GRAPH</span><small>{doubly ? "DOUBLY LINKED" : circular ? "CIRCULAR ROUTE" : "SINGLY LINKED"}</small></div>
      <div className="wander-nodes">
        {landmarks.map((landmark, index) => (
          <div className="wander-node-wrap" key={`${landmark.name}-${index}`}>
            {index > 0 && <div className="wander-pointer wander-pointer--next">➜ <small>next</small></div>}
            <article className="wander-node" style={{ ["--landmark-color" as string]: landmark.color }}>
              {doubly && <small className="wander-node-pointer">← prev</small>}
              <strong>{landmark.icon} {landmark.name}</strong>
              <small>data: stop_{index + 1}</small>
              <small className="wander-node-pointer">next →</small>
            </article>
          </div>
        ))}
      </div>
      <div className="wander-null-sign">{circular ? "↻ roundabout" : "🪧 End of road / None"}</div>
    </section>
  );
}
