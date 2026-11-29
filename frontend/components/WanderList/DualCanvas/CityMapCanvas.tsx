"use client";

import { getLevelLandmarks, routePosition } from "../config/landmarksConfig";
import TravelerAvatar from "./TravelerAvatar";

export default function CityMapCanvas({
  level = 1,
  activeNode = 0,
  direction = "forward",
}: {
  level?: number;
  activeNode?: number;
  direction?: "forward" | "backward";
}) {
  const landmarks = getLevelLandmarks(level);
  const count = landmarks.length;
  return (
    <section className="wander-city">
      <div className="wander-city__sun" aria-hidden="true">☀</div>
      <div className="wander-cloud wander-cloud--one">☁️</div>
      <div className="wander-cloud wander-cloud--two">☁️</div>
      <div className="wander-city-header"><span>☀️ CITY MAP</span><small>DAYLIGHT DISTRICT · 24°C</small></div>
      <div className="wander-city__horizon" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </div>
      <div className="wander-road wander-road--horizontal" />
      <div className="wander-road wander-road--vertical" />
      <div className="wander-route" aria-label="Itinerary route">
        {landmarks.map((landmark, index) => {
          const position = routePosition(index, count);
          return (
            <div
              className={`wander-landmark ${index === activeNode ? "is-active" : ""}`}
              key={`${landmark.name}-${index}`}
              style={{ left: position.left, top: position.top, ["--landmark-color" as string]: landmark.color }}
            >
              <div className="wander-landmark-building">
                <span className="wander-landmark-roof" />
                <div className="wander-landmark-icon">{landmark.icon}</div>
                <span className="wander-landmark-door" />
              </div>
              <span>{landmark.name}</span>
            </div>
          );
        })}
        <TravelerAvatar direction={direction} position={activeNode} count={count} />
      </div>
      <div className="wander-city-footer">✿ A cheerful route is waiting for your pointers ✿</div>
    </section>
  );
}
