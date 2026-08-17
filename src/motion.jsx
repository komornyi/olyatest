import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const easeOut = [0.22, 1, 0.36, 1];

function transition(delay = 0) {
  return { duration: 0.6, delay, ease: easeOut };
}

export function RevealSection({ children, delay = 0, ...props }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={transition(delay)}
      {...props}
    >
      {children}
    </motion.section>
  );
}

export function StaggerSection({ children, ...props }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
      }}
      {...props}
    >
      {children}
    </motion.section>
  );
}

export function StaggerArticle({ children, ...props }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      variants={reduceMotion ? undefined : {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: transition() },
      }}
      {...props}
    >
      {children}
    </motion.article>
  );
}

export function MotionLink({ children, ...props }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18, ease: easeOut }}
      {...props}
    >
      {children}
    </motion.a>
  );
}
