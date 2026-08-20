# Architecture

## Browser application
`index.html`, `styles.css`, and `app.js` form a dependency-free responsive SPA. The same UI has two persistence modes:

- **GitHub Pages / direct file:** localStorage, for immediate demos and prototyping.
- **Node server:** REST persistence through `/api/db`, backed by `data/db.json`.

## Server
`server/server.js` is a deliberately small Express server. It serves the frontend, exposes health/backup/database endpoints and uses atomic file replacement when saving data.

## Data model
The JSON database contains:
- settings
- packages / extras
- clients
- enquiries
- events
- invoices
- suppliers / performers
- tasks

IDs are generated client-side for the MVP. A future multi-user version should move entity writes and ID allocation server-side and use PostgreSQL.

## Recommended production evolution
1. PostgreSQL or SQLite with migrations.
2. Proper account/session authentication and roles.
3. Stripe Payment Links / Checkout for deposits and balances.
4. Transactional email provider (Postmark, Resend, SES) and template queue.
5. Signed public client portal links for contracts, forms and payments.
6. S3-compatible object storage for contracts, uploaded files and venue documents.
7. Automated off-site backups.
8. Audit log for booking, contract and payment changes.
