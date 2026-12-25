// Scorrimento del menu con easing morbido, al posto dello scatto/scroll nativo
const NAV_H = 52;
let cancel = null;

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function scrollToY(to) {
  if (cancel) cancel();
  const from = window.scrollY;
  const dist = to - from;
  if (!dist) return;
  const dur = Math.min(1100, Math.max(500, Math.abs(dist) * 0.4));
  const start = performance.now();
  let raf;
  const stop = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('wheel', stop);
    window.removeEventListener('touchstart', stop);
    cancel = null;
  };
  cancel = stop;
  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
  const step = now => {
    const p = Math.min(1, (now - start) / dur);
    // behavior "instant" evita che lo scroll-behavior: smooth del CSS rallenti ogni frame
    window.scrollTo({ top: from + dist * ease(p), behavior: 'instant' });
    if (p < 1) raf = requestAnimationFrame(step);
    else stop();
  };
  raf = requestAnimationFrame(step);
}

document.querySelectorAll('.nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const id = link.hash.slice(1);
    const target = id === 'top' ? null : document.getElementById(id);
    if (id !== 'top' && !target) return;
    e.preventDefault();
    scrollToY(target ? target.getBoundingClientRect().top + window.scrollY - NAV_H : 0);
    history.pushState(null, '', '#' + id);
  });
});
