"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const INTRO_SESSION_KEY = "vibes-dj-intro-played";
const equalizerBars = Array.from({ length: 42 }, (_, index) => ({
  height: 12 + ((index * 17) % 35),
  duration: `${0.86 + (index % 5) * 0.09}s`,
  delay: `${-((index % 9) * 0.12)}s`,
}));

function IntroRecord() {
  return (
    <svg className="intro-record-svg" viewBox="0 0 220 220" role="presentation">
      <defs>
        <radialGradient id="intro-record-gold" cx="31%" cy="24%" r="77%">
          <stop offset="0" stopColor="#F8E5A0" />
          <stop offset=".28" stopColor="#D4AF37" />
          <stop offset=".68" stopColor="#896714" />
          <stop offset="1" stopColor="#E0BC4C" />
        </radialGradient>
        <radialGradient id="intro-label-gold" cx="32%" cy="27%" r="78%">
          <stop offset="0" stopColor="#FFF0AE" />
          <stop offset=".54" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#896714" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="105" fill="url(#intro-record-gold)" stroke="#F0D98A" strokeWidth="2" />
      {[94, 88, 81, 74, 67, 60, 53].map((radius) => (
        <circle key={radius} cx="110" cy="110" r={radius} fill="none" stroke={radius % 2 ? "#271D08" : "#F3D66E"} strokeOpacity=".58" strokeWidth="1.4" />
      ))}
      <circle cx="110" cy="110" r="42" fill="url(#intro-label-gold)" stroke="#FFE9A0" strokeWidth="2" />
      <text x="110" y="118" textAnchor="middle" fill="#332609" fontFamily="Syne Variable, sans-serif" fontSize="25" fontWeight="800">V</text>
      <circle cx="110" cy="110" r="5" fill="#171108" stroke="#FFE9A0" strokeWidth="1" />
    </svg>
  );
}

function Equalizer() {
  return (
    <div className="intro-equalizer" aria-hidden="true">
      {equalizerBars.map((bar, index) => (
        <span
          key={index}
          style={{
            "--equalizer-height": `${bar.height}px`,
            "--equalizer-duration": bar.duration,
            "--equalizer-delay": bar.delay,
          }}
        />
      ))}
    </div>
  );
}

export default function SiteIntro() {
  const [isPlaying, setIsPlaying] = useState(false);
  const timeoutRef = useRef(null);

  const finishIntro = useCallback(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    document.documentElement.classList.remove("intro-playing");
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return undefined;

    try {
      if (window.sessionStorage.getItem(INTRO_SESSION_KEY)) return undefined;
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      return undefined;
    }

    let active = true;
    const finishForReducedMotion = (event) => {
      if (event.matches && active) finishIntro();
    };

    document.documentElement.classList.add("intro-playing");
    setIsPlaying(true);
    timeoutRef.current = window.setTimeout(finishIntro, 3450);
    preference.addEventListener("change", finishForReducedMotion);

    return () => {
      active = false;
      preference.removeEventListener("change", finishForReducedMotion);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      document.documentElement.classList.remove("intro-playing");
    };
  }, [finishIntro]);

  if (!isPlaying) return null;

  return (
    <div className="site-intro-overlay">
      <div className="intro-curtains" aria-hidden="true">
        <motion.div
          className="intro-curtain intro-curtain-left"
          initial={{ x: 0 }}
          animate={{ x: "-102%" }}
          transition={{ delay: 2.66, duration: 0.64, ease: [0.72, 0, 0.28, 1] }}
        />
        <motion.div
          className="intro-curtain intro-curtain-right"
          initial={{ x: 0 }}
          animate={{ x: "102%" }}
          transition={{ delay: 2.66, duration: 0.64, ease: [0.72, 0, 0.28, 1] }}
        />
      </div>

      <motion.div
        className="intro-visuals"
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 0] }}
        transition={{ times: [0, 0.82, 1], delay: 0, duration: 3.25, ease: "linear" }}
      >
        <div className="intro-turntable">
          <div className="intro-platter" />
          <div className="intro-turntable-base" />
          <motion.div
            className="intro-record-drop"
            initial={{ y: -118, rotate: -18, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.62, ease: [0.2, 0.82, 0.3, 1] }}
          >
            <motion.div
              className="intro-record-spin"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ delay: 0.96, duration: 2.3, repeat: Infinity, ease: "linear" }}
            >
              <IntroRecord />
            </motion.div>
          </motion.div>
          <motion.div
            className="intro-tonearm"
            initial={{ rotate: -28, y: -7 }}
            animate={{ rotate: 28, y: 0 }}
            transition={{ delay: 1.14, duration: 0.45, ease: [0.28, 0.7, 0.35, 1] }}
          >
            <span className="intro-tonearm-bar" />
            <span className="intro-tonearm-head" />
          </motion.div>
        </div>

        <motion.svg
          className="intro-wave"
          viewBox="0 0 900 64"
          preserveAspectRatio="none"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.72, duration: 0.48, ease: [0.3, 0.75, 0.2, 1] }}
          style={{ transformOrigin: "left center" }}
        >
          <path d="M0 32h170l18-1 10-7 12 16 14-34 15 50 15-31 14 7 20 0h180l18-1 10-7 12 16 14-34 15 50 15-31 14 7 20 0h180l18-1 10-7 12 16 14-34 15 50 15-31 14 7 20 0h160" />
        </motion.svg>

        <motion.p
          className="intro-wordmark"
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2.04, duration: 0.42, ease: "easeOut" }}
        >
          Vibes Entertainment
        </motion.p>
        <Equalizer />
      </motion.div>

      <button className="intro-skip" type="button" onClick={finishIntro} aria-label="Skip intro">
        Skip
      </button>
    </div>
  );
}
