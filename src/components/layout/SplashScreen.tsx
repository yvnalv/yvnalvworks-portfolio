"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GREETINGS = [
  "Hello",
  "Halo",
  "Bonjour",
  "こんにちは",
  "Hola",
  "Guten Tag",
  "안녕하세요",
  "yvnalvworks",
] as const;

const SESSION_KEY = "yvnalv_intro_seen";
export const REPLAY_SPLASH_EVENT = "yvnalv:replay-splash";

export default function SplashScreen() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [word, setWord] = useState<string>(GREETINGS[0]);
  const [fading, setFading] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishSplash = useCallback(() => {
    clearTimers();
    setExiting(true);
    document.body.classList.remove("splash-running");
    const hideId = window.setTimeout(() => {
      setVisible(false);
      setExiting(false);
    }, 800);
    timersRef.current.push(hideId);
  }, [clearTimers]);

  const startSplash = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    clearTimers();
    document.body.classList.add("splash-running");
    setExiting(false);
    setFading(false);
    setWord(GREETINGS[0]);
    setVisible(true);

    let elapsed = 400;
    for (let i = 1; i < GREETINGS.length; i++) {
      const nextWord = GREETINGS[i];
      const stepId = window.setTimeout(() => {
        setFading(true);
        const swapId = window.setTimeout(() => {
          setWord(nextWord);
          setFading(false);
        }, 45);
        timersRef.current.push(swapId);
      }, elapsed);
      timersRef.current.push(stepId);
      elapsed += i === GREETINGS.length - 1 ? 260 : 145;
    }

    const doneId = window.setTimeout(() => {
      finishSplash();
    }, elapsed);
    timersRef.current.push(doneId);
  }, [clearTimers, finishSplash]);

  useEffect(() => {
    try {
      const seen = window.sessionStorage.getItem(SESSION_KEY);
      if (!seen) {
        window.sessionStorage.setItem(SESSION_KEY, "1");
        startSplash();
      }
    } catch {
      // sessionStorage may be unavailable in restricted contexts
    }

    const onReplay = () => startSplash();
    window.addEventListener(REPLAY_SPLASH_EVENT, onReplay);
    return () => {
      window.removeEventListener(REPLAY_SPLASH_EVENT, onReplay);
      clearTimers();
      document.body.classList.remove("splash-running");
    };
  }, [clearTimers, startSplash]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishSplash();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, finishSplash]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome intro overlay"
      onClick={finishSplash}
      className={`splash-overlay ${exiting ? "exiting" : ""}`}
    >
      <div
        className={`inline-flex items-center gap-3.5 text-[clamp(2.1rem,7vw,3.8rem)] font-medium tracking-[-0.03em] text-foreground transition-all duration-100 ${
          fading ? "opacity-30 blur-[2px]" : "opacity-100 blur-0"
        }`}
      >
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#c1ff72]"
          aria-hidden="true"
        />
        <span>{word}</span>
      </div>
      <p className="absolute bottom-8 font-mono text-xs text-foreground-muted">
        Click or press Esc to skip
      </p>
      <div className="splash-dome" aria-hidden="true" />
    </div>
  );
}
