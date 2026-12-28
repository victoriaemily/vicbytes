# vicbytes.com

Victoria Chen's personal site. Built with [Astro](https://astro.build); it compiles to plain HTML and CSS plus one tiny script for the motion.

## Edit

All the text is in `src/data/site.js`. Add a role to the top of `roles` and the path redraws itself. Styles are in `src/styles/global.css`.

The line draws as you scroll (`src/scripts/motion.js`). To turn all scroll motion off, delete the `<script>` line at the end of `src/pages/index.astro`. Visitors who ask their device for reduced motion never see it.

Your photo is `src/assets/headshot.webp`, a square image that the page crops to a circle.

The picture shown when the site is shared, `public/og.png`, is a plain image. Replace it if the intro changes.

## Run locally

Needs Node 22.23.4 or newer (24 is fine).

```bash
npm install
npm run dev
```

## Deploy

The site is set up for Vercel. No settings or environment variables are needed.

1. In Vercel, choose **Add New > Project** and import this repo. Vercel detects Astro. Click **Deploy**.
2. Check the `.vercel.app` address it gives you.
3. In the new project, go to **Settings > Domains** and add `www.vicbytes.com` and `vicbytes.com`. If Vercel says a domain is used by another of your projects, choose to move it here.
4. Set `vicbytes.com` to redirect to `www.vicbytes.com`.

DNS is at Cloudflare and already points to Vercel. Only change it if Vercel shows a domain as misconfigured, and then use the records Vercel shows.

After that, every push to `main` goes live, and every other branch gets its own preview link.

To undo the switch, move the two domains back to the old Vercel project.
