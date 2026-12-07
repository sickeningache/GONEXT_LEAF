# Maintaining the website

A plain static download page for GONEXT_LEAF. No build step, no server code, no tracking, no external requests (the font is bundled).

## Preview on your PC
`npm start` (or open `index.html` directly), then visit http://127.0.0.1:4880.

## Release steps
1. Build the installer (`npm run dist:setup` in the app project) and put `GONEXT_LEAF_1.0.0_SETUP.exe` somewhere downloadable (see Hosting).
2. Edit `site.config.js`: `discordUrl` (your Discord invite; empty hides the Join buttons and the FEEDBACK_AND_ISSUES section), `downloadUrl`, `size` (the installed size, i.e. the size of `dist\win-unpacked`), `version`, optional `contact` and `screenshots`.
3. Upload the site folder again.

Until `downloadUrl` is a full https address the button says COMING_SOON.

## Hosting (pick one, all free for a site like this)
- **GitHub Pages + GitHub Releases (recommended).** Put this folder in a repository and turn on Pages. Attach the installer to a Release and use that file's address as `downloadUrl`. The installer is too big to live in the Pages site itself, and Releases take large files.
- **Cloudflare Pages / Netlify.** Drag the folder in. Host the installer as a Release asset or in their storage and link it.
- Your own web server: upload the folder as is.



## Files
`index.html`, `css/site.css`, `js/site.js` (reads `site.config.js`), `fonts/` (Unbounded, OFL), `assets/`, `scripts/serve.js`, `tests/`.

## Animations
Same language as the app: an opening sequence (rings, corner brackets, rules, letters rising, 40-cell progress bar, count-up, drifting stripes) that fades into the page, letters rising in the headline, headings revealing on scroll, button light sweep, a drifting ruler above the footer. Click or press a key to skip the opening. With "reduce motion" switched on in Windows, the opening and all animation are off. If the script fails, a CSS timer still reveals the page after 6 seconds. The code is `js/fx.js` and the last section of `css/site.css`.

## Discord announcement

Publishing a release posts an announcement embed to a Discord channel (`.github/workflows/announce.yml`, `scripts/announce.js`).
Setup: in Discord, channel settings > Integrations > Webhooks > New webhook > Copy webhook URL. In the repository, Settings > Secrets and variables > Actions > New repository secret, name `DISCORD_WEBHOOK_URL`, value the URL. Optional variable `DISCORD_PING` (for example `@everyone` or `<@&ROLE_ID>`) pings people.
Put a `### What's new` list in the release notes and it is shown in the message. Actions tab > Announce on Discord > Run workflow sends the latest release again, handy as a test.

## Info channel

`npm run info` posts the pinned info messages (banner from `assets/banner.png`, what it is, how to install, links, feedback) into a read-only Discord channel. `npm run info -- --dry` shows them without sending. It needs `DISCORD_INFO_WEBHOOK_URL`, a webhook made in that channel; set it in your terminal only and never commit it.

## Patch notes
`patches.config.js` is the list behind the LATEST_PATCH card on the front page and the `patches.html` page (newest patch open, older ones collapsible). For each release add one entry at the top (version, date, title, notes). The app's update card links to `patches.html#v<version>`.
