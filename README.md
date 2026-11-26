# Tri-Green Energies — Website

Solar EPC marketing site with a lightweight contact-form backend.

## Structure

```
├── index.html        # Page markup (structure only)
├── css/
│   └── styles.css     # All styling
├── js/
│   └── script.js      # All front-end behaviour + form submission
├── server/
│   └── server.js      # Express backend (serves site + /api/contact)
└── package.json
```

## Run it

**Static only** — just open `index.html` in a browser. The form will call
`/api/contact`, so run the server for full functionality.

**With the backend:**

```bash
npm install
npm start
```

Then open http://localhost:3000. Contact-form submissions are validated and
appended to `server/leads.json`.

## Next steps

- Wire real email delivery in `server/server.js` (e.g. nodemailer) so sales
  get notified on each lead.
- Replace the inline SVG logo in `index.html` with `trigreen-logo.png`.
