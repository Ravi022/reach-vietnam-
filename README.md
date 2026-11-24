# Reach Vietnam Company Limited

## Local development
Use Node.js 22+ and pnpm. From the project directory:

    pnpm install
    pnpm dev

Open the local URL printed by the development server. To create a production build, run `pnpm build`, then `pnpm start` to serve it.

This is a standard Next.js App Router project — no database or external services are required to run it locally.

## Deployment
This project deploys to [Vercel](https://vercel.com) with zero configuration: import the repository, and Vercel auto-detects Next.js and runs `pnpm build`.

## Website structure
- `app/page.tsx`: corporate homepage
- `app/products/[slug]`: division pages and nested product specifications
- `app/divisions/[division]`: business-division landing pages
- `lib/portfolio.ts`: category membership and canonical URLs
- `lib/products.ts`: catalogue specifications
- `public/images`: bundled photographs and brand assets

The contact page prepares a downloadable enquiry for the buyer to share with their sales contact.
