# Christmas Wonderland — Powered By Prashant

A responsive React + Vite Christmas experience with an animated entry screen, a real bundled Christmas music track, a photo gallery/lightbox, snowfall, and six personalized interactive gifts.

## Requirements
- Node.js 18 or newer
- npm

## Install and run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Customize
- **Gallery photos:** edit `src/components/Gallery.jsx`. The three bundled photos are imported from `src/assets/images`; additional photos can be placed in `public/` and referenced by URL.
- **Gift names and wishes:** edit the `gifts` array in `src/components/GiftSection.jsx`.
- **Music:** `src/data/playlist.js` maps the bundled `src/assets/music/Jinggle_bell.mp3` file to the player as “Jingle Bells”. Replace the file and update that import to use a different track. The player uses the browser's native Audio API, with playback started by the visitor's click on the opening screen.
- **Branding:** edit the opening screen and footer text to change the title/credit.

## Browser notes
Browsers require a user gesture before starting audio; the opening button provides that gesture. Playback, pause, volume, mute, track duration, and progress are handled by the native audio element. The site respects reduced-motion preferences for CSS animations.
