# The Long Take Design System

Version 1.0, July 2026

## Purpose

The Long Take is the visual and interaction system for the Marouan Omara website. It supports films first, then research, teaching, press, biography, and professional contact as connected depth.

The system must preserve the feeling of an authored cinematic passage without forcing every page into the homepage's sticky split layout.

Guiding principle:

> Cinematic without being theatrical; intellectual without being opaque; interactive without becoming a gimmick.

## Design read

- Page family: cinematic filmmaker portfolio and editorial archive
- Primary audience: producers, commissioners, and funders
- Secondary audiences: programmers, distributors, institutions, critics, journalists, students, and collaborators
- Visual language: projected light, continuous image space, controlled darkness, editorial clarity
- Technical foundation: semantic HTML, native CSS tokens, isolated interaction scripts
- `DESIGN_VARIANCE: 9`
- `MOTION_INTENSITY: 7`
- `VISUAL_DENSITY: 4`

## System character

The website should feel like entering a film practice, not browsing a portfolio template.

The system is defined by six behaviors:

1. Images establish identity before explanatory text.
2. Films control the strongest scale, motion, and spatial transitions.
3. Text appears beside or after images, not inside decorative containers.
4. A single visual relationship carries each page.
5. Research and teaching remain connected to specific works and questions.
6. Motion reveals continuity, hierarchy, or state.

## Foundations

### Color

| Token | Value | Role |
| --- | --- | --- |
| `--mo-color-cinema` | `#101718` | Primary page background |
| `--mo-color-deep` | `#081011` | Media wells and deepest surfaces |
| `--mo-color-current` | `#16201f` | Current-project emphasis |
| `--mo-color-reading` | `#d8ddd8` | One controlled editorial reading field |
| `--mo-color-reading-ink` | `#111918` | Text on the reading field |
| `--mo-color-ink` | `#eef0e9` | Primary text on dark surfaces |
| `--mo-color-soft` | `#9ba8a4` | Metadata and supporting text |
| `--mo-color-body-dark` | `#c5ceca` | Long-form text on dark surfaces |
| `--mo-color-reading-muted` | `#40504c` | Supporting text on the reading field |
| `--mo-color-signal` | `#68aeb3` | The only accent color |

Rules:

- Never use pure black or pure white.
- Use cyan as a navigational signal, not as decoration.
- Do not add secondary accent colors for different disciplines.
- Page surfaces remain in the petrol-charcoal family.
- A page may enter the mineral reading field once when the content changes from cinematic viewing to sustained reading.
- Do not alternate dark and light sections repeatedly.
- Images keep their authored color. Normalize only enough to prevent violent changes in exposure or saturation between adjacent scenes.

### Typography

Production recommendation:

- Latin display and body: Söhne, ABC Diatype, or a similarly compact grotesk
- Arabic: a licensed contemporary Arabic sans selected for comparable weight and visual density
- Current fallback: Helvetica Neue for Latin, Tahoma for Arabic

Typography roles:

| Role | Token | Size | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Identity hero | `--mo-type-hero` | `clamp(56px, 9.2vw, 150px)` | `0.82` | `-0.065em` |
| Film or section title | `--mo-type-display` | `clamp(48px, 6vw, 96px)` | `0.91` | `-0.055em` |
| Reading-field title | `--mo-type-reading-display` | `clamp(44px, 7vw, 108px)` | `0.92` | `-0.05em` |
| Introductory body | `--mo-type-intro` | `15px-19px` | `1.55` | normal |
| Film body | `--mo-type-body` | `16px-20px` | `1.55` | normal |
| Lead paragraph | `--mo-type-body-large` | `20px-38px` | `1.22` | `-0.025em` |
| Interface | `--mo-type-ui` | `14px` | normal | normal |
| Metadata | `--mo-type-meta` | `12px` | normal | `0.04em` |

Rules:

- Display type is sans-serif and medium weight.
- Identity headlines use a maximum of two lines on desktop.
- Film titles may wrap naturally but should not be force-broken for visual effect.
- Body text should usually stay between 32ch and 42ch.
- Use uppercase only for identity, a rare status label, or a film title whose official styling requires it.
- Use no more than one small uppercase eyebrow per three sections.
- Arabic must be composed as language, not treated as texture.
- Test Arabic line breaks and navigation independently from English.

