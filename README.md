
# UAV Showcase — Static Site

This is a **downloadable** single‑page website (plain HTML/CSS/JS) to showcase your UAV.

## How to use
1. Put your background video at `assets/flight.mp4` (or change the `<source>` in `index.html`).
2. Replace the placeholder images in `assets/` with your photos (keep the same file names or update the `src` attributes).
3. Open `index.html` in a browser to preview.
4. Host it anywhere (GitHub Pages, Netlify, Cloudflare Pages, S3, etc.).

### Edit text/specs
Open `index.html` and edit the visible text. No build tools required.

## Using with Google Sites
Google Sites doesn’t let you import a full HTML site or download a “Google Site” as a file. Two good options:

**Option A — Embed your site**
1. Publish this folder to a public URL (e.g., GitHub Pages).
2. In Google Sites: Insert → Embed → **By URL** → paste your site URL.
3. Resize the embed to full width for a native feel.

**Option B — Recreate sections inside Sites**
1. Create a new Google Site and add sections matching these: Hero, Features, Specs, Gallery, Build Log, Contact.
2. Use your video as the page background (Section background → Image → Upload), or insert a YouTube/Drive video at the top.
3. Copy/paste the text from `index.html`. Upload your images to the Gallery section.

## Notes
- Background video is muted, looping, and tries to autoplay (browser policies apply). There’s a Pause/Play button as fallback.
- No external libraries; everything is self‑contained.
