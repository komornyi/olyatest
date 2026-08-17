import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import './styles.css';

const ASSET_ROOT = '/assets/';
const FRAMES = Array.from({ length: 11 }, (_, index) =>
  `${ASSET_ROOT}odesa-${String(index + 1).padStart(2, '0')}.webp`,
);

const rrEase = [0.39, 0.575, 0.565, 1];
const sineEase = [0.445, 0.05, 0.55, 0.95];

function RRLoader({ onComplete }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let completeTimer;
    const minimumTime = reduceMotion ? 250 : 2350;
    const startedAt = performance.now();

    const finish = () => {
      const remaining = Math.max(0, minimumTime - (performance.now() - startedAt));
      completeTimer = window.setTimeout(onComplete, remaining);
    };

    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });

    return () => {
      window.removeEventListener('load', finish);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete, reduceMotion]);

  return (
    <motion.section
      className="rr-loader"
      aria-label="Loading"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: reduceMotion ? 0.15 : 0.85, ease: rrEase }}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <motion.p
          key={index}
          initial={{ opacity: reduceMotion ? 1 : 0 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1.45,
            delay: index * 0.13,
            times: [0, 0.24, 0.64, 1],
            ease: sineEase,
          }}
        >
          RR
        </motion.p>
      ))}
    </motion.section>
  );
}

function CaseFrame({ src, index, first }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.figure
      className="case-frame"
      initial={first || reduceMotion ? false : { opacity: 0 }}
      whileInView={first || reduceMotion ? undefined : { opacity: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 1, ease: sineEase }}
    >
      <img
        src={src}
        alt={`Odesa Prestige — project frame ${index + 1}`}
        width="2339"
        height="1654"
        loading={first ? 'eager' : 'lazy'}
        fetchPriority={first ? 'high' : 'auto'}
        decoding="async"
      />
    </motion.figure>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', loading);
    return () => document.documentElement.classList.remove('is-loading');
  }, [loading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <RRLoader key="rr-loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <main className="case-page" aria-label="Odesa Prestige case study">
        {FRAMES.map((src, index) => (
          <CaseFrame key={src} src={src} index={index} first={index === 0} />
        ))}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
