# Presenter artwork

Presenter follows the Pixel Brewery portfolio series used by Cursor and Remote: a warm studio
background, ivory ceramic, frosted glass and a black wordmark. Its distinct accent is vermilion
(`#D9482B`); petrol remains reserved for Cursor and indigo for Remote.

The mark shows the Model-View-Presenter triad on a diagonal: a view frame, a presenter diamond and a
model dot. The presenter sits between the other two, because in MVP the view and the model never
meet directly. The [product card](project-card.webp) repeats that composition in material, with an
ivory ceramic view frame, a glazed vermilion presenter diamond and a frosted glass model sphere. The
transparent [product icon](presenter-icon.png) and the panoramic [website hero](../../site/public/assets/hero.webp)
derive from the same composition; the website uses the icon as its favicon.

Unlike the ImageGen illustrations of Cursor and Remote, this artwork is authored as vector and
CSS sources in [`source/`](source/) and rendered with headless Chrome at twice the delivery size,
then encoded with `cwebp`. `project-card.json` records the dimensions, alternative text and
provenance.
