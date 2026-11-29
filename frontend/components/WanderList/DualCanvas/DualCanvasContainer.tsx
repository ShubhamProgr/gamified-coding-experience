"use client";

import CityMapCanvas from "./CityMapCanvas";
import PointerGraphCanvas from "./PointerGraphCanvas";

export default function DualCanvasContainer({
  level,
  activeNode,
  direction,
}: {
  level: number;
  activeNode: number;
  direction: "forward" | "backward";
}) {
  return <div className="wander-dual-canvas">
    <CityMapCanvas level={level} activeNode={activeNode} direction={direction} />
    <PointerGraphCanvas level={level} circular={level >= 9 && level <= 11} doubly={level >= 12} />
  </div>;
}
