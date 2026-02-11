# Kirsten, will you be my Valentine?

A tiny one-page site that asks:

> Kirsten, will you be my Valentine?

It has:

- A **Yes** button that stays put
- A **No** button that dodges your cursor so it can never be clicked
- A cute heart burst plus a message when **Yes** is clicked

All logic is plain HTML/CSS/JS – no build step required.

## Running locally

Open `index.html` directly in your browser, or use any static file server.

If you have Node.js installed:

```bash
npm install
npm run start
```

Then open the printed local URL in your browser.

## Deploying with GitHub Pages

1. Create a new GitHub repository (for example: `kirsten-valentine`).
2. Copy all files from this folder (`index.html`, `style.css`, `script.js`, `package.json`, `README.md`, etc.) into the repo and commit them.
3. Push to GitHub.
4. In the GitHub repo:
   - Go to **Settings → Pages**
   - Under **Build and deployment**, choose:
     - **Source**: `Deploy from a branch`
     - **Branch**: `main` (or `master`) and `/ (root)`
   - Click **Save**
5. After a minute or two, GitHub will give you a live URL for the site.

Share that URL with Kirsten and let her try (and fail) to press **No**.

