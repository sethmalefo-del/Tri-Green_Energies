/**
 * Tri-Green Energies — lightweight backend
 * Serves the static site and receives contact-form submissions.
 *
 *   npm install         (from the project root)
 *   npm start           → http://localhost:3000
 */
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, '..');
const LEADS_FILE = path.join(__dirname, 'leads.json');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the static front-end (index.html, css/, js/)
app.use(express.static(ROOT));

// Basic email sanity check
const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// Contact / quote-request endpoint
app.post('/api/contact', (req, res) => {
    const { firstName, lastName, email, phone } = req.body || {};

    if (!firstName || !lastName || !phone || !isEmail(email)) {
        return res.status(400).json({ ok: false, error: 'Missing or invalid required fields.' });
    }

    const lead = {
        ...req.body,
        receivedAt: new Date().toISOString(),
        ip: req.ip,
    };

    // Append the lead to leads.json (created on first submission)
    let leads = [];
    try {
        if (fs.existsSync(LEADS_FILE)) {
            leads = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf8'));
        }
    } catch {
        leads = [];
    }
    leads.push(lead);
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));

    console.log(`New lead: ${firstName} ${lastName} <${email}>`);

    // TODO: wire up email delivery here (e.g. nodemailer) to notify sales.
    return res.status(201).json({ ok: true, message: 'Request received.' });
});

app.listen(PORT, () => {
    console.log(`Tri-Green server running → http://localhost:${PORT}`);
});
