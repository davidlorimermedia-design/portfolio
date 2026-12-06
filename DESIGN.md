# DESIGN.md — David Lorimer portfolio

Direction: warm editorial paper, near-black ink, three deliberate colour pops.
Calm and confident; the work and the story carry the page. Built without
reference-site comparison (UXKIN not connected) — derived from the owner's
content and the approved "Direction A" mockup.

## Colour

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | #F3F0E9 | #121211 | Page background |
| `--paper-2` | #EAE6DC | #1B1A18 | Raised surfaces, strips, cards |
| `--ink` | #171614 | #EEEBE4 | Body text, headings, primary buttons |
| `--ink-2` | #57534B | #A9A49A | Secondary text (≥ 4.5:1 on paper) |
| `--line` | #D6D0C3 | #2E2C28 | Hairlines and borders |
| `--orange` | #E8501E | #FF6A3D | Pop 1 · Weir/field work, focus ring, highlights |
| `--cobalt` | #2B44E0 | #6F84FF | Pop 2 · design systems, links on hover |
| `--butter` | #F2C64B | #F2C64B | Pop 3 · story chapters, testimonials |
| `--on-pop` | #171614 | #171614 | Text on butter/orange fills |

Rules: the page is ~90% paper and ink. A colour appears as a solid block
(an arch, a panel, a chapter marker), never as a gradient, glow or text
gradient. Each case study owns one pop colour. Success #3F8F4E is used for
the availability dot only.

## Typography

- Display: **Inter Display** 500 (headings), tight tracking (-0.03em at ≥ 48px).
- Body: **Inter** 400/500, 17px, line-height 1.6, max 68ch.
- Story accent: **Gelasio** italic 400 — only for narrative lines and quotes.
- Labels: Inter 500, 12px, uppercase, +0.08em.

Scale (fluid with clamp): 12 · 14 · 17 · 22 · 30 · 44 · 64 · 104.

## Spacing & layout

8px base: 4, 8, 16, 24, 32, 48, 64, 96, 128, 160.
Sections: 128px desktop / 96px tablet / 72px phone.
Container: 1360px max, gutters 56 / 32 / 20px. 12-column grid on desktop,
6 on tablet, 4 on phone.

## Shape & depth

Radius: 4px (images, inputs), 999px (pills, buttons), arch = 999px 999px 0 0.
No shadows except the device frame in the deliverables viewer.

## Components

- **Button primary**: ink fill, paper text, pill. Hover: orange fill, ink text.
- **Button secondary**: 1px ink outline. Hover: ink fill.
- **Quiet link**: underline 1px, offset 4px; hover thickens to 2px.
- **Focus**: 3px orange outline, 3px offset, on every interactive element.
- **Pill tag**: 1px line border, 13px.
- **Card**: no border/shadow — image + caption; hover lifts image 4px.
- **Nav**: sticky, paper background with hairline on scroll.

## Imagery

Real work photos and screens only; no AI-generated renders. The hero uses
the cut-out studio headshot inside an orange arch. Photos keep their own
colour; never tinted.

## Motion

Loader ≤ 2s and skippable; everything else ≤ 600ms ease-out.
`prefers-reduced-motion`: no loader, no parallax, instant reveals.
