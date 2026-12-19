# Steamboat

Product site and documentation for [Steamboat](https://github.com/johnmanko/steamboat), an Android messaging app.

```sh
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`.

The site is published at [getsteamboat.app](https://getsteamboat.app). A push to `master` builds and deploys it with GitHub Pages.

Themes in the header are the palettes shipped with the app. Steamboat is the default. The choice is stored in the browser.

Donation methods live in `src/data/donations.json`. Add an object to `methods` to offer another way to contribute.

Documentation markdown is in `src/content/docs`. Screenshots for those pages are in `public/docs`.
