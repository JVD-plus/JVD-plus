# JVD-plus — Version 1 foundation

A fresh React + Vite foundation for the JVD-plus global digital ecosystem.

## Included in this starter
- Premium responsive dark blue / violet interface
- Public landing page
- Member dashboard shell and module navigation
- Login and sign-up screens connected to Supabase Auth when environment variables are configured
- Safe environment-variable setup (`.env` is not committed)
- Placeholder module screens clearly labelled as foundations / coming soon

## Run locally
1. Install Node.js LTS from https://nodejs.org/
2. Open a terminal in this folder.
3. Run `npm install`
4. Copy `.env.example` to `.env`
5. Add your Supabase Project URL and **Publishable key** to `.env`
6. Run `npm run dev`

## Supabase environment
- `VITE_SUPABASE_URL`: Project URL
- `VITE_SUPABASE_ANON_KEY`: Supabase Publishable key (`sb_publishable_...`)
- Never put a Supabase Secret key in frontend code or in `.env` variables prefixed with `VITE_`.

## Cloudflare Pages settings
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variables: add the same two `VITE_...` values in Cloudflare Pages settings.

## Important
This is the first frontend foundation, not the complete ecosystem. Social feeds, AI generation, payments, course delivery, moderation, admin permissions and production security still need their own implementation, database migrations, provider configuration and testing. Do not advertise these as live features yet.
