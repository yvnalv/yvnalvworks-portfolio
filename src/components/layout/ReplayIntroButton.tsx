"use client";

import { REPLAY_SPLASH_EVENT } from "@/components/layout/SplashScreen";

export default function ReplayIntroButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(REPLAY_SPLASH_EVENT))}
      className="text-sm text-[#c1ff72] hover:text-[#d4ff9a] transition cursor-pointer"
    >
      Replay Intro
    </button>
  );
}
