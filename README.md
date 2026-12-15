# Creative Growth Studio

A static, responsive Next.js website for an AI-native creative growth studio. Its opening is a single, full-screen film made from short excerpts of all 14 supplied videos. Four timed chapters introduce the creative process: finding the idea, exploring a visual world, directing the frame, and building the final cut. Visitors can play, pause, scrub or jump between chapters without scrolling through a stack of full videos.

## Run locally

```bash
npm install
npm run dev
```

## Build for hosting

```bash
npm run build
```

The site is deployed on Vercel. The API route used by the contact forms runs server-side there.

## Contact form delivery

The contact panel has three routes: creative audit submissions go to `studio@zestai.in`, billing questions go to `billing@zestai.in`, and partnership inquiries go to `partnerships@zestai.in`.

Email delivery uses the Resend API from `src/app/api/contact/route.ts` when `RESEND_API_KEY` is configured. If it is not configured, the route forwards submissions through FormSubmit so the forms can work before Resend credentials are available. FormSubmit sends a one-time activation email to each recipient the first time that address receives a submission; click its confirmation link to start delivery to that inbox. Until the recipient is confirmed, FormSubmit queues submissions.

To use Resend instead:

1. Create a Resend account and add `send.zestai.in` as a sending domain. Add the DNS records Resend provides at the DNS provider for `zestai.in`, then verify the domain in Resend. Using a sending subdomain keeps the existing root-domain email records separate.
2. Create a Resend API key and add it in the Vercel project under **Settings → Environment Variables** as `RESEND_API_KEY` for Production. Keep the key private; do not add it to GitHub or a `NEXT_PUBLIC_` variable.
3. Redeploy the Vercel project after both steps. The sender defaults to `Creative Growth Studio <forms@send.zestai.in>`; `CONTACT_FROM_EMAIL` can override it if needed.

The API key is intentionally not included in this repository. Keep it private; do not add it to GitHub or a `NEXT_PUBLIC_` variable.

## Before launch

1. `siteUrl` is set to `https://studio.zestai.in`; update `public/robots.txt` and `public/sitemap.xml` if the public domain changes.
2. Add customer names or written quotes to the testimonial cards only after those details are approved. The videos currently use neutral labels and include no invented quotes or client names.

## Film assets

The site includes the edited, muted 4K UHD H.264 film at `public/videos/studio-film.mp4` and its high-resolution WebP poster at `public/images/studio-film.webp`. This 4K export is upscaled from the supplied originals, which top out at 1080p. The full web-ready source videos are kept in `public/videos/` in the source project for future edits; the host bundle contains the finished film and assets used by the page. The source-to-site filename mapping is in `src/data/testimonials.ts`.

To update the film, replace `public/videos/studio-film.mp4` and its poster, and adjust the chapter timings in `filmChapters` in `src/components/StudioSite.tsx` if the edit length changes.

## Content and proof

All visual work examples are labeled as speculative concepts. The film explains a general creative workflow and does not present the supplied clips as behind-the-scenes footage. There are no invented clients, results, logos or written testimonials. Package pricing and quantities are editable in `src/components/StudioSite.tsx`.
