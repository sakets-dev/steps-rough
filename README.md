# Step App

A React/Vite download experience for Step App: a competitive social fitness ecosystem for activity tracking, gym challenges, leaderboards, community chat, and AI nutrition insights.

## Run

```bash
npm install
npm run dev
```

To connect live store downloads, update `storeLinks` in `src/App.jsx`.

## Mobile App Prototype

The installable mobile-first app lives in `public/app`.

Local URL:

```text
http://localhost:5173/app/
```

GitHub Pages URL:

```text
https://sakets-dev.github.io/steps-rough/app/
```

## Deploy to GitHub Pages

This repo includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

After pushing to GitHub:

1. Open the repository on GitHub.
2. Go to `Settings` -> `Pages`.
3. Under `Build and deployment`, choose `GitHub Actions`.
4. Push to the `main` branch.

The site will deploy from the Vite `dist` build.
