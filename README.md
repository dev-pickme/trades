# Trades

A static, dependency-free BTCUSD and XAUUSD dashboard. It reads public price and economic-calendar data from BiQuote directly in the browser; no environment variables or API keys are required.

## Deploy to Vercel

Import `dev-pickme/trades` in Vercel and use the **Other** framework preset. Leave the build command and output directory empty so Vercel serves the root `index.html`. No environment variables are needed. To collect visitor data, enable **Web Analytics** in the Vercel project Analytics settings and redeploy; the static HTML already includes the Vercel tracking script.

## Run locally

Open `index.html` in a browser, or serve this directory with a static file server.
