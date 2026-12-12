(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = v => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = v => 'R$ ' + brl(v);
  const norm = s => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const esc = s => (s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MENU = window.MENU;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- intro ---------- */
  const hideIntro = () => $('#intro').classList.add('done');
  addEventListener('load', () => setTimeout(hideIntro, 700));
  setTimeout(hideIntro, 2600);

  /* ---------- mosaic ---------- */
  const tileShape = ['big', '', '', 'wide', '', '', '', '', ''];
  $('#mosaic').innerHTML = MENU.map((s, i) => {
    const count = s.groups.reduce((a, g) => a + g.items.length, 0);
    const img = s.hideImg ? '' : `<img src="${s.img}" alt="" loading="lazy">`;
    return `<a class="tile ${tileShape[i] || ''} ${s.hideImg ? 'plain' : ''}" href="#${s.id}">${img}<span><b>${s.nav}</b><small>${count} opções</small></span></a>`;
  }).join('');

  /* ---------- sections ---------- */
  let uid = 0;
  const ITEMS = {}; // id -> {name, price}

  const addBtn = (id, price, label) => `
    <span class="add">
      <span>${label ? `<span class="lbl">${label}</span>` : ''}<span class="price"><small>R$</small>${brl(price)}</span></span>
    </span>`;

  const itemHTML = (it, g, s) => {
    const badges = (it.star ? '<span class="badge">Da casa</span>' : '') + (it.hot ? '<span class="badge hot">Premium</span>' : '');
    const search = norm([it.n, it.d, it.w, g.title, s.title].join(' '));
    if (s.wine) {
      const id = 'i' + (uid++);
      ITEMS[id] = { name: it.n, price: it.p, unit: it.w };
      return `<div class="item wine" data-s="${esc(search)}">
        <div><div class="item-name">${esc(it.n)} ${badges}</div>
        <div class="wine-maker"><span class="flag ${it.c}"></span>${esc(it.w)}</div></div>
        ${addBtn(id, it.p)}
        <p class="item-desc" style="grid-column:1/-1">${esc(it.d)}</p>
        ${it.h ? `<p class="harm"><b>Harmoniza com</b>${esc(it.h)}</p>` : ''}
      </div>`;
    }
    if (it.ps) {
      const chips = it.ps.map((p, k) => {
        if (p == null) return '';
        const id = 'i' + (uid++);
        const lbl = g.cols[k].split(' ·')[0].replace('*', '');
        ITEMS[id] = { name: it.n, price: p, unit: lbl };
        return addBtn(id, p, lbl);
      }).join('');
      return `<div class="item" data-s="${esc(search)}">
        <div class="item-name">${esc(it.n)} ${badges}</div>
        ${it.d ? `<p class="item-desc">${esc(it.d)}</p>` : ''}
        <div class="multi">${chips}</div>
      </div>`;
    }
    const id = 'i' + (uid++);
    ITEMS[id] = { name: it.n, price: it.p, unit: it.d && it.d.length < 30 ? it.d : '' };
    return `<div class="item ${it.extra ? 'extra' : ''}" data-s="${esc(search)}">
      <div class="item-name">${esc(it.n)} ${badges}</div>
      ${addBtn(id, it.p)}
      ${it.d ? `<p class="item-desc">${esc(it.d)}</p>` : ''}
    </div>`;
  };

  const groupHTML = (g, s) => `
    <div class="group">
      ${g.title ? `<div class="group-head"><h3>${esc(g.title)}</h3></div>` : ''}
      ${g.note ? `<p class="group-note">${esc(g.note)}</p>` : ''}
      ${g.items.map(it => itemHTML(it, g, s)).join('')}
    </div>`;

  $('#menu').innerHTML = MENU.map(s => {
    const count = s.groups.reduce((a, g) => a + g.items.length, 0);
    const hasSide = !!s.side;
    const left = s.groups.map(g => groupHTML(g, s)).join('');
    const banner = s.hideImg
      ? `<div class="banner noimg"><div class="banner-text"><span class="script">${s.script}</span><h2 class="sec-title">${s.title}</h2><p class="sec-count">${count} itens</p></div></div>`
      : `<div class="banner"><img src="${s.img}" alt="${esc(s.title)}" loading="lazy"><div class="banner-text"><span class="script">${s.script}</span><h2 class="sec-title">${s.title}</h2><p class="sec-count">${count} itens</p></div></div>`;
    return `<section class="sec" id="${s.id}" data-title="${esc(s.title)}">
      ${banner}
      <div class="sec-body ${hasSide ? 'two' : ''}">
        <div>${hasSide ? `<div class="inline-img"><img src="${s.side}" alt="" loading="lazy"></div>` : ''}${left}</div>
        ${hasSide ? `<div class="side-img"><img src="${s.side}" alt="" loading="lazy"></div>` : ''}
      </div>
    </section>`;
  }).join('');

  /* ---------- chips / scrollspy ---------- */
  const chips = $('#chips');
  chips.innerHTML = `<a class="chip" href="#agenda" data-id="agenda">Agenda</a>` + MENU.map(s => `<a class="chip" href="#${s.id}" data-id="${s.id}">${s.nav}</a>`).join('');
  const setActive = id => {
    $$('.chip', chips).forEach(c => {
      const on = c.dataset.id === id;
      if (on && !c.classList.contains('on')) {
        chips.scrollTo({ left: c.offsetLeft - chips.clientWidth / 2 + c.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
      }
      c.classList.toggle('on', on);
    });
  };
  /* scrollspy sem medir nada no scroll: IntersectionObserver */
  const spyTargets = [$('#agenda'), ...$$('.sec')];
  const visible = new Set();
  let lastSpy;
  const onSpy = () => {
    let cur = null;
    for (const el of spyTargets) if (visible.has(el) && !el.hidden) { cur = el.id; }
    if (cur && cur !== lastSpy) { lastSpy = cur; setActive(cur); }
  };
  const spyIO = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target));
    onSpy();
  }, { rootMargin: '-35% 0px -60% 0px' });
  spyTargets.forEach(el => spyIO.observe(el));

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal, .item').forEach(el => io.observe(el));

  /* ---------- hero fade ----------
     Navegador com scroll-driven animations (Safari 26+, Chrome): tudo em CSS, zero JS.
     Fallback: só opacity num rAF (barato, sem medir layout). */
  const cssScroll = window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()');
  if (!cssScroll && !reduce) {
    const hero = $('.hero-inner');
    let ticking = false, vh = innerHeight;
    addEventListener('resize', () => { vh = innerHeight; }, { passive: true });
    const frame = () => {
      ticking = false;
      const y = scrollY;
      if (y > vh) return;
      const k = Math.min(1, y / (vh * 0.7));
      hero.style.opacity = 1 - k;
      hero.style.transform = `translate3d(0,${-k * 60}px,0)`;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  }

  /* ---------- pointer glow + tilt ---------- */
  const glow = $('.glow');
  if (matchMedia('(hover:hover)').matches && !reduce) {
    addEventListener('pointermove', e => { glow.style.transform = `translate(${e.clientX - 260}px,${e.clientY - 260}px)`; }, { passive: true });
    glow.style.left = glow.style.top = '0';
    $$('.tilt').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- search ---------- */
  const nav = $('.catnav'), input = $('#search');
  const openSearch = () => {
    nav.classList.add('searching');
    const top = nav.getBoundingClientRect().top + scrollY;
    if (scrollY < top) scrollTo({ top, behavior: 'smooth' });
    setTimeout(() => input.focus(), 50);
  };
  const closeSearch = () => { input.value = ''; runSearch(); nav.classList.remove('searching'); };
  $('#searchBtn').onclick = () => nav.classList.contains('searching') ? closeSearch() : openSearch();
  $('#searchClose').onclick = closeSearch;
  const runSearch = () => {
    const q = norm(input.value.trim());
    document.body.classList.toggle('searching-mode', !!q);
    if (q) scrollTo({ top: document.querySelector('main').offsetTop - 1 });
    let any = false;
    $$('.sec').forEach(sec => {
      let secHit = false;
      $$('.group', sec).forEach(g => {
        let gh = false;
        $$('.item', g).forEach(it => {
          const hit = !q || it.dataset.s.includes(q);
          it.hidden = !hit; if (hit) { gh = true; it.classList.add('in'); }
        });
        g.hidden = !gh; if (gh) secHit = true;
      });
      sec.hidden = !secHit; if (secHit) any = true;
    });
    $('#empty').hidden = any;
    onSpy();
  };
  input.addEventListener('input', runSearch);
  input.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

  /* ---------- rodizio modal ---------- */
  const modal = $('#modal');
  $('#rodSalg').innerHTML = window.RODIZIO.salgadas.map(n => `<li>${n}</li>`).join('');
  $('#rodDoce').innerHTML = window.RODIZIO.doces.map(n => `<li>${n}</li>`).join('');
  const openModal = () => { modal.classList.add('on'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); };
  const closeModal = () => { modal.classList.remove('on'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); };
  $('#rodizioBtn').onclick = openModal;
  $('#modalClose').onclick = closeModal;
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); } });

})();
