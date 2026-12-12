# Mohan Addanki — Beyond Intelligence

A cinematic portfolio for Mohan Addanki with a session-based handwriting introduction, an interactive neural core and a searchable GitHub project archive. The black-and-violet interface works on mobile and desktop.

## Run locally
Use Node.js 22.12+ and npm. In the folder containing package.json, run:

    npm ci
    npm run dev

Open the local URL printed by Vite. To check and build:

    npm run typecheck
    npm run lint
    npm run build
    npm run preview

The production output is dist/. Serve it over HTTP. The separately supplied single-file preview can be opened directly and uses the lightweight Canvas renderer.

## Deploy to Vercel
Import the source folder into your own GitHub repository. In Vercel, import the repository, choose the folder containing package.json as Root Directory and select Vite. Use npm run build and output directory dist. A GitHub token and a backend are unnecessary. The project generates sitemap.xml when SITE_URL or VERCEL_PROJECT_PRODUCTION_URL is defined at build time. Set SITE_URL to your custom HTTPS origin if using a custom domain.

## Edit your information
Edit JSON in src/data/. personal, education, career, skills, certifications, achievements, featured and social are separate files. featured order controls the selected project grid. Use screenshot paths under /images/ to override the local illustrations. Water allocation appears as ongoing research. Replace public/resume/Mohan-Addanki.pdf when career details change; the included résumé was prepared for this portfolio.

Credentials with a supplied title and issuer appear. Verification links and document previews are optional. Add an object to certifications.json with title, issuer, date, credentialId, skills (array), verify and preview. Put certificate PDFs or images in public/certificates/. Leave unavailable values empty. The gallery lists the four credentials provided by Mohan. Set social.linkedin to your confirmed profile URL. Academic scores and supporting documents are optional.

## Data and interactions
The browser requests paginated public repositories, public profile data and recent public events from GitHub. Results are cached for one hour. Failed requests use the last successful cache or a verified list of public repository names. Selected case studies summarize the repository READMEs as reviewed on December 11, 2026. Edit featured.json to refresh these editorial summaries. Language bars count repositories by primary language. GitHub activity reflects public events only.

The contact form opens a draft in email or WhatsApp. Visitors review and send the draft themselves. Set email and whatsapp in src/data/social.json, including the international calling code. No form submissions are stored. The introduction supports Skip, Escape, replay and reduced motion. It uses sessionStorage. WebGL enhancement loads separately and a Canvas projection supplies the fallback. No visitor authentication or API keys are used.
