# AmazeCloset

Website for AmazeCloset, premium costume hire in Chennai. Plain HTML, CSS and JavaScript, with no build step.

## Run it locally

```
npx serve .
```

Use `npx serve` rather than `python -m http.server`: the hero film needs a server that supports seeking in video.

## Where things are

| File | What it holds |
|---|---|
| `index.html` | Page text and structure |
| `site.css` | Colours, type and layout. Section colours are the variables at the top |
| `site.js` | Wardrobe pieces, slider slides, hero film, hire list, enquiry form |
| `media/` | Hero film: `film.mp4` (wide) and `film-tall.mp4` (phones) |
| `img/p-*.webp` | Wardrobe photos, 720 x 1200 |
| `img/s-*.webp` | Slider photos |

## Common changes

**Add a costume:** save its photo as `img/p-your-name.webp`, then add one line to `PIECES` in `site.js`:

```js
['your-name', 'Name on the card', 'Women', 'wedding sangeet', 'One line describing it.'],
```

Use `Women`, `Men` or `Pairs`. Occasions are `wedding sangeet haldi engagement reception cocktail screen stage`.

**Change the phone number or email:** edit `WA` and `MAIL` at the top of `site.js`, and search for `96007` and `service@` in `index.html`.

**Replace the hero film:** swap `media/film.mp4` (wide) and `media/film-tall.mp4` (phones). It plays and loops by itself.

**Replacing a photo or film under the same name:** raise its `?v=2` to `?v=3` in `site.js` or `index.html`, so returning visitors get the new file.

## Deploy

Vercel deploys every push to `main` to https://amazecloset.vercel.app.

When the real domain is connected, replace `amazecloset.vercel.app` in the `og:` tags in `index.html`.
