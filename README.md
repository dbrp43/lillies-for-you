# Lilies for you 🌺

A digital bouquet. Type someone’s name, watch it swirl into view, then see it burst into 3D stargazer lilies drawn with WebGL points and fine lines.

## Features
- Name entry page
- Soft, warm name reveal with slowly floating lights
- Three open lilies, two buds, stems and silvery streaks, gently swaying
- Seven looping instrumental songs
- Works on phones and desktops, with no build step or libraries

## Run it
Open `index.html` in a browser with WebGL. The fonts load from Google Fonts, with fallbacks when offline.

## Music
Seven nostalgic tunes play in order and then repeat, about 28 minutes in all. Use **Next song** to skip.

Auld Lang Syne, Greensleeves, Amazing Grace, Scarborough Fair, My Bonnie, Long, Long Ago and Clementine. The melodies are traditional, public-domain tunes; these instrumental versions were synthesized for this project.

## Put it online with GitHub Pages
1. Create a repository and add these files.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
3. Visit `https://<your-username>.github.io/<repo-name>/`.

## Project structure
| File | Purpose |
| --- | --- |
| `index.html` | Page layout |
| `style.css` | Styling |
| `songs/` | Seven MP3 tracks |
| `script.js` | Flower geometry, shaders, animation and sound |

## Customise (in `script.js`)
- **Name screen length:** the `5.8` and `8` values in `loop()`, and `cozy 7s` in `style.css`
- **Flower position and size:** the `lily(...)` and `bud(...)` calls
- **Petal colours:** the `mix(...)` colour lines in `petal()`

## Credits
The look was inspired by a flower-coding reel by [@garv_mov](https://www.instagram.com/garv_mov/) on Instagram.

## Connect with me
- Instagram: [@\_nvm.axax\_](https://www.instagram.com/_nvm.axax_/)
- Discord: `_nvm.axax_`
