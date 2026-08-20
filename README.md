# South Coast Entertainment HQ

A self-hosted CRM / booking / events / invoicing application created for South Coast Entertainment.

## Quick test — no server required
Open `index.html` directly in a browser. It runs in **Local Demo** mode and stores data in that browser using localStorage.

## Full-stack mode
1. Install Node.js 18+.
2. Run `npm install`.
3. Copy `.env.example` to `.env` if you want to customise settings.
4. Run `npm start`.
5. Open `http://localhost:3000`.

The Node server persists business data in `data/db.json`. The file is intentionally gitignored because it can contain customer data.

## Included modules
- Dashboard and business pipeline
- Enquiries / leads
- Customers / CRM
- Events / bookings
- Calendar
- Packages and event extras
- Quotes and invoices
- Deposit and balance payment tracking
- Contract acceptance workflow
- Performers / suppliers
- Tasks and scheduled follow-ups
- Reports
- Settings and JSON backup / restore
- CSV exports
- Printable invoices and client job sheets
- Responsive mobile layout
- Static demo mode plus REST API mode

## Production notes
This is a strong working MVP, not a substitute for professional security/accounting review. Before putting real customer data or card payments through it, enable HTTPS, set a proper admin password, configure backups, and connect a real payment provider such as Stripe. Do not store raw card details in this app.
