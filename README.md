# Dominion: the download page

https://shachar2000.github.io/dominion-website/ (GitHub Pages, branch `main`). Plain HTML, CSS and JavaScript: no build step, nothing loaded from other sites.

- `index.html`, `style.css`, `site.js`: the page. After a change of `style.css`, `site.js` or `fighters.js` raise the `?v=` number in `index.html`.
- `fighters.js`: names, texts and numbers of the twelve fighters, as in the game (`Tools/Roster/roster.json`).
- `assets/`: pictures and films, all taken in the game by its film director (`DominionLookShots.Film.cs`, scripts in `Tools/Site`). Font: Barlow Semi Condensed (`assets/fonts/OFL.txt`).
- `version.json`: read by the game to find updates.

The release tool of the game changes the link of `class="android-download"`, the text of `<div class="version">` and `version.json`. Each may appear only once, and the anchor `#download` must stay: the game opens it.

Look at it locally: `python3 -m http.server 8931`, then http://127.0.0.1:8931/
