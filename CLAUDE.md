# Sean's Personal Website

Personal portfolio site for Seán Finnegan, built with Create React App and deployed on Vercel at https://seanfinnegan.xyz.

## Commands

```bash
npm start        # Dev server (http://localhost:3000)
npm run build    # Production build → /build
npm run deploy   # Legacy: publishes to GitHub Pages, NOT the live site (see Deployment)
npm test         # Run tests
```

## Stack

- **React 18** (CRA) with React Router v7
- Plain CSS in `src/styles/App.css` (Tailwind is installed but barely used)
- **Lucide React** for icons
- **Vercel** for hosting (gh-pages package is a leftover)

## Project Structure

```
src/
  App.jsx                  # Root: Router + Home page (intro, short about, links)
  index.jsx                # Entry point
  pages/
    Writing.jsx            # Blog page: article list + Buttondown subscription form
  styles/
    App.css                # All site styles + CSS variables
    index.css              # Tailwind directives
public/
  index.html               # HTML template (page title: "Seán Finnegan")
  posts/                   # Article text files (.txt), served statically
```

## Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | `Home` (in App.jsx) | Name, one-line intro, short about, links |
| `/writing` | `Writing` | Article list or empty state with subscription form |

## Design System

- Font: Inter (Google Fonts, 400/500/600)
- Minimal, single centred column (max-width 620px), white background, near-black text
- Colours and font live as CSS variables at the top of `App.css` (`--bg`, `--ink`, `--muted`, `--rule`, `--font`)
- `--f-display`, `--f-body`, `--f-mono` are aliases of `--font`, used by `Writing.jsx` inline styles
- Links: inherit text colour, grey underline that darkens on hover
- Keep copy short; no section labels, boxes or decorative borders

## Adding a Blog Post

1. Add the article text file to `public/posts/your-slug.txt`
2. Uncomment or add an entry to the `writings` array in `src/pages/Writing.jsx`:

```js
{
  id: "your-slug",
  title: "Article Title",
  excerpt: "Short description shown in the list.",
  tag: "topic + category",
  readTime: "5 min read",
  file: "/posts/your-slug.txt"
}
```

## Deployment

The live site is on **Vercel** at https://seanfinnegan.xyz, connected to the GitHub repo:

- Pushing to `main` triggers a **production** deploy.
- Pushing any other branch (e.g. `develop`) creates a Vercel **preview** deploy.

So to ship: commit on `develop`, then merge/push to `main`. There is no deploy command to run.

`npm run deploy` (gh-pages) is legacy: it publishes `build/` to the `gh-pages` branch / GitHub Pages, which is not the live site. Don't use it to deploy.

## Notes

- Buttondown newsletter form uses `sean-finnegan` as the list slug.
