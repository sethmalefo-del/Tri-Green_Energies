import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import { sectors } from '../data';

export default function Sectors() {
  const [active, setActive] = useState(0);
  const reveal = useReveal();

  return (
    <section className="sectors" id="sectors">
      <div className="mx">
        <div className="sh">
          <div className="stag stag-y">Who we serve</div>
          <h2 className="s-title">Sectors we <span>power</span></h2>
          <p className="s-lead">From commercial rooftops to off-grid farms, we design solar systems built for the realities of each sector.</p>
        </div>
        <div className="sec-grid" ref={reveal.ref}>
          {sectors.map((sec, i) => (
            <div
              className={`sec-card${i === active ? ' active' : ''}`}
              key={sec.name}
              onClick={() => setActive(i)}
            >
              <div className="sec-ico">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {sec.icon.split('M').filter(Boolean).map((d, k) => (
                    <path key={k} d={`M${d}`} />
                  ))}
                </svg>
              </div>
              <div className="sec-nm">{sec.name}</div>
              <div className="sec-ds">{sec.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
