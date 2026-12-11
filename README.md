# Trades

A static BTCUSD and XAUUSD dashboard with a small Vercel API route for shared Supabase History and trade plan storage. Market price and economic-calendar data still come from BiQuote.

## Deploy to Vercel

Import `dev-pickme/trades` in Vercel and use the **Other** framework preset. Leave the build command and output directory empty so Vercel serves the root `index.html` and `api/supabase.js` as a serverless function. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in Vercel for Preview, Production, and Development. Run `supabase/schema.sql` once in the Supabase SQL Editor. Shared mode lets anonymous visitors read and append History and trade plans; the SQL grants no direct update or delete access. To collect visitor data, enable Web Analytics in Vercel and redeploy; the static HTML already includes the Vercel tracking script.

## Run locally

Open `index.html` in a browser, or serve this directory with a static file server.
