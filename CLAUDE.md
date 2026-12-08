@AGENTS.md

# Shubham Datarkar portfolio

## Design system

For any UI, icon, illustration or styling work, follow the **Shubham Datarkar Design System**:
https://claude.ai/artifact/P2TYLgckpeUViWZaDbdVn2

Read its README first. It is the source of truth for colours (Light, Dark, Diya Lamp), type,
spacing, borders, components, icons, logo and mascots. In this codebase the same rules live in
`src/app/globals.css` (`.pn-*` classes) and `src/components/sticker-icons.tsx`.

### Rules that matter most
- **Paper Neubrutalism:** ink outlines (`--outline-w` 1.5px, `--ink`) on white paper over the dotted
  canvas. No blurred shadows; the only depth is `.pn-stack`, at most once per view.
- **Colour comes only from sticker icons and small status accents.** No coloured backgrounds on large
  surfaces. Brand orange is never small text.
- **Hover = zoom only** (scale 1.012), press 0.97. No lift, tilt or shadow change.
- **Icons:** always `<StickerIcon name="…" />` from `src/components/sticker-icons.tsx`. Never inline new
  SVG icons elsewhere or use an icon library. New icons go into that file: 24px grid, flat palette fills,
  **0.7px** ink outline, 2–3 colours, `LINE` for free-standing lines. Brand logos keep their real glyph
  on a sticker tile.
- **Logo:** `SdMark` (orange "Sd", paper tile, ink border, yellow baseline; no "'95"). `src/app/icon.svg`
  is the same drawing: keep them in sync. Never apply icon stroke changes to it. Don't edit the PNGs in
  `public/logos/`.
- **Mascots:** the four drawn characters in `public/mascots/` (axolotl, sprout, star, panda) via
  `CornerMascot` in `src/components/stickers.tsx`. One per screen, never recoloured or redrawn.

### When you change the design
If you add or change a token, component, icon, logo or mascot, say so at the end of your reply so the
design system can be updated to match.

## Working rules
- Run `npx tsc --noEmit` after changes. Lint is slow here: run it only on files you touched.
- Show a screenshot of any visual change before moving on.
- Commit to git before starting a new task, so parallel sessions don't overwrite each other's work.
