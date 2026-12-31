C.M.W VOXY WEBSITE  (version 6)
================================

OPEN IT
  Open index.html in a browser. To put it online, upload this whole folder to Cloudflare Pages, Netlify, Vercel or GitHub Pages.

FOLDERS
  index.html, games.html, about.html ...   the pages (kept at the top so the web addresses stay short)
  projects/<games|assets|apps|resources>/  one page per project
  devlog/                                  one page per devlog post
  assets/css/   style.css (look), ordi.css (Ordi), motion.css (animations), extras.css (Sigma Mode, cursor, achievements, game...)
  assets/js/    app.js (all your content and the page logic), ordi.js (Ordi), ordi-projects.js (what Ordi knows),
                motion.js (scroll reveals, tilt, counters, typing, progress bar, intro...),
                extras.js (page transitions, cursor, scramble, particles, 404 game, achievements, share, install button)
  assets/img/brand/    logo.png, logo-512.png, social-preview.png (1200 x 630, shown when a link is shared) and the app icons
                       (icon-192.png, icon-512.png, icon-maskable-512.png and apple-touch-icon.png are the framed app icons;
                       favicon.png and favicon.ico in the main folder are the plain-logo browser tab icon)
  assets/img/covers/   project cover images, 1200 x 900 px (4:3). See the README inside.
  assets/img/shots/<project>/   screenshots for each project page, 1600 x 1000 px. See the README inside.
  tools/build.js    rebuilds the pages (see below)
  sitemap.xml, robots.txt, 404.html         for search engines and missing pages (404.html has a small game)
  manifest.webmanifest, sw.js               make the site installable and available offline (rebuilt by tools/build.js)

EDIT YOUR CONTENT
  Open assets/js/app.js. Everything you normally change is in the "EDIT YOUR CONTENT HERE" block at the top:
  name, tagline (TAG), bio (ABOUT), hero lines (HERO_LINES), quotes (QUOTES), The Code (CODE), "Now building" (NOW),
  journey, links, games, assets, apps, resources, posts, videos, services, support links and the contact form (FORMSPREE).

AFTER ADDING OR RENAMING A PROJECT OR POST  (needs Node.js, once)
  node tools/build.js
  It rewrites the project and devlog pages, sitemap.xml, robots.txt and 404.html. It also tells you which projects Ordi does not know yet.
  Change SITE at the top of tools/build.js when your domain changes, then run it again.

SETTINGS IN app.js
  FORMSPREE   paste your Formspree link so the contact form sends messages by itself (empty = opens the visitor's email app)
  ANALYTICS   paste a Cloudflare Web Analytics token (free, no cookies). Empty = off
  SUPPORT     add Ko-fi / Patreon links. Empty links stay hidden
  VIDEO_IDS   add YouTube videos as ["VIDEO_ID", "Title"]. The Videos page appears once you add one
  DETAILS     per project: play, itchId, badge, notify, support, license, shots

ORDI 4.0  (the robot guide)
  He recognises the logo, every link and button, every project and card, the stats, the timeline, the skill bars, the tags, the forms,
  the menu switches and the headings. Hover anything and he tells you what it is. He speaks first about 2 seconds after the page loads,
  then every 7 to 12 seconds (change TALK at the top of assets/js/ordi.js to make him quieter or chattier).
  A single tap makes him hop and react. A double-click or double-tap opens his chat. He can be dragged anywhere.
  To teach him a new project, add an entry to assets/js/ordi-projects.js.
  Visitors can hide him with "Show Ordi" in the Menu. He stops wandering when "Reduce motion" is on.
  He is rule-based (no AI service) and never reads or repeats what visitors type into the website's forms.

LAYOUTS
  On Games, Assets and Resources, visitors can switch how the project cards are shown (grid, list, big cards, posters) with the buttons next to Sort.
  Their choice is remembered. The cards glide to their new places when it changes.

MOTION
  Scroll reveals, 3D card tilt with glare, magnetic buttons, hero parallax and floating cubes, typed hero lines, counting stats,
  topics ticker, rotating quotes, scroll progress bar, cursor spotlight, back-to-top button, click bursts and a short first-visit intro.
  All of it turns off with "Reduce motion" in the Menu and with the visitor's system setting.

EXTRA FEATURES (version 8)
  Page transitions     a blue curtain with your logo and a progress bar sweeps up when a visitor changes page, then lifts to reveal the next one (about 0.7 s). Off with Reduce motion.
  Custom cursor        a blue dot with a trailing ring that grows over links. Switch it off in the Menu ("Custom cursor"). Off on touch screens.
  Heading scramble     headings decode themselves when they scroll into view.
  Sigma Mode           a third theme in the Menu: near-black with neon-blue outlines and glow.
  Stacking cards       "The Code" cards stack over each other while scrolling (screens wider than 700 px).
  Particle hero        a floating dot network behind the home hero that reacts to the mouse.
  404 mini-game        dodge the falling cubes on the missing-page screen. Best score is saved.
  Achievements         14 badges saved on the visitor's device (Menu > Achievements). Add or edit them in the ACH list in assets/js/extras.js.
  Share bar            Copy link, Share (phones), WhatsApp, X and Email on every project and devlog page, with "Link copied" toasts.
  Installable app      visitors can install the site (Menu > Install app, shown by their browser when available) and open it offline.
                       Needs https. After you change the site, run node tools/build.js so sw.js gets a fresh version and visitors receive the update.
