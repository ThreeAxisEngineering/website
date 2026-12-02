// shared by the inner pages: phone menu, links from projects.js, fitted headings, reveal on scroll, project filter
{
  const S = window.SITE || {};
  const $ = q => document.querySelector(q), $$ = q => document.querySelectorAll(q);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const hdr = $('#hdr'), mb = $('.menu');
  const setMenu = o => { hdr.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
  mb.addEventListener('click', () => setMenu(!hdr.classList.contains('open')));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  if (S.brand) $$('.brand').forEach(e => e.textContent = S.brand);
  if (S.owner) $$('.owner').forEach(e => e.textContent = S.owner);
  if (S.wordmark) $('#big').textContent = S.wordmark.join(' ');
  $$('.js-yt').forEach(a => { if (S.youtube) a.href = S.youtube; });
  const fl = [];
  if (S.youtube) fl.push(`<a href="${esc(S.youtube)}">YouTube</a>`);
  if (S.linkedin) fl.push(`<a href="${esc(S.linkedin)}">LinkedIn</a>`);
  if (S.github) fl.push(`<a href="${esc(S.github)}">GitHub</a>`);
  if (S.email) fl.push(`<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`);
  $('#flinks').innerHTML = fl.join('');

  // giant headings fill the width they have
  const fit = (el, max, cap) => { el.style.fontSize = '100px'; el.style.fontSize = Math.min(cap, 100 * max / (el.scrollWidth || 1)).toFixed(1) + 'px'; };
  const fitAll = () => {
    const vw = document.documentElement.clientWidth, inner = vw - 2 * Math.max(vw * .05, 16);
    $$('.fit').forEach(el => fit(el, inner, 320)); fit($('#big'), inner, 400);
  };
  fitAll(); addEventListener('resize', fitAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
  $$('.rv').forEach(el => io.observe(el));

  // projects page: filter by area and aspect, kept in the address (?a=mech&s=CAD) so the hero words can link straight in
  const ac = $$('.chip[data-a]'), sc = $$('.chip[data-s]');
  if (ac.length) {
    const cards = [...$$('.card')], none = $('.empty.none'), q = new URLSearchParams(location.search);
    let A = q.get('a') || '', Sx = q.get('s') || '';
    const apply = () => {
      const inArea = cards.filter(c => !A || c.dataset.a.split(' ').includes(A));
      const have = new Set(inArea.flatMap(c => c.dataset.s ? c.dataset.s.split('|') : []));
      if (Sx && !have.has(Sx)) Sx = '';
      sc.forEach(c => { c.hidden = !!c.dataset.s && !have.has(c.dataset.s); c.classList.toggle('on', c.dataset.s === Sx); });
      ac.forEach(c => c.classList.toggle('on', c.dataset.a === A));
      $$('.area-intro').forEach(el => { el.hidden = el.dataset.a !== A; });
      let n = 0;
      cards.forEach(c => { const show = inArea.includes(c) && (!Sx || c.dataset.s.split('|').includes(Sx)); c.hidden = !show; if (show) { c.classList.add('in'); n++; } });
      if (none) none.hidden = n > 0;
      const u = new URLSearchParams(); if (A) u.set('a', A); if (Sx) u.set('s', Sx);
      history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
    };
    ac.forEach(c => c.addEventListener('click', () => { A = c.dataset.a; apply(); }));
    sc.forEach(c => c.addEventListener('click', () => { Sx = c.dataset.s; apply(); }));
    apply();
  }
}
