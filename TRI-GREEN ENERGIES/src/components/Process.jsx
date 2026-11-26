import useReveal from '../hooks/useReveal';
import { steps } from '../data';

export default function Process() {
  const reveal = useReveal();

  return (
    <section className="process" id="process">
      <div className="mx">
        <div className="sh">
          <div className="stag stag-t">Our process</div>
          <h2 className="s-title dark">From <span className="yc">quote</span> to <span className="gc">switch-on</span></h2>
          <p className="s-sub dark-sub">A streamlined four-step process designed to get your solar system installed fast, professionally, and with minimum disruption to your operations.</p>
        </div>
        <div className="steps" ref={reveal.ref}>
          {steps.map((s) => (
            <div className={`step ${s.stepClass}`} key={s.num}>
              <div className="step-n">{s.num}</div>
              <div className="step-ttl">{s.title}</div>
              <p className="step-dsc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
