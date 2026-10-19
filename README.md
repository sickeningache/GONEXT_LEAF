# LEAF_GRACE_WEB

A plain static download page for GONEXT_LEAF. No build step, no server code, no tracking, no external requests (the font is bundled).

## Preview on your PC
`npm start` (or open `index.html` directly), then visit http://127.0.0.1:4880.

## Release steps
1. Build the installer (`npm run dist:setup` in the app project) and put `GONEXT_LEAF_1.0.0-TA_SETUP.exe` somewhere downloadable (see Hosting).
2. `npm run stamp -- path\to\GONEXT_LEAF_1.0.0-TA_SETUP.exe` writes the SHA-256 into `site.config.js`.
3. Edit `site.config.js`: `downloadUrl`, `size` (the installed size, i.e. the size of `dist\win-unpacked`), `version`, optional `contact` and `screenshots`.
4. Upload the site folder again.

Until `downloadUrl` is a full https address the button says COMING_SOON.

## Hosting (pick one, all free for a site like this)
- **GitHub Pages + GitHub Releases (recommended).** Put this folder in a repository and turn on Pages. Attach the installer to a Release and use that file's address as `downloadUrl`. The installer is too big to live in the Pages site itself, and Releases take large files.
- **Cloudflare Pages / Netlify.** Drag the folder in. Host the installer as a Release asset or in their storage and link it.
- Your own web server: upload the folder as is.



## Files
`index.html`, `css/site.css`, `js/site.js` (reads `site.config.js`), `fonts/` (Unbounded, OFL), `assets/`, `scripts/stamp.js`, `scripts/serve.js`, `tests/`.

## Animations
Same language as the app: an opening sequence (rings, corner brackets, rules, letters rising, 40-cell progress bar, count-up, drifting stripes) that fades into the page, letters rising in the headline, headings revealing on scroll, button light sweep, a drifting ruler above the footer. Click or press a key to skip the opening. With "reduce motion" switched on in Windows, the opening and all animation are off. If the script fails, a CSS timer still reveals the page after 6 seconds. The code is `js/fx.js` and the last section of `css/site.css`.
