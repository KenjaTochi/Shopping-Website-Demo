# Shopping Website Demo

A video game controller storefront demo built with Node.js, Express, and vanilla JavaScript. Product data comes from a static JSON file and the shopping cart is stored in the browser with `localStorage`, so the frontend runs as a static site on GitHub Pages.

**Live demo:** https://kenjatochi.github.io/Shopping-Website-Demo/

## Features

- Browse a catalog of game controllers with images, descriptions, and prices
- Filter products by tag
- Search across product names, descriptions, and tags
- View detailed product pages
- Add items to a cart, change quantities, remove items, and see line and order totals
- Cart persists across page reloads using `localStorage`
- No build step required for the frontend

## Tech Stack

- **Frontend:** HTML, CSS, and vanilla JavaScript
- **Local server (optional):** Node.js and Express
- **Deployment:** GitHub Actions and GitHub Pages

## Run Locally

Requires Node.js 18+ for the included Express server.

```bash
npm install
npm start
```

Then open http://localhost:3050 in your browser.

Because the frontend is fully static, you can also serve the `public/` folder with any static file server.

## Deploy to GitHub Pages

The `public/` directory is deployed automatically by `.github/workflows/deploy.yml` whenever changes are pushed to `main`.

One-time setup:

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main`, or run the **Deploy to GitHub Pages** workflow manually from the **Actions** tab.

The site will be available at https://kenjatochi.github.io/Shopping-Website-Demo/.

## Project Structure

- `app.js` – Express server entry point (`npm start`)
- `routes/` – Express routes for the local development server
- `application/` – Product and cart models/controllers for the local Express API
- `public/` – Static site deployed to GitHub Pages
  - `index.html` – Main page
  - `css/page.css` – Page styles
  - `js/application.js` – Product catalog, filtering, search, and page rendering
  - `js/cart.js` – Cart rendering and `localStorage` persistence
  - `data/products.json` – Product catalog data
  - `img/` – Product and logo images
- `.github/workflows/deploy.yml` – GitHub Pages deployment workflow
- `LICENSE.md` – MIT license

## License

MIT © 2026 Ethan Cox. See [LICENSE.md](LICENSE.md).
