import useReveal from '../hooks/useReveal';
import { whyFeatures } from '../data';

const psvRows = [
  { letter: 'E', bg: 'var(--teal)', color: '#fff', text: 'Engineering — designed right the first time', iconColor: 'var(--teal)', icon: 'M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01' },
  { letter: 'P', bg: 'var(--yellow)', color: 'var(--dark)', text: 'Procurement — tier-1 equipment, guaranteed', iconColor: 'var(--yellow)', icon: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16zM3.27 6.96 12 12.01l8.73-5.05M12 22.08V12' },
  { letter: 'C', bg: 'var(--green)', color: '#fff', text: 'Construction — built to last 25+ years', iconColor: 'var(--green)', icon: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z' },
];

export default function WhyUs() {
  const reveal = useReveal();

  return (
    <section className="why" id="why">
      <div className="mx">
        <div className="why-grid">
          <div className="why-visual">
            <div className="why-box">
              <div className="psv">
                {psvRows.map((r) => (
                  <div className="psv-row" key={r.letter}>
                    <div className="psv-n" style={{ background: r.bg, color: r.color }}>{r.letter}</div>
                    <div className="psv-t">{r.text}</div>
                    <div className="psv-i">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={r.iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        {r.icon.split('M').filter(Boolean).map((d, i) => (
                          <path key={i} d={`M${d}`} />
                        ))}
                      </svg>
                    </div>
                  </div>
                ))}
                <div className="epc-banner">
                  <div className="epc-pulse">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" /></svg>
                  </div>
                  <div className="epc-main">One contractor. Full accountability.</div>
                  <div className="epc-sub">Design through commissioning under one roof.</div>
                </div>
              </div>
            </div>
          </div>
          <div className="why-copy">
            <div className="stag stag-t">Why Tri-Green</div>
            <h2 className="s-title left">The <span>smarter choice</span><br />for solar in South Africa</h2>
            <p className="why-lead">We don't just sell panels. We take full ownership of your project — from first consultation to switch-on — and stand behind every installation with long-term support.</p>
            <div className="why-feats" ref={reveal.ref}>
              {whyFeatures.map((f) => (
                <div className="why-f" key={f.title}>
                  <div className={`why-fi ${f.iconClass}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {f.icon.split('M').filter(Boolean).map((d, i) => (
                        <path key={i} d={`M${d}`} />
                      ))}
                    </svg>
                  </div>
                  <div>
                    <div className="wft">{f.title}</div>
                    <div className="wfd">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
