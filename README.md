# ASU License Plate Preview

A standalone static preview for Arizona, Maryland, Texas, and Pennsylvania. Choose a state and enter up to six letters or digits. Maryland places the first two characters in a stack on the left. Pennsylvania places the last two in a stack on the right.

## Preview locally

Open `index.html` in a browser or run `python3 -m http.server 8080` from this directory and visit `http://localhost:8080/`. The app uses relative paths and has no build step or external dependencies.

The interface and fixed plate lettering use Arial. The plate numbers use Oswald for Arizona, Barlow Condensed for Maryland, Teko for Texas, and Saira Extra Condensed for Pennsylvania. The font files and their licenses are bundled in `assets/fonts/`.

## Publish and embed

Put the contents of this folder at the root of a separate GitHub repository. In **Settings → Pages**, select **Deploy from a branch** and choose the branch that contains these files and the **/(root)** folder. See the [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Use the URL shown in your repository's Pages settings as the iframe's source.

```html
<iframe
  src="https://YOUR-ACCOUNT.github.io/YOUR-REPOSITORY/"
  title="ASU License Plate Preview"
  width="100%"
  height="620"
  style="display:block; border:0;"
  loading="lazy"
></iframe>
```

## Replace the plate artwork

Replace the four PNGs in `assets/` with blank plate backgrounds cropped to their outside edges. The starter artwork comes from the reference screenshot and uses an approximately 2.08:1 aspect ratio. For sharper replacements, use at least 1200 by 576 pixels at the same ratio.

Each state in `app.js` has `captions` for the fixed Arial lettering and `segments` for the plate number. If a replacement image already includes the state name and slogan, clear that state's `captions` to avoid drawing them twice. Position and width values use the preview's 600 by 288 coordinate space, and `y` is the text baseline. To use a different file name or image format, update that entry's `background` path as well as the default image `src` in `index.html` if it changes for Arizona.