### Spacing

The base spacing scale is available as `--mo-space-1` through `--mo-space-40` in `assets/design-system.css`.

Primary layout tokens:

| Token | Value | Role |
| --- | --- | --- |
| `--mo-page-pad` | `clamp(20px, 3vw, 48px)` | Page edge and section inline padding |
| `--mo-section-block` | `clamp(90px, 12vw, 180px)` | Major editorial section spacing |
| `--mo-content-max` | `1800px` | Maximum cinematic canvas |
| `--mo-reading-max` | `38ch` | Default reading measure |
| `--mo-nav-height` | `72px` | Desktop navigation |
| `--mo-nav-height-mobile` | `64px` | Mobile navigation |

Spacing rules:

- Use large gaps to separate narrative states, not to decorate short sections.
- A cinematic scene may occupy `100dvh`.
- Reading pages should use natural document height and must not force every section to fill the viewport.
- Keep edge padding consistent across navigation, titles, captions, and footer content.
- Do not place content in floating cards merely to create internal padding.

### Grid

The homepage uses a 58/42 cinematic split:

- 58 percent persistent image field
- 42 percent narrative chapter column

This split is a homepage pattern, not a universal template.

Page-family grid guidance:

- Film detail: 7/5 lead-media split, followed by full-width stills and narrow reading text
- Film index: one dominant image lane with a narrower title and metadata lane
- Research and writing: 4/8 index-to-reading split
- Teaching: wide documentary image followed by grouped program details
- About: portrait field with a wider biography and selected-context field
- Press: strong lead still, then practical download and contact access

Below 800px, all asymmetric layouts collapse to one column. Preserve content order: image, title, context, action.

### Shape and material

- Corner radius: `0`
- Dividers: one-pixel translucent rules
- Shadows: none by default
- Cards: not part of the core language
- Images: sharp-edged, uncropped only when the original framing is important
- Grain: optional fixed overlay only, never attached to scrolling containers
- Scrims: use directional black-green gradients to protect text over images

## Component grammar

### Persistent navigation

Structure:

- Bilingual name on the left
- Primary navigation centered on desktop
- Contact on the right
- Mobile retains the name and Contact, with deeper navigation moved to an intentional menu when implemented

Behavior:

- Height is 72px desktop and 64px mobile.
- Navigation remains one line.
- `mix-blend-mode: difference` is permitted only when tested against every hero frame.
- Contact uses one underline in the accent color.
- Focus states use a two-pixel accent outline with four-pixel offset.

### Identity hero

Content limit:

1. Bilingual brand in navigation
2. Name headline
3. One positioning sentence of no more than 20 words

The hero must use a real still, moving-image sequence, or approved composite. The current project never becomes the identity hero.

### Film chapter

A film chapter contains:

- Year and runtime, or a verified development status
- Film title
- One clear premise, ideally under 30 words
- One action
- One linked image state in the persistent media field

Current-project chapters may use `--mo-surface-feature`. Regular film chapters remain on `--mo-surface-page`.

### Text action

The core action is a text link with a cyan underline and increased spacing before its arrow.

States:

- Rest: 18px gap before the arrow
- Hover and focus: 28px gap
- Active: opacity reduces to 72 percent
- Disabled: do not render an action if no destination exists

Do not introduce filled CTA buttons into cinematic or editorial sections without a functional reason.

### Metadata

Metadata uses 12px type and muted color. It belongs close to the object it describes.

Good metadata:

- Year and runtime
- Film format
- Development status
- Publication date
- Institution and course period

Avoid fake catalogue numbers, frame numbers, timecode, city clocks, and decorative status indicators.

### Reading field

The mineral reading field marks a real shift from immersive viewing to connected intellectual depth.

Use it for:

- Research context
- Teaching context
- A concise biography
- Longer project statements

Do not use it as a generic light callout. Each page may use this transition once.

### Media field

Media is structural, never wallpaper.

Each image must have one declared job:

- Establish atmosphere
- Introduce a film
- Connect two scenes through a match cut
- Provide documentary evidence
- Support sustained reading

Use `object-fit: cover` only when the crop has been approved at desktop and mobile sizes. Provide explicit focal-point settings for portraits and important gestures.

