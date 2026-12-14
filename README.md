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

The static website is generated in `out/`. Upload the contents of that folder to a static host when the domain and hosting provider are ready.

## Before launch

1. In `src/data/site.ts`, set the studio name, purchased domain and contact email. The current `.example` address is a placeholder for the domain you plan to buy.
2. Replace the placeholder domain in `public/robots.txt` and `public/sitemap.xml`.
3. Add customer names or written quotes to the testimonial cards only after those details are approved. The videos currently use neutral labels and include no invented quotes or client names.
4. The audit form does not send data to a server. With a contact email configured, submission opens the visitor's mail app with the form details. Without one, the form clearly says that nothing was sent.

## Film assets

The site includes the edited, muted 4K UHD H.264 film at `public/videos/studio-film.mp4` and its high-resolution WebP poster at `public/images/studio-film.webp`. This 4K export is upscaled from the supplied originals, which top out at 1080p. The full web-ready source videos are kept in `public/videos/` in the source project for future edits; the host bundle contains the finished film and assets used by the page. The source-to-site filename mapping is in `src/data/testimonials.ts`.

To update the film, replace `public/videos/studio-film.mp4` and its poster, and adjust the chapter timings in `filmChapters` in `src/components/StudioSite.tsx` if the edit length changes.

## Content and proof

All visual work examples are labeled as speculative concepts. The film explains a general creative workflow and does not present the supplied clips as behind-the-scenes footage. There are no invented clients, results, logos or written testimonials. Package pricing and quantities are editable in `src/components/StudioSite.tsx`.
