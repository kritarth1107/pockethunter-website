# PocketHunter website

Product site for [PocketHunter](https://github.com/kritarth1107/pockethunter), live at [pockethunter.kritarthagrawal.com](https://pockethunter.kritarthagrawal.com).

Next.js App Router static export, deployed as Cloudflare Workers static assets (`pockethunter-site`).

```sh
npm ci
npm run build      # writes ./out
npm run preview    # next build && wrangler dev
npm run deploy     # next build && wrangler deploy
```