## Motion system

| Motion | Duration | Easing | Purpose |
| --- | --- | --- | --- |
| Press feedback | `180ms` | ease | Confirm interaction |
| Link response | `300ms` | `--mo-ease-out` | Confirm focus or hover |
| Content reveal | `700ms` | `--mo-ease-out` | Establish hierarchy |
| Scene transition | `1100ms` | `--mo-ease-out` | Connect chapters |
| Ambient hero drift | `14000ms` | `--mo-ease-scene` | Create a held cinematic opening |

Motion rules:

- Animate transform and opacity only, except for background-position changes inside a fixed-size media stage.
- Each scene transition must describe a real relationship between images.
- Use IntersectionObserver for discrete chapter activation.
- Use Motion values or ScrollTrigger for continuous animation if the project later adopts those libraries.
- Never place continuous scroll values in React state.
- Sound is off by default.
- Reduced-motion mode disables ambient movement, scene tweening, smooth scrolling, and animated link spacing.

## Content principles

- Explain the film before explaining the theory around it.
- Use plain public language first, then offer deeper material.
- Keep one copy register: direct, observant, and intellectually clear.
- Do not write vague claims about multidisciplinary practice.
- Show a specific related research text, lecture, workshop, or curatorial context.
- Do not invent dates, awards, collaborators, quotations, or project status.
- Avoid performative micro-copy and cinema metaphors in interface labels.

## Accessibility

- Body text must meet WCAG AA contrast, with AAA as the target.
- Every interactive element needs a visible keyboard focus state.
- Every image needs useful alt text unless it is deliberately decorative.
- Film still descriptions should identify visible content, not interpret meaning.
- Provide transcripts or captions for every video with speech.
- Do not autoplay audio.
- Keep touch targets at least 44px high when the interface becomes denser.
- Preserve reading order when desktop grids collapse.
- Arabic content uses `lang="ar"` and `dir="rtl"` at the nearest correct container.

## Page family rules

### Film detail

Lead with a specific film image, title, premise, year, runtime, and viewing path. Follow with synopsis, stills or trailer, credits, festivals, press, and related material. Credits and festivals should be grouped, not rendered as long repetitive rule-separated tables.

### Current project

Use the current-project surface once. Include verified status, statement, visual material, collaborators, and a professional contact path. Do not imitate a startup launch page or funding pitch deck.

### Research and writing

Prioritize titles, short abstracts, publication context, and access to the text. The page may be lighter in motion but must retain strong film connections and the same typography, spacing, and image treatment.

### Teaching and workshops

Group material by course, workshop, or institution. Lead with the teaching proposition and documentary material, then provide invitation contact. Do not turn the page into a CV table.

### About and press

Biography, portrait, selected CV, press kit, downloadable images, and contact should feel practical and calm. The page can reduce motion intensity to 3 or 4 while keeping the same palette and type system.

## Prohibited patterns

- Generic dark fullscreen showreel
- Centered play button over the hero
- Portfolio card grid
- Equal-weight blocks for films, teaching, research, press, and biography
- Glass panels over film stills
- Film-strip decoration, sprocket holes, fake grain frames, or timecode
- Custom cursors
- Glitch transitions
- Scroll instructions
- Multiple marquees
- Rounded cards or pill-heavy navigation
- Section numbers used as decoration
- Unverified content
- Em dashes or en dashes in visible copy

## Implementation files

- `assets/design-system.css`: production tokens and shared primitives
- `design-system.html`: visual reference and component specimen
- `design-system.md`: system rationale and usage rules
- `index.html`: active homepage using the shared token layer
- `AGENTS.md`: project-wide AI handoff

## Acceptance checklist

- The page clearly belongs to the same image world as The Long Take.
- Films retain the strongest visual scale.
- Only one accent color is present.
- Corner radius remains zero.
- Navigation fits on one desktop line.
- Multi-column layouts have an explicit mobile order.
- No horizontal overflow at 390px.
- Arabic is tested as content, not decoration.
- Motion communicates hierarchy, continuity, feedback, or state.
- Reduced-motion behavior is present.
- Content claims are verified.
- Images have an explicit narrative or informational role.
- No generic portfolio cards or decorative cinema interface motifs appear.
