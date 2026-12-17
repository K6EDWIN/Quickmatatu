# QuickMatatu web showcase

This separate Expo web app is a portfolio demo. It uses invented routes, fares, wait times, and profile data. No API calls, login, real driver, GPS, maps, notification, or persistent storage are used; edits stay in page memory until reload. The native QuickMatatu app and its API configuration are separate.

## Build

From this directory run npm ci, then npx expo export --platform web. The static site is written to dist.

## Deploy a new Vercel project

Create a Vercel project named quickmatatu-web, connect this repository, set Root Directory to web-showcase, and set the Production Branch to web-showcase. This keeps the existing root Vercel configuration and API deployment unchanged. The Vercel config here builds the static Expo web app and permits the portfolio origin to frame it. After the first deployment, use its assigned production domain in the portfolio LIVE entry.
