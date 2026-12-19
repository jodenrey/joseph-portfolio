# Joseph Dennis Reyes — Full-Stack Software Engineer

A single-page portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS. It opens in dark mode, remembers a light theme selection, and supports reduced motion.

## Run locally

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production check, run the following commands in order.

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Architecture

- The App Router prerenders [the page](src/app/page.tsx). The server renders the introduction, career timeline, profile, and awards. Client components handle navigation, theme switching, scene controls, project filters and dialogs, skills, and form state. Anchor links work with browser history and the sticky header.
- The previous layout used small type, a slogan in place of the main identity, and a single large stylesheet. [Global styles](src/app/globals.css) now define the theme, type, buttons, navigation, and hero. [Section styles](src/components/sections/sections.css), [project styles](src/components/projects/projects.css), and [preview styles](src/components/projects/project-art.css) handle the rest. Geist Sans is served locally. Small labels use the system monospace font.
- [The hero](src/components/three/hero-sculpture.tsx) starts with a responsive still of the real scene. The earlier renderer loaded Three.js even when animation was disabled. The new version defers the scene until it is visible and keeps the still for coarse pointers, reduced motion, data saving, constrained hardware, or missing WebGL 2.
- [React Three Fiber and Drei](src/components/three/hero-scene.tsx) render three layers representing interface, services, and data. The plates share geometry. Two generated circuit textures and a shader provide detail and reflections without external models or an environment map. Pixel density is capped at 1.5. Dragging rotates the stack and scrolling separates the layers. Pausing, leaving the viewport, or hiding the tab stops continuous rendering. A lost WebGL context reveals the still until rendering resumes.
- [Motion and GSAP](src/components/interaction.tsx) progressively enhance visible sections, buttons, and project previews. Pointer effects load after the first movement on a fine pointer. CSS handles the staggered introduction, theme styling, and transitions. Reduced motion disables these effects. No content depends on an entrance animation to become readable.
- The five roles use native disclosures. All ten projects have case studies in native modal dialogs with Escape handling and focus return. Six appear as featured cards and four in the expandable archive. The filters include both groups.
- [GitHub activity](src/components/sections/github-activity.tsx) displays the same daily contribution counts and intensity levels as the configured account’s public GitHub calendar. [The server](src/lib/github-calendar.ts) fetches the calendar with hourly revalidation and validates its dates and counts. If the request fails or GitHub changes its markup, a [dated copy](src/config/github-calendar.json) keeps the graph available for the matching handle. The View commits link opens the GitHub profile, where visitors can see the contribution graph. No GitHub token is required.

## Updating content

[Site configuration](src/config/site.ts) contains identity, availability, links, skills, employment, and recognition. Every project needs a stable ID, a `study` with its challenge, approach, architecture, and outcome, and a `preview`. A three-step `workflow` puts the project in the archive. A `screenshot` preview puts it in the featured grid. Use `signInRequired` and `privateRepo` to label restricted app and source links. An award can reference a case study through its `project` ID.

- Each technology in `skillGroups` needs a matching [skill icon](src/components/sections/skill-icon.tsx). The visible names also populate the structured data.
- [The screenshot gallery](src/components/projects/project-art.tsx) takes a name, source path and alt text for each screen. Use 16:9 images for desktop. The first image is the cover. With `portrait: true`, the card displays up to three mobile screens side by side. The case study loads the selected screen on demand and links to its full-size original.
- The previews are static captures. VAssist AI and DesignGenius show their homepages. Isla IntelOS, AtlasNHD, Atlas Portal and Vineyard ran locally with synthetic records. Keep credentials, customer details and student information out of replacement images.
- AtlasNHD uses the Vite site with property search enabled. Atlas Portal uses the Expo web build with simulated storage and mobile navigation spacing. Vineyard uses the Next.js frontend with a compatible Recharts release. Its temporary demo filtered the monthly totals to the displayed month while keeping the full history in the trend chart. No camera or recognition service was connected.
- [The portrait](public/images/profile.png) is optimized through Next Image. Refresh [the fallback](public/images/stack.webp) after changing the WebGL artwork and [the social preview](public/images/social-preview.jpg) after changing the hero identity.
- Replace [the résumé](public/joseph-dennis-reyes-resume.pdf) in place to preserve existing links. The download filename is configured separately.

## Contact email

The form posts to [the contact route](src/app/api/contact/route.ts). Nodemailer credentials belong on the server. For local testing, put the following variables in an untracked `.env.local` and replace the sample values.

```dotenv
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
CONTACT_TO=josephdennisreyes@gmail.com
CONTACT_FROM="Portfolio Contact <your_email@gmail.com>"
```

For Gmail, use an App Password. The route validates input, checks a honeypot, and limits submissions to five per ten minutes per IP per running server instance. Without SMTP configuration, the form preserves the draft and offers a direct email link.

## Metadata

Set `NEXT_PUBLIC_SITE_URL` to the deployed HTTP(S) origin before building. The URL enables the canonical link, Open Graph URL, social images, sitemap entry, and sitemap reference in robots.txt. Invalid or missing values omit absolute URLs and leave the sitemap empty. The page also contains Person JSON-LD built from the profile, skills, and awards.

## Verification

Check both themes and the mobile menu. Tab through the skip link, project filters, case study controls, experience summaries, skills, and contact form. Check reduced motion and a touch viewport for a visible poster without a canvas. Test form delivery against a local SMTP sink and verify the direct email fallback without credentials. Run mobile and desktop Lighthouse audits against the production server.

## License

MIT.
