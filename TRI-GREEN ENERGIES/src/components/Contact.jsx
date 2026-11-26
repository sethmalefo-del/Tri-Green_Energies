import { useState } from 'react';
import { contactItems, sectorOptions, billOptions } from '../data';

export default function Contact({ onToast }) {
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setSending(true);

    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Request failed');
      onToast({ title: 'Request sent', text: "We'll be in touch within one business day.", isError: false });
      form.reset();
    } catch (err) {
      onToast({ title: 'Something went wrong', text: 'Please try again or email us directly.', isError: true });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="mx">
        <div className="c-grid">
          <div className="c-info">
            <div className="stag stag-t">Get in touch</div>
            <h3 className="c-head">Ready to cut your<br /><span className="c-accent">electricity bill?</span></h3>
            <p className="c-lead">Get your free, no-obligation solar assessment. Our engineers will visit your site, analyse your energy needs, and deliver a tailored proposal with full ROI projections.</p>
            {contactItems.map((c) => (
              <div className="c-item" key={c.label}>
                <div className="c-ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {c.icon.split('M').filter(Boolean).map((d, i) => (
                      <path key={i} d={`M${d}`} />
                    ))}
                  </svg>
                </div>
                <div><div className="ci-lbl">{c.label}</div><div className="ci-val">{c.value}</div></div>
              </div>
            ))}
          </div>

          <div className="c-form">
            <div className="cf-title">Request a free solar assessment</div>
            <p className="cf-sub">We'll respond within one business day with next steps.</p>
            <form id="qForm" onSubmit={handleSubmit} noValidate>
              <div className="f-row">
                <div className="fg"><label htmlFor="firstName">First name *</label><input id="firstName" type="text" name="firstName" placeholder="John" required /></div>
                <div className="fg"><label htmlFor="lastName">Last name *</label><input id="lastName" type="text" name="lastName" placeholder="Smith" required /></div>
              </div>
              <div className="f-row">
                <div className="fg"><label htmlFor="email">Email *</label><input id="email" type="email" name="email" placeholder="john@company.co.za" required /></div>
                <div className="fg"><label htmlFor="phone">Phone *</label><input id="phone" type="tel" name="phone" placeholder="+27 82 000 0000" required /></div>
              </div>
              <div className="f-row">
                <div className="fg">
                  <label htmlFor="sector">Sector</label>
                  <select id="sector" name="sector" defaultValue="">
                    <option value="" disabled>Select your sector</option>
                    {sectorOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="fg">
                  <label htmlFor="monthlyBill">Monthly electricity bill</label>
                  <select id="monthlyBill" name="monthlyBill" defaultValue="">
                    <option value="" disabled>Select a range</option>
                    {billOptions.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              </div>
              <div className="fg"><label htmlFor="location">Location / province</label><input id="location" type="text" name="location" placeholder="e.g. Sandton, Gauteng" /></div>
              <div className="fg">
                <label htmlFor="message">Tell us about your energy needs</label>
                <textarea id="message" name="message" placeholder="Describe your current challenges, loadshedding impact, or any specific requirements..." />
              </div>
              <button type="submit" className="f-submit" disabled={sending}>
                {sending ? 'Sending…' : 'Send my free assessment request'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
