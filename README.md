# Olya Test — Odesa Prestige

KND landing/design preview generated from `knd-landing-preview-template`.

Motion for React is included by default via the open-source `motion` package. Import APIs from `motion/react`; no Motion+ subscription is required.

- Goal: Одностраничная дизайн-копия кейса Odesa Prestige с максимально близкой типографикой, композицией и анимацией Reynolds & Reyner
- Audience: Оля, внутренняя демонстрация Ka&Di Hub
- Mode: client
- Materials: none

## Shared factory commands

```bash
~/.hermes/scripts/knd-preview-factory doctor
~/.hermes/scripts/knd-preview-factory shotgun <slug> --brief "3 variants for ..."
~/.hermes/scripts/knd-preview-factory review <slug>
~/.hermes/scripts/knd-preview-factory deploy <slug>
```

## Local commands

```bash
bun install
bun run build
vercel --yes
```

## Motion baseline

- Reusable primitives live in `src/motion.jsx`.
- Use restrained reveals, staggered groups, and interaction feedback; do not animate every element.
- The primitives use `useReducedMotion`, so visitors who prefer reduced motion do not receive entrance or hover movement.
- Keep Motion optional at the component level: static UI must remain understandable and usable without animation.

## Agent handoff

- Leo: sharpen client/offer framing.
- Bob: improve copy and variant angles.
- Elle: run readiness/review checklist.
- Fixir: keep GitHub/Vercel automation working.
