// Shared behaviour for the portfolio and CV page. Every element works without this file.
(() => {
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const year = $('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  const btn = $('menuBtn'), list = $('navList');
  if (btn && list) {
    btn.addEventListener('click', () => {
      const open = list.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    list.addEventListener('click', (e) => { if (e.target.closest('a')) { list.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
  }

  // Fanned phones follow the pointer a little
  const fan = $('fan'), layer = $('fanLayer');
  if (fan && layer && !calm && matchMedia('(pointer: fine)').matches) {
    fan.addEventListener('pointermove', (e) => {
      const r = fan.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      layer.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
    });
    fan.addEventListener('pointerleave', () => { layer.style.transform = ''; });
  }

  // OCR illustration: walk the rows, showing what each model reads
  const sheet = $('sheet');
  if (sheet) {
    const rows = [...sheet.querySelectorAll('tr')], k = $('readK'), v = $('readV');
    let i = 0;
    const show = () => {
      rows.forEach((r, n) => r.classList.toggle('on', n === i));
      k.textContent = rows[i].cells[0].textContent;
      v.textContent = rows[i].cells[1].textContent;
    };
    show();
    if (!calm) setInterval(() => { i = (i + 1) % rows.length; show(); }, 1800);
  }
})();
