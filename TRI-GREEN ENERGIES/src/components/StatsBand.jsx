import { useEffect, useRef, useState } from 'react';
import { stats } from '../data';

// Count-up number that animates once when scrolled into view.
function CountUp({ target }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      setVal(target);
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !done.current) {
          done.current = true;
          const dur = 1400;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.5 });

    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return <em ref={ref} data-count={target}>{val}</em>;
}

export default function StatsBand() {
  return (
    <div className="stats-band">
      <div className="stats-grid mx">
        {stats.map((s) => (
          <div className="stat-item" key={s.label}>
            <div className="stat-n"><CountUp target={s.count} />{s.suffix}</div>
            <div className="stat-l">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
