import React, { useEffect, useState } from 'react';
import { usePreferences } from '../contexts/PreferencesContext';

const SESSION_CURTAIN_KEY = 'autostrat_curtain_seen_v1';

interface LoadingCurtainProps {
  onComplete?: () => void;
}

export const LoadingCurtain: React.FC<LoadingCurtainProps> = ({ onComplete }) => {
  const { effectiveMotion } = usePreferences();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_CURTAIN_KEY);
    } catch {
      return false;
    }
  });
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    if (!visible) return;

    const finish = () => {
      try {
        sessionStorage.setItem(SESSION_CURTAIN_KEY, '1');
      } catch {
        // ignore storage limits
      }
      if (effectiveMotion === 'off') {
        setVisible(false);
        onComplete?.();
      } else {
        setExiting(true);
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 420);
      }
    };

    if (effectiveMotion === 'off') {
      const quick = setTimeout(finish, 320);
      return () => clearTimeout(quick);
    }

    let cancelled = false;
    const minWait = new Promise<void>((res) => setTimeout(res, 950));
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const heroPreload = new Promise<void>((res) => {
      const img = new Image();
      img.onload = () => res();
      img.onerror = () => res();
      img.src = '/hero/hero-cyberster-night.webp';
      setTimeout(res, 1400);
    });

    const stepTimer = setInterval(() => {
      setProgress((p) => (p < 88 ? p + 12 : p));
    }, 160);

    Promise.all([minWait, fontsReady, heroPreload]).then(() => {
      if (cancelled) return;
      clearInterval(stepTimer);
      setProgress(100);
      setTimeout(() => {
        if (!cancelled) finish();
      }, 180);
    });

    return () => {
      cancelled = true;
      clearInterval(stepTimer);
    };
  }, [visible, effectiveMotion, onComplete]);

  if (!visible) return null;

  const dismissNow = () => {
    try {
      sessionStorage.setItem(SESSION_CURTAIN_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
    onComplete?.();
  };

  return (
    <div
      role="status"
      aria-label="Initialising Automotive Intelligence"
      className={`fixed inset-0 z-50 bg-[#080809] bg-precision-grid flex flex-col items-center justify-center px-6 transition-opacity duration-400 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="mx-auto w-full h-px bg-[#252528] overflow-hidden relative">
          <div
            className="h-full bg-[#E5A93C] transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="space-y-2">
          <div className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.26em] text-[#F5F5F7]">
            AUTOSTRAT
          </div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#A1A1AA] uppercase">
            INITIALISING AUTOMOTIVE INTELLIGENCE
          </p>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#71717A] border-t border-[#252528] pt-3">
          <span>177 INDIA PV MODELS</span>
          <span>16 ECONOMIC ENGINES</span>
          <span className="text-[#E5A93C]">{progress}%</span>
        </div>

        <button
          type="button"
          onClick={dismissNow}
          className="text-[11px] font-mono text-[#71717A] hover:text-[#F5F5F7] transition-colors underline underline-offset-4"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
};
