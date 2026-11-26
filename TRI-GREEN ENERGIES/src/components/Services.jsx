import useReveal from '../hooks/useReveal';
import { services } from '../data';

export default function Services() {
  const reveal = useReveal();

  return (
    <section className="services" id="services">
      <div className="mx">
        <div className="sh">
          <div className="stag stag-g">What we do</div>
          <h2 className="s-title">Full-scope <span>EPC solar</span></h2>
          <p className="s-sub">Engineering, procurement and construction — we own every stage of your project so you get one warrantied, high-performance system with zero hassle.</p>
        </div>
        <div className="svc-grid" ref={reveal.ref}>
          {services.map((svc) => (
            <div className="svc-card" key={svc.kicker}>
              <div className={`svc-ico ${svc.iconClass}`}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {svc.icon.split('M').filter(Boolean).map((d, i) => (
                    <path key={i} d={`M${d}`} />
                  ))}
                </svg>
              </div>
              <div className="svc-kicker">{svc.kicker}</div>
              <div className="svc-title">{svc.title}</div>
              <p className="svc-desc">{svc.desc}</p>
              <ul className="svc-list">
                {svc.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
