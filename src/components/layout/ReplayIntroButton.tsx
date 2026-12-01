"use client";

import { REPLAY_SPLASH_EVENT } from "@/components/layout/SplashScreen";

export default function ReplayIntroButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(REPLAY_SPLASH_EVENT))}
      className="min-h-[44px] inline-flex items-center font-mono text-xs text-accent hover:text-accent-hover transition-colors"
    >
      Replay Intro
    </button>
  );
}
