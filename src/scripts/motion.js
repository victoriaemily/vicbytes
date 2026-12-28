// Draws the path as you scroll and shows each entry when the line reaches it.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  const root = document.documentElement;
  const path = document.querySelector('.path');
  const items = [...path.querySelectorAll('li')];
  const reveals = [...document.querySelectorAll('.reveal')];
  let drawn = 0;
  let frame = 0;

  // How far down the path the line should be: near the bottom of the screen,
  // or everything once the page can't scroll any further.
  const target = () => {
    const atEnd = scrollY + innerHeight >= root.scrollHeight - 2;
    const box = path.getBoundingClientRect();
    return atEnd ? box.height : Math.min(box.height, innerHeight * (innerWidth < 960 ? 0.85 : 0.72) - box.top);
  };

  const tick = () => {
    frame = 0;
    const goal = Math.max(drawn, target()); // never undraws
    const step = (goal - drawn) * 0.09;
    drawn = goal - drawn < 1 ? goal : drawn + step;
    path.style.setProperty('--drawn', `${drawn}px`);

    const top = path.getBoundingClientRect().top;
    for (const li of items) {
      const dot = li.querySelector('.dot').getBoundingClientRect();
      if (dot.top + dot.height / 2 - top <= drawn) li.classList.add('on');
    }
    const atEnd = scrollY + innerHeight >= root.scrollHeight - 2;
    for (const el of reveals) {
      if (atEnd || el.getBoundingClientRect().top < innerHeight * 0.88) el.classList.add('on');
    }
    if (drawn < goal) request();
  };

  const request = () => {
    frame ||= requestAnimationFrame(tick);
  };

  root.classList.add('motion');
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  // Tabbing to something hidden brings it straight in.
  addEventListener('focusin', (e) => e.target.closest('.reveal')?.classList.add('on'));
  reduced.addEventListener('change', () => root.classList.toggle('motion', !reduced.matches));
  request();
})();
