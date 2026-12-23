# UVA College Republicans website

Home, calendar, and a dues and donations page. Live at https://uvacollegerepublicans.com.
Built with Next.js, with payments through Stripe Payment Links.

## Run it

Needs Node 22.18 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm test` and `npm run typecheck` check your changes.

## Update it

- Events: `content/events.ts`
- Dues price, payment links, email and Instagram: `content/site.ts`
- Home page wording: `app/page.tsx`

Every push to `main` runs the tests and updates the live site through GitHub Actions, in about a minute.

## How money reaches the bank

The buttons on the Dues & donate page open Stripe Payment Links. Stripe takes the card payment and pays
out to the club's bank account, minus its fee. Prices, the questions people answer, receipts and payouts
are all managed in the Stripe Dashboard. The site holds no keys, so never add Stripe keys or bank numbers.

GitHub Pages only serves static files. Code that needs a server will not run here.
