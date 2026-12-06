"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

function FlatRecord() {
  return (
    <div className="vinyl-wrap" aria-label="Spinning gold vinyl record" role="img">
      <div className="vinyl-shadow" />
      <span className="vinyl-orbit-ring orbit-ring-one" aria-hidden="true" />
      <span className="vinyl-orbit-ring orbit-ring-two" aria-hidden="true" />
      <span className="vinyl-orbit-ring orbit-ring-three" aria-hidden="true" />
      <div className="vinyl-record">
        <div className="vinyl-groove groove-one" />
        <div className="vinyl-groove groove-two" />
        <div className="vinyl-groove groove-three" />
        <div className="vinyl-groove groove-four" />
        <div className="vinyl-label"><span>V</span></div>
        <div className="vinyl-hole" />
      </div>
      <span className="vinyl-spark spark-one">✳</span>
      <span className="vinyl-spark spark-two">✳</span>
      <span className="vinyl-caption">SOUNDTRACK YOUR MOMENT</span>
    </div>
  );
}

const ThreeRecord = dynamic(() => import("./three-record").catch(() => ({ default: FlatRecord })), {
  ssr: false,
  loading: () => <FlatRecord />,
});

export default function HeroRecord() {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  return reducedMotion ? <FlatRecord /> : <ThreeRecord fallback={<FlatRecord />} />;
}
