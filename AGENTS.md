# Marouan Omara Website: AI Handoff Instructions

## Project status

The selected and locked homepage direction is **The Long Take**.

The active homepage implementation is:

- `index.html`

Two rejected explorations are preserved for reference only:

- `archive/direction-contact-sheet.html`
- `archive/direction-counterframe.html`

Do not merge visual patterns from the archived directions into The Long Take unless the user explicitly requests a specific element. Do not continue polishing archived directions by default.

The obsolete homepage that previously occupied `index.html` has been removed. The Long Take now lives directly at the root as the active homepage. Do not recreate or restore the discarded homepage.

## Source of truth

Read these files before making design, content, or structural decisions:

1. `project-brief.md`
2. `project-brief-decisions.md`
3. `site-content-inventory.md`
4. `design-system.md`
5. `assets/design-system.css`
6. `index.html`

The project brief overrides assumptions derived from the current live website. The live site is a content source, not a design or information-architecture reference.

The design system is now extracted from the selected homepage. Use `design-system.md` for rules and rationale, `assets/design-system.css` for production tokens and shared primitives, and `design-system.html` as the visual specimen. Extend those files when a reusable decision is added. Do not create page-local alternatives for an existing system token.

## Locked design direction

The Long Take treats the homepage as one continuous cinematic passage rather than a stack of portfolio blocks.

Preserve these defining decisions:

- A cinematic identity hero comes first.
- The hero establishes Marouan Omara and his image world. It does not feature The Missing Planet as its primary subject.
- The current project appears immediately after the hero as a major chapter.
- Films are the strongest visual and structural anchor.
- A persistent or recurring image field connects film chapters through changes in crop, scale, and position.
- Research, writing, teaching, and biography emerge as depth connected to the films.
- The experience is immersive but remains understandable to producers, funders, programmers, institutions, critics, and non-specialist visitors.
- English and Arabic receive intentional typographic treatment, including `MAROUAN OMARA / مروان عمارة`.
- The page uses deep petrol charcoal, mineral neutrals, and a restrained desaturated cyan accent.
- The atmosphere should resemble projected light and continuous cinematic space, not a luxury website or generic black showreel.

## Interaction rules

Motion must communicate continuity, hierarchy, or a relationship between works.

Preferred behaviors:

- Match-cut transitions between related image shapes or gestures.
- A sticky image stage that changes as film chapters become active.
- Controlled changes in crop, scale, and image position.
- Hover or focus may reveal an alternate still from the same film.
- Sound remains off by default and requires an explicit user action.
- Every meaningful motion behavior must have a reduced-motion fallback.

Avoid:

- Decorative cursor effects.
- Scroll instructions or animated scroll cues.
- Glitch effects.
- Parallax added only for spectacle.
- Translucent cards over film images.
- Autoplay audio.
- A different animation language in every section.
- Continuous React state updates tied to scrolling or pointer movement.

Use IntersectionObserver, CSS scroll-driven animation, Motion values, or GSAP ScrollTrigger where appropriate. Do not use `window.addEventListener("scroll", ...)` for continuous animation.

## Visual and layout rules

- Keep the design asymmetric on desktop and explicitly collapse it to a clear single-column sequence below 768px.
- Use `min-height: 100dvh` for viewport-height scenes.
- Keep desktop navigation to one line and no more than 80px tall.
- Use sharp image edges and a restrained shape system.
- Do not introduce generic card grids, equal three-column blocks, bento layouts, or standard alternating portfolio rows.
- Do not add decorative film sprockets, fake frame numbers, fake timecode, fake archival labels, or cinema-themed interface props.
- Do not use pure black or pure white.
- Use one accent color consistently across the page.
- Use a fixed, pointer-events-none overlay if subtle grain is needed. Never attach expensive grain filters to scrolling containers.
- Do not use em dashes or en dashes in visible copy. Use a regular hyphen, comma, colon, or sentence break.

## Typography

The current prototype uses system-first placeholders for a Söhne-like grotesk and an Arabic sans fallback.

For production:

- Select and self-host a licensed Latin grotesk with a compact, cinematic editorial character.
- Pair it with a high-quality Arabic family whose visual weight and x-height feel intentional beside the Latin.
- Do not treat Arabic as a small translation or decorative texture.
- Test Latin and Arabic independently for line breaks, navigation width, and reading direction.
- Avoid oversized festival-poster typography that overwhelms the image.

## Content hierarchy

Recommended homepage sequence:

1. Cinematic identity hero.
2. The Missing Planet, clearly marked as a feature documentary in development.
3. Selected films, led by DREAMAWAY, Crop, and One Plus One Makes a Pharaoh's Chocolate Cake.
4. Connected research, writing, teaching, and workshop material.
5. Biography and selected professional context.
6. Press materials, CV, and contact.

Do not invent project dates, development claims, collaborators, awards, quotations, or institutional affiliations. The status and planned date of The Missing Planet require verification before production copy is finalized.

## Assets

Current prototype assets:

- `assets/marouan-cinematic-triptych.png`: primary image used by The Long Take.
- `assets/marouan-film-atlas.png`: generated exploratory image atlas used mainly by archived directions. It may be used as a temporary placeholder, but it should not replace licensed real film stills in production.

Generated imagery is concept material, not evidence of actual film content. Label or replace it appropriately before publication.

Production stills, trailers, portrait photography, CV files, press PDFs, and current-project visuals remain incomplete or require rights verification.

## Implementation expectations

- The current project is a static-file prototype.
- Preserve semantic HTML, keyboard access, visible focus states, and sufficient contrast.
- Test desktop and mobile after every material layout change.
- Check for horizontal overflow at 390px width.
- Check the initial hero at approximately 1440 x 1000 and 390 x 844.
- Keep all hero media dimensions stable to avoid layout shift.
- Optimize large images and provide responsive sources before production deployment.
- Do not add a framework or third-party animation dependency without checking the existing project structure and confirming it provides meaningful value.

## Immediate next priorities

Unless the user requests something else, the next useful steps are:

1. Replace placeholder imagery with approved real film stills and current-project material.
2. Refine The Long Take hero and chapter transitions using those real assets.
3. Finalize verified homepage copy.
4. Connect homepage links to the eventual film, research, about, press, and contact routes.
5. Run accessibility, responsive, performance, and reduced-motion checks.

## Change discipline

Preserve unrelated user changes. Do not delete or rewrite archived concepts, briefs, inventories, or legacy files unless explicitly asked. When a decision conflicts with this handoff file, the user's newest explicit instruction wins. Update this file when a major design, content, or implementation decision is locked.

## Git publishing preference

Push approved website updates directly to `main`. Do not create pull requests unless the user explicitly requests one. Continue to stage only files that belong to the requested change, especially when unrelated local work is present.
