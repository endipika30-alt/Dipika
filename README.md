# Dipika website

Next.js, Tailwind CSS and GSAP.

## See it on your computer
1. Install Node.js (LTS) from nodejs.org.
2. Open this folder in VS Code, then Terminal > New Terminal.
3. Run `npm install`, then `npm run dev`, and open http://localhost:3000

## Put it live on Vercel
Push this folder to a GitHub repository, then in Vercel choose Add New > Project and import it.
Keep every setting as it is and press Deploy.

## Change things
- Email, phone, address, photo: `src/lib/site.ts`
- Colours: `src/app/globals.css` (the banner drawing has its own list at the top of `src/components/sections/hero/HeroScene.tsx`)
- Pages: Home is `src/app/page.tsx`; About, Services, Why me, Process and Contact are in `src/app/(pages)`
- Text: each section has its own folder in `src/components/sections`

## Blog
- Visitors read it at `/blog`. You write at `/write`.
- Posts and photos are kept in the private Vercel Blob store called `dipika-blob`. The project needs it connected, and an environment variable called `BLOG_PASSWORD` (12 characters or more). Redeploy after adding them.
- Never put the password in this code.
- To try it on your computer, create a file called `.env.local` with `BLOG_LOCAL_DIR=.blog-local` and `BLOG_PASSWORD=` followed by any test password.
