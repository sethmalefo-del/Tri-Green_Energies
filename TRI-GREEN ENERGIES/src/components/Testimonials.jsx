import useReveal from '../hooks/useReveal';
import { testimonials } from '../data';

export default function Testimonials() {
  const reveal = useReveal();

  return (
    <section className="testimonials" id="testimonials">
      <div className="mx">
        <div className="s-head">
          <div className="stag stag-t">Testimonials</div>
          <h2 className="s-title">What our <span>clients say</span></h2>
          <p className="s-lead">Real results from businesses and homeowners across South Africa who trusted Tri-Green Energies.</p>
        </div>
        <div className="testimonials-grid" ref={reveal.ref}>
          {testimonials.map((t) => (
            <div className="t-card" key={t.name}>
              <div className="stars">{'★'.repeat(t.stars)}</div>
              <p className="t-text">{t.text}</p>
              <div className="t-author">
                <div className={`t-av ${t.avClass}`}>{t.initials}</div>
                <div>
                  <div className="t-name">{t.name}</div>
                  <div className="t-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
