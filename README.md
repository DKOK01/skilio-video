# Skilio — Product Launch Video (Remotion)

https://github.com/user-attachments/assets/2ee08c82-7311-41b6-a7e1-d2b42a9e9949

Programmatic 32-second `1080p` (`1920×1080`, `30 fps`) product launch video for **[Skilio](https://skilio.works)** (`ft_transcendence` capstone at 1337 / 42 Network), built with **React**, **TypeScript**, and **Remotion**.

- **Download / Watch Render (`v1.0.0`):** [skilio-showcase.mp4 (GitHub Release)](https://github.com/DKOK01/skilio-video/releases/tag/v1.0.0)

## Highlights
- **Brand & Typography:** `#0A0E01` dark canvas, `#B8EF0D` lime accents, and `Geist` via `@remotion/google-fonts`.
- **Custom Motion Components:**
  - `WordReveal` — masked per-word kinetic typography with cubic-bezier easing and blur exits.
  - `Camera` — keyframed virtual camera for full-bleed UI pans and focal zooms without edge clipping.
  - `Lockup` — animated Skilio SVG logo and wordmark reveal.
- **8-Scene Timeline (960 frames / 32s):** Hook → Logo Reveal (beat-synced) → Landing 3D Rise → Discovery → Profile & Reviews → Dual-Role Switcher → Real-Time Chat → Outro (`skilio.works`).

## Project Structure
```text
public/
  skilio-logo.svg        # Brand logo
  screenshots/           # High-DPI dark-mode captures from skilio.works
  music.mp3              # Add your own background track (gitignored)
src/
  theme.ts               # Colors, typography, timeline constants
  Root.tsx               # Remotion composition registration
  SkilioShowcase.tsx     # 8-scene timeline + audio track
  components/            # Camera, Lockup, SkilioLogo, WordReveal
  scenes/                # Individual scene components
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add a background track:**
   Place an instrumental `.mp3` at `public/music.mp3` (adjust `MUSIC_TRIM_FRAMES` in `src/theme.ts` if you want to sync a specific beat drop to frame `96`).

3. **Preview in Remotion Studio:**
   ```bash
   npm run dev
   ```

4. **Typecheck:**
   ```bash
   npm run typecheck
   ```

5. **Render final 1080p MP4:**
   ```bash
   npm run build
   ```
   Outputs `skilio-showcase.mp4` (`H.264`, `yuv420p`, `1920×1080`, `30 fps`).

## Related
- **Live App:** [skilio.works](https://skilio.works)
- **Main Repository:** [github.com/Skilio-org/Skilio](https://github.com/Skilio-org/Skilio)
