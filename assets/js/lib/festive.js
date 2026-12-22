// Christmas touches, shown from 10 December to 6 January: falling snow,
// a hat on the logo and a string of lights under the header. A button next
// to the theme toggle turns the snow off, and the choice is remembered.

const SNOW_KEY = 'snow';
const FLAKE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M4.9 6.5l14.2 11M4.9 17.5l14.2-11"/><path d="M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5M3.3 9.6l3.4.9-.9 3.4M20.7 14.4l-3.4-.9.9-3.4M3.3 14.4l3.4-.9-.9-3.4M20.7 9.6l-3.4.9.9 3.4"/></svg>';
const HAT =
  '<svg class="santa-hat" viewBox="0 0 64 48" aria-hidden="true"><path d="M8 38C14 18 30 4 50 8c-8 4-10 14-9 28z" fill="#d62f3a"/><path d="M50 8c4 2 6 7 6 12" stroke="#b3202b" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="56" cy="22" r="6" fill="#fff"/><rect x="2" y="34" width="46" height="11" rx="5.5" fill="#fff"/></svg>';

export function isFestive(d = new Date()) {
  const m = d.getMonth();
  const day = d.getDate();
  return (m === 11 && day >= 10) || (m === 0 && day <= 6);
}

function snowWanted() {
  try {
    return localStorage.getItem(SNOW_KEY) !== 'off';
  } catch {
    return true;
  }
}

function startSnow() {
  const canvas = document.createElement('canvas');
  canvas.className = 'snow';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let flakes = [];
  const make = (top) => ({
    x: Math.random() * w,
    y: top ? Math.random() * h : -10,
    r: 1 + Math.random() * 2.6,
    vy: 0.35 + Math.random() * 0.9,
    sway: Math.random() * Math.PI * 2,
    a: 0.45 + Math.random() * 0.5,
  });
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, (w * h) / 16000));
    flakes = Array.from({ length: count }, () => make(true));
  }
  const dark = () => {
    const t = document.documentElement.getAttribute('data-theme');
    return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  };
  let raf = 0;
  let color = '';
  let frame = 0;
  function tick() {
    if (frame++ % 30 === 0) color = dark() ? '255,255,255' : '148,170,200';
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy;
      f.sway += 0.01;
      f.x += Math.sin(f.sway) * 0.35;
      if (f.y > h + 10) Object.assign(f, make(false));
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color},${f.a})`;
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  }
  const onVisible = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) raf = requestAnimationFrame(tick);
  };
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVisible);
  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVisible);
    canvas.remove();
  };
}

export function installFestive() {
  if (!isFestive()) return;
  document.documentElement.classList.add('festive');
  document.querySelector('.brand-mark')?.insertAdjacentHTML('beforeend', HAT);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) return;
  const btn = document.createElement('button');
  btn.className = 'icon-btn snow-toggle';
  btn.type = 'button';
  btn.innerHTML = FLAKE_ICON;
  document.getElementById('theme-toggle')?.before(btn);

  let stop = null;
  const paint = (on) => {
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Turn snow off' : 'Turn snow on');
    btn.title = on ? 'Turn snow off' : 'Turn snow on';
  };
  const apply = (on) => {
    if (on && !stop) stop = startSnow();
    if (!on && stop) {
      stop();
      stop = null;
    }
    paint(on);
  };
  btn.addEventListener('click', () => {
    const on = !stop;
    try {
      localStorage.setItem(SNOW_KEY, on ? 'on' : 'off');
    } catch {
      /* storage unavailable */
    }
    apply(on);
  });
  apply(snowWanted());
}
