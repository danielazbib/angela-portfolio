import { useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

// Red velvet stage curtain for the home hero. When `play` is true the drapes start
// closed with a "Now presenting" card, then swing open and stay gathered at the
// edges. With Reduce Motion on (or once it has played) they are simply open.
// It never blocks clicks: every layer has pointer-events: none.
export default function Curtain({ play }) {
  const reduced = useReducedMotion();
  const [done, setDone] = useState(false);
  const animate = play && !reduced && !done;

  return (
    <div className={`curtain${animate ? " is-playing" : ""}`} aria-hidden="true">
      <div className="curtain__valance" />
      <div className="curtain__drape curtain__drape--left" />
      <div
        className="curtain__drape curtain__drape--right"
        onAnimationEnd={(e) => {
          if (e.animationName === "drape-open") setDone(true);
        }}
      />
      {animate && (
        <div className="curtain__card">
          <span className="curtain__kicker">Now presenting</span>
          <span className="curtain__name">Angela Fernanda Sanchez</span>
        </div>
      )}
    </div>
  );
}
