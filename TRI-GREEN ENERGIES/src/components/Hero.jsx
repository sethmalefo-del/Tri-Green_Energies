import { useEffect, useState } from 'react';

export default function Hero() {
  const [meter, setMeter] = useState('24.7');
  const [pbWidth, setPbWidth] = useState(0);

  // Live output meter — ticks every 2.8s like the original setInterval.
  useEffect(() => {
    const id = setInterval(() => {
      setMeter((24.7 + (Math.random() - 0.5) * 0.5).toFixed(1));
    }, 2800);
    return () => clearInterval(id);
  }, []);

  // Progress bar fills to 78% shortly after mount (mirrors script.js load handler).
  useEffect(() => {
    const id = setTimeout(() => setPbWidth(78), 600);
    return () => clearTimeout(id);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="dot"></span> South Africa's Solar EPC Specialists
          </div>
          <h1 className="hero-title">
            Powering your business<br />
            with <span className="hy">reliable</span><br />
            <span className="hg">solar energy</span>
          </h1>
          <p className="hero-sub">
            We engineer, supply, and install complete solar systems — one contract,
            one team, full accountability. End loadshedding and cut your electricity costs
            for the next 25 years.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn-p">Get a free quote</a>
            <a href="#process" className="btn-s">See how it works</a>
          </div>
          <div className="hero-stats">
            <div><div className="hstat-num">50+</div><div className="hstat-lbl">Projects completed</div></div>
            <div><div className="hstat-num">R0</div><div className="hstat-lbl">Loadshedding impact</div></div>
            <div><div className="hstat-num">80%</div><div className="hstat-lbl">Avg. electricity saving</div></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hv-box">
            <div className="solar-grid" aria-hidden="true">
              <div className="sp on"></div><div className="sp on"></div>
              <div className="sp on"></div><div className="sp on"></div>
              <div className="sp on"></div><div className="sp on"></div>
              <div className="sp on"></div><div className="sp on"></div>
              <div className="sp"></div><div className="sp"></div>
              <div className="sp on"></div><div className="sp on"></div>
            </div>
            <div className="em">
              <div><div className="em-lbl">Live output</div></div>
              <div style={{ textAlign: 'right' }}>
                <div className="em-val">{meter}</div>
                <div className="em-unit">kW · h</div>
              </div>
            </div>
            <div className="sb">
              <div className="sb-head">
                <span className="sb-lbl">Monthly saving vs grid</span>
                <span className="sb-pct">78%</span>
              </div>
              <div className="pb-track">
                <div className="pb-fill" style={{ width: `${pbWidth}%` }}></div>
              </div>
            </div>
            <div className="fbadge fbadge-1">
              <div className="fi fi-y">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
              </div>
              <div><div className="fb-main">System active</div><div className="fb-sub">Generating now</div></div>
            </div>
            <div className="fbadge fbadge-2">
              <div className="fi fi-g">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
              </div>
              <div><div className="fb-main">Loadshedding off</div><div className="fb-sub">Battery backup online</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
