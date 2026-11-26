/* ── Navbar scroll ── */
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
    const sb = document.getElementById('scrollBtn');
    if (sb) sb.classList.toggle('show', window.scrollY > 400);
});

/* ── Mobile menu ── */
function toggleMenu() {
    const nl = document.getElementById('navLinks');
    if (!nl) return;
    const open = nl.style.display === 'flex';
    if (open) {
        nl.style.display = 'none';
    } else {
        Object.assign(nl.style, {
            display: 'flex', flexDirection: 'column', position: 'absolute',
            top: '70px', left: '0', right: '0', background: 'rgba(20,33,46,.98)',
            padding: '18px 5%', gap: '14px',
            borderTop: '1px solid rgba(255,255,255,.1)',
            borderBottom: '1px solid rgba(255,255,255,.1)'
        });
    }
}
document.querySelectorAll('.nav-links a').forEach(a =>
    a.addEventListener('click', () => {
        if (window.innerWidth <= 768) document.getElementById('navLinks').style.display = 'none';
    })
);

/* ── Smooth scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
});

/* ── Hero progress bar ── */
window.addEventListener('load', () => {
    setTimeout(() => {
        const pb = document.getElementById('pbFill');
        if (pb) pb.style.width = '78%';
    }, 600);
});

/* ── Live meter animation ── */
setInterval(() => {
    const el = document.getElementById('meter');
    if (el) el.textContent = (24.7 + (Math.random() - .5) * .5).toFixed(1);
}, 2800);

/* ── Sector card toggle ── */
document.querySelectorAll('.sec-card').forEach(c =>
    c.addEventListener('click', function () {
        document.querySelectorAll('.sec-card').forEach(x => x.classList.remove('active'));
        this.classList.add('active');
    })
);

/* ── SVGs for toast icon ── */
const TOAST_SVGS = {
    ok:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    err:  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/><circle cx="12" cy="12" r="10"/></svg>'
};

/* ── Toast helper ── */
function showToast(title, text, isError) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    const ico = document.getElementById('toastIco');
    document.getElementById('toastTtl').textContent = title;
    document.getElementById('toastTxt').textContent = text;
    if (ico) ico.innerHTML = isError ? TOAST_SVGS.err : TOAST_SVGS.ok;
    toast.classList.toggle('error', !!isError);
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 4200);
}

/* ── Form submit (posts to backend) ── */
async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('.f-submit');
    const original = btn.textContent;

    const data = Object.fromEntries(new FormData(form).entries());

    btn.disabled = true;
    btn.textContent = 'Sending…';

    try {
        const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Request failed');
        showToast('Request sent', "We'll be in touch within one business day.", false);
        form.reset();
    } catch (err) {
        showToast('Something went wrong', 'Please try again or email us directly.', true);
    } finally {
        btn.disabled = false;
        btn.textContent = original;
    }
}

/* ── Scroll-reveal ── */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.svc-card,.step,.sec-card,.t-card,.why-f,.stat-item,.psv-row');

if (reduceMotion) {
    revealEls.forEach(el => el.classList.add('in'));
} else {
    revealEls.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver(entries =>
        entries.forEach(en => {
            if (en.isIntersecting) {
                en.target.classList.add('in');
                io.unobserve(en.target);
            }
        }), { threshold: .12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(el => io.observe(el));
}

/* ── Count-up stats ── */
function animateCount(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion) { el.textContent = target; return; }
    const dur = 1400;
    const start = performance.now();
    function step(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

const countEls = document.querySelectorAll('[data-count]');
const countIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
        if (en.isIntersecting) {
            animateCount(en.target);
            countIO.unobserve(en.target);
        }
    });
}, { threshold: .5 });
countEls.forEach(el => countIO.observe(el));