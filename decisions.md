# Motion integration decisions

## Accepted constraints

- Use the open-source `motion` package and import React APIs from `motion/react`.
- Do not require Motion+ or any paid Motion asset.
- Preserve the existing Vite + React template, all `__KND_PREVIEW_*__` placeholders, sections, CTAs, and role handoff content.
- Motion is a baseline capability for new KND previews, not a requirement to animate every element.
- Default animation style is restrained: reveal, stagger, hover/tap feedback.
- Respect `prefers-reduced-motion` through Motion's `useReducedMotion` hook.
- The template must still pass `bun run build` and a newly generated Preview Factory project must also build.

## Factory CLI guard

- `new --help` must print usage and exit without creating a local project, GitHub repository, deployment, or GBrain record.

## Verification checklist

- `motion` exists in `dependencies` and `bun.lock`.
- Production code imports from `motion/react`.
- All five `__KND_PREVIEW_*__` placeholders remain present.
- Hero, concept cards, review section, primary CTA, and secondary CTA remain present.
- Reduced-motion handling remains present.
- Template and generated-project production builds pass.
