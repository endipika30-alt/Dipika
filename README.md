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
- Colours: `src/app/globals.css` (the two drawings in the banner and services picture have their own colours)
- Text: each section has its own folder in `src/components/sections`
