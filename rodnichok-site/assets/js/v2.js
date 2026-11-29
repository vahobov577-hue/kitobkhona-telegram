/* =========================================================
   Версия 2: 3D-лаборатория вкусов, каталог с заявкой,
   жидкие переходы, языки, звук воды.
   ========================================================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const T = window.T, L = window.LANG;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lenis = () => window.__lenis;
  const tr = (ru, tj, en) => (L === 'tj' ? tj : L === 'en' ? en : ru);
  let ac = null, master = null, soundOn = false;

  /* =========================================================
     ВКУСЫ ДЛЯ 3D-ЛАБОРАТОРИИ
     ========================================================= */
  const FLAVORS = [
    { brand: 'Родничок', line: tr('Питьевая вода', 'Оби нӯшокӣ', 'Drinking water'), name: tr('Горная вода', 'Оби кӯҳӣ', 'Mountain water'),
      desc: tr('Чистая, мягкая, негазированная. Для всей семьи каждый день.', 'Тоза, мулоим, бегаз. Барои тамоми оила ҳар рӯз.', 'Clean, soft and still. For the whole family, every day.'),
      facts: 'lab.facts.water', volume: '0,5 · 1 · 1,5 · 6 L', bg: '#0b3d91', fg: '#eaf6ff', accent: '#7fd8ff', liquid: '#d9f2ff', label: '#1650b8', cap: '#1f5fd0', clear: true, fizz: false },
    { brand: 'Fructo', line: tr('Сок без концентратов', 'Шарбат бе консентрат', 'Not-from-concentrate juice'), name: tr('Абрикос', 'Зардолу', 'Apricot'),
      desc: tr('Солнечный абрикос Согда в каждом глотке. Витамин C и ничего лишнего.', 'Зардолуи офтобии Суғд дар ҳар ҷуръа. Витамини C ва ҳеҷ чизи иловагӣ.', 'Sughd’s sunny apricot in every sip. Vitamin C and nothing extra.'),
      facts: 'lab.facts.fructo', volume: '750 ml', bg: '#f08a1c', fg: '#2b1300', accent: '#fff2d6', liquid: '#f39a2b', label: '#f6b13a', cap: '#1b1b1b', clear: false, fizz: false },
    { brand: 'Fructo', line: tr('Сок без концентратов', 'Шарбат бе консентрат', 'Not-from-concentrate juice'), name: tr('Гранат', 'Анор', 'Pomegranate'),
      desc: tr('Глубокий рубиновый цвет и терпкий вкус спелого граната.', 'Ранги ёқути чуқур ва таъми турши анори пухта.', 'Deep ruby colour and the tart taste of ripe pomegranate.'),
      facts: 'lab.facts.fructo', volume: '750 ml', bg: '#5c0a1f', fg: '#ffe9ee', accent: '#ff8fa8', liquid: '#8e1230', label: '#3fae49', cap: '#1b1b1b', clear: false, fizz: false },
    { brand: 'Вкус детства', line: tr('Сильногазированный лимонад', 'Лимонади сергаз', 'Sparkling lemonade'), name: tr('Мохито', 'Мохито', 'Mojito'),
      desc: tr('Лайм, мята и миллион пузырьков. Освежает в самый жаркий день.', 'Лимӯ, наъно ва миллион ҳубоб. Дар рӯзи гармтарин тароват мебахшад.', 'Lime, mint and a million bubbles. Refreshing on the hottest day.'),
      facts: 'lab.facts.lemon', volume: '1 L', bg: '#2f7a2a', fg: '#f4ffe6', accent: '#d9f56b', liquid: '#d6ec7a', label: '#2b8a3e', cap: '#c9a227', clear: true, fizz: true },
    { brand: 'VD', line: tr('Лимонад «Вкус детства»', 'Лимонади «Вкус детства»', '“Taste of Childhood” lemonade'), name: tr('Апельсин', 'Афлесун', 'Orange'),
      desc: tr('Яркий цитрус, искристый газ и дерзкий чёрный дизайн.', 'Ситруси дурахшон, гази ҷилодор ва тарроҳии сиёҳи ҷасур.', 'Bright citrus, lively fizz and a bold black design.'),
      facts: 'lab.facts.vd', volume: '0,5 L', bg: '#141416', fg: '#f4f4f4', accent: '#ffb02e', liquid: '#ffb000', label: '#111111', cap: '#111111', clear: true, fizz: true },
    { brand: 'Солнечная долина', line: tr('Нектар в кувшине', 'Нектар дар кӯза', 'Nectar in a jug'), name: tr('Вишня', 'Олуболу', 'Cherry'),
      desc: tr('Насыщенная вишня в фирменном стеклянном кувшине с ручкой.', 'Олуболуи серғализ дар кӯзаи шишагии дастадор.', 'Rich cherry in the signature glass jug with a handle.'),
      facts: 'lab.facts.dolina', volume: '1 L', bg: '#3a0d22', fg: '#ffeef4', accent: '#ffcf4d', liquid: '#7a0f2e', label: '#1f7a3a', cap: '#c9a227', clear: false, fizz: false }
  ];

  const lab = $('.lab');
  const listEl = $('.lab__list');
  FLAVORS.forEach((f, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button style="--c:${f.liquid}" data-i="${i}"><i></i><span><small>${f.brand}</small>${f.name}</span></button>`;
    listEl.appendChild(li);
  });
  const btns = $$('button', listEl);
  let active = -1, api = null;

  function showFlavor(i, instant) {
    if (i === active) return;
    const f = FLAVORS[i]; active = i;
    btns.forEach((b, k) => b.classList.toggle('is-active', k === i));
    $('.lab__count b').textContent = String(i + 1).padStart(2, '0');
    lab.style.setProperty('--fg', f.fg); lab.style.setProperty('--accent', f.accent);
    if (!api) lab.style.background = f.bg;
    const info = $('.lab__info');
    const fill = () => {
      $('.lab__line').textContent = f.line;
      const nm = $('.lab__name');
      nm.innerHTML = f.name.split(' ').map(w => `<span class="wd">${[...w].map(c => `<span class="ch">${c}</span>`).join('')}</span>`).join(' ');
      // размер подбирается так, чтобы самое длинное слово влезло в колонку
      const longest = Math.max(...f.name.split(' ').map(w => w.length));
      const colW = info.clientWidth || innerWidth * .45;
      nm.style.fontSize = Math.max(34, Math.min(innerWidth * (innerWidth < 900 ? .12 : .075), 120, colW / (longest * .98))) + 'px';
      $('.lab__desc').textContent = f.desc;
      $('.lab__facts').innerHTML = T(f.facts).map(x => `<li>${x}</li>`).join('');
    };
    if (instant || reduce) fill();
    else {
      gsap.timeline()
        .to(info.children, { y: -30, opacity: 0, duration: .3, stagger: .03, ease: 'power2.in' })
        .add(fill)
        .fromTo(info.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .06, ease: 'expo.out' })
        .from('.lab__name .ch', { yPercent: 110, rotate: 8, duration: .8, stagger: .03, ease: 'back.out(1.7)' }, '<');
    }
    api?.setFlavor(f, instant);
    chime(i);
  }
  showFlavor(0, true);

  // ленивая загрузка Three.js: только когда раздел близко
  let loading = false;
  const loadThree = () => {
    if (loading) return; loading = true;
    if (window.THREE) { start3D(); return; }
    const s = document.createElement('script'); s.src = 'assets/vendor/three.min.js';
    s.onload = start3D;
    s.onerror = () => lab.classList.add('no-3d');
    document.body.appendChild(s);
  };
  function start3D() {
      try {
        api = window.createLab3D($('.lab__canvas'), { logo: 'assets/img/logo-white.png', bg: FLAVORS[active].bg });
        api.setFlavor(FLAVORS[active], true);
        lab.classList.add('is-3d');
      } catch (e) { console.warn('3D недоступно', e); lab.classList.add('no-3d'); }
  }
  new IntersectionObserver(([e]) => e.isIntersecting && loadThree(), { rootMargin: '150% 0px' }).observe(lab);

  // прокрутка листает вкусы (раздел закреплён)
  let labST = null;
  if (!reduce) {
    labST = ScrollTrigger.create({
      trigger: lab, start: 'top top', end: () => '+=' + innerHeight * 4, pin: true, refreshPriority: 10,
      onUpdate: s => {
        showFlavor(Math.round(s.progress * (FLAVORS.length - 1)));
        api?.setScroll(s.progress);
        gsap.set('.lab__progress', { scaleY: s.progress });
      }
    });
  }
  // мягкая «доводка» к ближайшему вкусу, когда прокрутка остановилась
  let snapT = 0;
  const snapStops = () => FLAVORS.map((_, i) => labST.start + (labST.end - labST.start) * i / (FLAVORS.length - 1));
  if (labST) addEventListener('scroll', () => {
    clearTimeout(snapT);
    snapT = setTimeout(() => {
      const y = scrollY, ln = lenis();
      if (!ln || y <= labST.start + 2 || y >= labST.end - 2) return;
      const stop = snapStops().reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a));
      if (Math.abs(stop - y) > 4) ln.scrollTo(stop, { duration: .8 });
    }, 220);
  }, { passive: true });
  btns.forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i;
    if (labST && lenis()) lenis().scrollTo(labST.start + (labST.end - labST.start) * i / (FLAVORS.length - 1), { duration: 1.2 });
    else showFlavor(i);
    api?.nudge(.25);
  }));
  $('.lab__canvas').dataset.cursor = T('cur.drag');

  /* =========================================================
     КАТАЛОГ
     ========================================================= */
  const CATS = ['all', 'water', 'juice', 'lemonade', 'nectar', 'cans'];
  const C = (id, cat, ru, tj, en, vol, color, shape) => ({ id, cat, name: tr(ru, tj, en), vol, color, shape });
  const ITEMS = [
    C('w05', 'water', 'Родничок', 'Родничок', 'Rodnichok', '0,5 л', '#cfeeff', 'pet'),
    C('w1', 'water', 'Родничок', 'Родничок', 'Rodnichok', '1 л', '#cfeeff', 'pet'),
    C('w15', 'water', 'Родничок', 'Родничок', 'Rodnichok', '1,5 л', '#cfeeff', 'pet'),
    C('w6', 'water', 'Родничок', 'Родничок', 'Rodnichok', '6 л', '#cfeeff', 'big'),
    C('ws', 'water', 'Родничок Спорт', 'Родничок Спорт', 'Rodnichok Sport', '0,33 л', '#cfeeff', 'sport'),
    C('wsa', 'water', 'Спорт-Актив', 'Спорт-Актив', 'Sport-Active', '1 л', '#cfeeff', 'sport'),
    C('fg', 'juice', 'Fructo Гранат', 'Fructo Анор', 'Fructo Pomegranate', '750 мл', '#8e1230', 'juice'),
    C('fp', 'juice', 'Fructo Персик', 'Fructo Шафтолу', 'Fructo Peach', '750 мл', '#f6a04d', 'juice'),
    C('fa', 'juice', 'Fructo Абрикос', 'Fructo Зардолу', 'Fructo Apricot', '750 мл', '#f39a2b', 'juice'),
    C('fm', 'juice', 'Fructo Мультифрукт', 'Fructo Мултимева', 'Fructo Multifruit', '750 мл', '#ef7d2a', 'juice'),
    C('lmk', 'lemonade', 'Вкус детства Мохито-клубника', 'Вкус детства Мохито-кулфинай', 'Vkus Detstva Mojito-strawberry', '1 л', '#ff7b86', 'lemon'),
    C('lya', 'lemonade', 'Вкус детства Яблоко', 'Вкус детства Себ', 'Vkus Detstva Apple', '1 л', '#6cc531', 'lemon'),
    C('lmo', 'lemonade', 'Вкус детства Мохито', 'Вкус детства Мохито', 'Vkus Detstva Mojito', '1 л', '#d6ec7a', 'lemon'),
    C('lap', 'lemonade', 'Вкус детства Апельсин', 'Вкус детства Афлесун', 'Vkus Detstva Orange', '1 л', '#ffb000', 'lemon'),
    C('lgr', 'lemonade', 'Вкус детства Гранат', 'Вкус детства Анор', 'Vkus Detstva Pomegranate', '1 л', '#b3122f', 'lemon'),
    C('vmk', 'lemonade', 'VD Мохито клубничный', 'VD Мохито-кулфинай', 'VD Strawberry mojito', '0,5 л', '#ff6f6f', 'vd'),
    C('vya', 'lemonade', 'VD Яблоко', 'VD Себ', 'VD Apple', '0,5 л', '#5cc22a', 'vd'),
    C('vmo', 'lemonade', 'VD Мохито', 'VD Мохито', 'VD Mojito', '0,5 л', '#d9ec8a', 'vd'),
    C('vap', 'lemonade', 'VD Апельсин', 'VD Афлесун', 'VD Orange', '0,5 л', '#ffb300', 'vd'),
    C('vgr', 'lemonade', 'VD Гранат', 'VD Анор', 'VD Pomegranate', '0,5 л', '#a3122e', 'vd'),
    C('vgu', 'lemonade', 'VD Груша', 'VD Нок', 'VD Pear', '0,5 л', '#d6b24a', 'vd'),
    C('dya', 'nectar', 'Солнечная долина Яблоко', 'Солнечная долина Себ', 'Solnechnaya Dolina Apple', '1 л', '#e3a03a', 'jug'),
    C('dgr', 'nectar', 'Солнечная долина Гранат', 'Солнечная долина Анор', 'Solnechnaya Dolina Pomegranate', '1 л', '#6a0f2c', 'jug'),
    C('dmf', 'nectar', 'Солнечная долина Мультифрукт', 'Солнечная долина Мултимева', 'Solnechnaya Dolina Multifruit', '1 л', '#f08a1c', 'jug'),
    C('dbk', 'nectar', 'Солнечная долина Банан-клубника', 'Солнечная долина Банан-кулфинай', 'Solnechnaya Dolina Banana-strawberry', '1 л', '#d9485d', 'jug'),
    C('dab', 'nectar', 'Солнечная долина Абрикос', 'Солнечная долина Зардолу', 'Solnechnaya Dolina Apricot', '1 л', '#f39a2b', 'jug'),
    C('dvi', 'nectar', 'Солнечная долина Вишня', 'Солнечная долина Олуболу', 'Solnechnaya Dolina Cherry', '1 л', '#6d0f2a', 'jug'),
    C('dpe', 'nectar', 'Солнечная долина Персик', 'Солнечная долина Шафтолу', 'Solnechnaya Dolina Peach', '1 л', '#f4a24f', 'jug'),
    C('kad', 'cans', 'Аджика жгучая', 'Аҷикаи тунд', 'Hot adjika', '0,5 л', '#c62b1c', 'jar'),
    C('ktk', 'cans', 'Томаты черри и корнишоны', 'Помидори черри ва бодиринг', 'Cherry tomatoes & gherkins', '0,72 л', '#d84a2f', 'jar'),
    C('kkr', 'cans', 'Корнишоны маринованные', 'Бодиринги хурди маринадӣ', 'Pickled gherkins', '0,72 л', '#5f8f2f', 'jar'),
    C('kas', 'cans', 'Ассорти', 'Ассорти', 'Assorted vegetables', '1 л', '#d9622b', 'jar'),
    C('kog', 'cans', 'Огурцы маринованные', 'Бодиринги маринадӣ', 'Pickled cucumbers', '1 л', '#6f9a35', 'jar'),
    C('kps', 'cans', 'Помидоры в собственном соку', 'Помидор дар шарбати худ', 'Tomatoes in own juice', '3 л', '#d8382a', 'jar'),
    C('kpm', 'cans', 'Помидоры маринованные', 'Помидори маринадӣ', 'Pickled tomatoes', '3 л', '#e0402f', 'jar'),
    C('kasc', 'cans', 'Ассорти в соку', 'Ассорти дар шарбат', 'Assorted in tomato juice', '3 л', '#cf3b28', 'jar')
  ];
  if (L === 'en') ITEMS.forEach(it => (it.vol = it.vol.replace(' л', ' L').replace(' мл', ' ml').replace(',', '.')));
  if (L === 'tj') ITEMS.forEach(it => (it.vol = it.vol.replace(' мл', ' мл')));

  // силуэты тары: вода, спорт, большая бутыль, сок, лимонад, VD, кувшин, банка
  const SHAPES = {
    pet: 'M42 6h16v10c0 4 12 8 12 20v62c0 5-4 8-8 8H38c-4 0-8-3-8-8V36c0-12 12-16 12-20z',
    sport: 'M40 4h20v14c0 3 14 6 14 18v60c0 6-4 9-9 9H35c-5 0-9-3-9-9V36c0-12 14-15 14-18z',
    big: 'M40 6h20v8c10 2 24 8 24 20v64c0 5-4 8-8 8H24c-4 0-8-3-8-8V34c0-12 14-18 24-20z',
    juice: 'M41 4h18v12c0 4 8 6 8 16v8c0 6-6 10-6 18s6 10 6 18v22c0 5-4 8-8 8H41c-4 0-8-3-8-8V76c0-8 6-10 6-18s-6-12-6-18v-8c0-10 8-12 8-16z',
    lemon: 'M43 4h14v14c0 6 16 18 16 40v42c0 5-4 8-8 8H35c-4 0-8-3-8-8V58c0-22 16-34 16-40z',
    vd: 'M43 4h14v16c0 8 12 16 12 30v8c0 6-4 8-4 14s4 8 4 14v14c0 5-4 8-8 8H39c-4 0-8-3-8-8V86c0-6 4-8 4-14s-4-8-4-14v-8c0-14 12-22 12-30z',
    jug: 'M40 4h18v10c0 6 12 14 12 34v50c0 5-4 8-8 8H34c-4 0-8-3-8-8V48c0-20 14-28 14-34zM70 30c12 0 14 6 14 14s-4 16-14 18',
    jar: 'M28 8h44v10c6 2 10 8 10 16v62c0 6-4 10-10 10H28c-6 0-10-4-10-10V34c0-8 4-14 10-16z'
  };

  const filtersEl = $('.filters'), grid = $('.grid');
  CATS.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'filter' + (i ? '' : ' is-active'); b.dataset.cat = c;
    const n = c === 'all' ? ITEMS.length : ITEMS.filter(x => x.cat === c).length;
    b.innerHTML = `${T('ct.' + c)}<sup>${n}</sup>`;
    filtersEl.appendChild(b);
  });

  ITEMS.forEach(it => {
    const card = document.createElement('article');
    card.className = 'card'; card.dataset.cat = it.cat; card.dataset.id = it.id;
    card.style.setProperty('--c', it.color);
    const shape = SHAPES[it.shape];
    card.innerHTML = `
      <div class="card__art">
        <svg viewBox="0 0 100 110" aria-hidden="true">
          <defs><clipPath id="cp-${it.id}"><path d="${shape}"/></clipPath></defs>
          <g clip-path="url(#cp-${it.id})">
            <rect width="100" height="110" fill="rgba(255,255,255,.35)"/>
            <path class="card__liquid" d="M-100 40 q12 -6 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V120 H-100Z" fill="${it.color}"/>
            <rect x="0" y="52" width="100" height="22" fill="rgba(255,255,255,.55)"/>
          </g>
          <path d="${shape}" fill="none" stroke="rgba(6,32,74,.55)" stroke-width="1.6"/>
        </svg>
      </div>
      <div class="card__body">
        <p class="card__vol">${it.vol}</p>
        <h3 class="card__name">${it.name}</h3>
      </div>
      <div class="card__qty"><button class="q-minus" aria-label="−">−</button><b>0</b><button class="q-plus" aria-label="+">+</button></div>
      <button class="card__add" data-cursor="${T('cur.add')}"><span>+</span> ${T('ct.add')}</button>`;
    grid.appendChild(card);
  });

  // фильтры с FLIP-анимацией
  gsap.registerPlugin(Flip);
  filtersEl.addEventListener('click', e => {
    const b = e.target.closest('.filter'); if (!b) return;
    $$('.filter', filtersEl).forEach(x => x.classList.toggle('is-active', x === b));
    const cat = b.dataset.cat;
    const cards = $$('.card', grid);
    const state = Flip.getState(cards);
    cards.forEach(c => c.classList.toggle('is-hidden', cat !== 'all' && c.dataset.cat !== cat));
    Flip.from(state, {
      duration: reduce ? 0 : .7, ease: 'power3.inOut', absolute: true, stagger: .015,
      onEnter: els => gsap.fromTo(els, { opacity: 0, scale: .6, rotate: -6 }, { opacity: 1, scale: 1, rotate: 0, duration: .6, ease: 'back.out(1.6)' }),
      onLeave: els => gsap.to(els, { opacity: 0, scale: .6, duration: .4 }),
      onComplete: () => ScrollTrigger.refresh()
    });
    pop();
  });

  if (!reduce) {
    gsap.from('.filter', { y: 30, opacity: 0, stagger: .05, duration: .8, ease: 'expo.out', scrollTrigger: { trigger: filtersEl, start: 'top 85%' } });
    ScrollTrigger.batch('.card', {
      start: 'top 92%', once: true,
      onEnter: b => gsap.from(b, { y: 70, opacity: 0, rotate: 3, stagger: .05, duration: 1, ease: 'expo.out' })
    });
  }

  /* =========================================================
     ЗАЯВКА
     ========================================================= */
  const order = new Map();
  try { JSON.parse(localStorage.getItem('rodnichok-order') || '[]').forEach(([k, v]) => ITEMS.some(i => i.id === k) && order.set(k, v)); } catch (e) {}
  const orderEl = $('.order'), panel = $('.order__panel'), list = $('.order__list');
  const nameIn = $('.order__name'), cityIn = $('.order__city');
  try { nameIn.value = localStorage.getItem('rodnichok-name') || ''; cityIn.value = localStorage.getItem('rodnichok-city') || ''; } catch (e) {}

  function setQty(id, q, fromEl) {
    const prev = order.get(id) || 0;
    q = Math.max(0, Math.min(999, q));
    q ? order.set(id, q) : order.delete(id);
    if (q > prev && fromEl) flyToBar(fromEl, ITEMS.find(i => i.id === id).color);
    render();
  }

  function render() {
    let total = 0;
    order.forEach(v => (total += v));
    $$('.card', grid).forEach(c => {
      const q = order.get(c.dataset.id) || 0;
      c.classList.toggle('in-order', q > 0);
      $('.card__qty b', c).textContent = q;
    });
    const cnt = $('.order__count');
    if (cnt.textContent !== String(order.size)) {
      cnt.textContent = order.size;
      if (!reduce) gsap.fromTo('.order__drop', { scale: 1.35 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.4)' });
    }
    orderEl.classList.toggle('is-on', order.size > 0);
    if (!order.size) orderEl.classList.remove('is-open');
    list.innerHTML = order.size ? '' : `<li class="order__empty">${T('or.empty')}</li>`;
    order.forEach((q, id) => {
      const it = ITEMS.find(i => i.id === id);
      const li = document.createElement('li');
      li.innerHTML = `<i style="background:${it.color}"></i><span>${it.name}<small>${it.vol}</small></span>
        <div class="card__qty"><button data-id="${id}" data-d="-1">−</button><b>${q}</b><button data-id="${id}" data-d="1">+</button></div>`;
      list.appendChild(li);
    });
    try { localStorage.setItem('rodnichok-order', JSON.stringify([...order])); } catch (e) {}
    updateLink();
  }

  function updateLink() {
    const lines = [T('or.msg'), ''];
    let n = 1;
    order.forEach((q, id) => { const it = ITEMS.find(i => i.id === id); lines.push(`${n++}. ${it.name}, ${it.vol} — ${q} ${T('or.pcs')}`); });
    if (nameIn.value.trim()) lines.push('', `${T('or.from')}: ${nameIn.value.trim()}`);
    if (cityIn.value.trim()) lines.push(`${T('or.citym')}: ${cityIn.value.trim()}`);
    $('.order__send').href = 'https://wa.me/992928420088?text=' + encodeURIComponent(lines.join('\n'));
  }
  [nameIn, cityIn].forEach(inp => inp.addEventListener('input', () => {
    try { localStorage.setItem('rodnichok-name', nameIn.value); localStorage.setItem('rodnichok-city', cityIn.value); } catch (e) {}
    updateLink();
  }));

  grid.addEventListener('click', e => {
    const card = e.target.closest('.card'); if (!card) return;
    const id = card.dataset.id, q = order.get(id) || 0;
    if (e.target.closest('.card__add')) { setQty(id, q + 1, $('.card__art', card)); pop(1.4); }
    else if (e.target.closest('.q-plus')) { setQty(id, q + 1, $('.card__art', card)); pop(1.2); }
    else if (e.target.closest('.q-minus')) { setQty(id, q - 1); pop(.8); }
  });
  list.addEventListener('click', e => {
    const b = e.target.closest('button[data-id]'); if (!b) return;
    setQty(b.dataset.id, (order.get(b.dataset.id) || 0) + +b.dataset.d); pop(1);
  });
  $('.order__bar').addEventListener('click', () => { orderEl.classList.toggle('is-open'); pop(.9); });
  $('.order__close').addEventListener('click', () => orderEl.classList.remove('is-open'));
  render();

  // капля летит из карточки в заявку
  function flyToBar(fromEl, color) {
    if (reduce) return;
    const a = fromEl.getBoundingClientRect(), b = $('.order__drop').getBoundingClientRect();
    const d = document.createElement('div'); d.className = 'fly-drop'; d.style.background = color;
    document.body.appendChild(d);
    const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2;
    const x1 = (b.width ? b.left + b.width / 2 : innerWidth / 2), y1 = (b.height ? b.top + b.height / 2 : innerHeight - 40);
    const o = { t: 0 };
    gsap.to(o, {
      t: 1, duration: .9, ease: 'power2.in',
      onUpdate: () => {
        const t = o.t, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * 180;
        gsap.set(d, { x, y, scale: 1 - t * .5, rotate: t * 360 });
      },
      onComplete: () => d.remove()
    });
  }

  /* =========================================================
     ЖИДКИЙ ПЕРЕХОД МЕЖДУ РАЗДЕЛАМИ
     ========================================================= */
  const wipe = $('.wipe'), wpath = $('.wipe__path');
  const coverPath = (t, a) => { const y = 100 - t * 120; return `M0 100 V${y} Q25 ${y - a} 50 ${y} T100 ${y} V100 Z`; };
  const revealPath = (t, a) => { const y = 100 - t * 120; return `M0 0 H100 V${y} Q75 ${y + a} 50 ${y} T0 ${y} Z`; };
  let busy = false;
  window.liquidGo = (target, after) => {
    const ln = lenis();
    if (reduce || !ln) { if (target) document.querySelector(target)?.scrollIntoView(); after?.(); return; }
    if (busy) return; busy = true;
    const o = { t: 0 };
    wipe.classList.add('is-on');
    gsap.timeline({ onComplete: () => { wipe.classList.remove('is-on'); busy = false; } })
      .to(o, { t: 1, duration: .65, ease: 'power3.in', onUpdate: () => wpath.setAttribute('d', coverPath(o.t, 14 * Math.sin(o.t * Math.PI))) })
      .fromTo('.wipe__logo', { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .35, ease: 'back.out(2)' }, '-=.2')
      .add(() => { if (after) after(); else if (target) ln.scrollTo(target, { immediate: true, force: true }); o.t = 0; })
      .to('.wipe__logo', { scale: 1.2, opacity: 0, duration: .3, ease: 'power2.in' }, '+=.15')
      .to(o, { t: 1, duration: .7, ease: 'power3.out', onUpdate: () => wpath.setAttribute('d', revealPath(o.t, 14 * Math.sin(o.t * Math.PI))) }, '<');
    pop(.7);
  };

  /* =========================================================
     ЯЗЫКИ
     ========================================================= */
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === L) return;
    window.liquidGo(null, () => window.setLang(b.dataset.lang));
  }));

  /* =========================================================
     ЗВУК: журчание ручья + «бульк» на кликах (Web Audio)
     ========================================================= */
  const soundBtn = $('.sound');
  function initAudio() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
    // коричневый шум → полосовые фильтры с плавающей частотой = журчание
    const len = ac.sampleRate * 3, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = last * 3.2; }
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
    [[500, .9], [1200, .5], [2600, .25]].forEach(([f, g], k) => {
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 1.2;
      const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = .13 + k * .07; lg.gain.value = f * .35;
      lfo.connect(lg); lg.connect(bp.frequency); lfo.start();
      const gn = ac.createGain(); gn.gain.value = g;
      src.connect(bp); bp.connect(gn); gn.connect(master);
    });
    src.start();
  }
  function pop(pitch = 1) {
    if (!soundOn || !ac) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = 'sine';
    o.frequency.setValueAtTime(380 * pitch, t); o.frequency.exponentialRampToValueAtTime(1400 * pitch, t + .08);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .14);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .16);
  }
  function chime(i) { if (active >= 0) pop(.8 + i * .12); }
  soundBtn.addEventListener('click', () => {
    if (!ac) initAudio();
    soundOn = !soundOn;
    ac.resume();
    master.gain.cancelScheduledValues(ac.currentTime);
    master.gain.linearRampToValueAtTime(soundOn ? .22 : 0, ac.currentTime + .8);
    soundBtn.setAttribute('aria-pressed', soundOn);
    soundBtn.classList.toggle('is-on', soundOn);
    pop(1.3);
  });
  document.addEventListener('click', e => { if (e.target.closest('a, .filter, .lab__list button')) pop(1); });

  /* ---------- эффекты для кнопок, созданных здесь ---------- */
  $$('.order .btn-liquid').forEach(b => {
    const set = e => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px'); };
    b.addEventListener('pointerenter', set); b.addEventListener('pointerleave', set);
  });
  if (fine && !reduce) {
    $$('.card').forEach(c => {
      const rx = gsap.quickTo(c, 'rotationX', { duration: .5, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: .5, ease: 'power3' });
      gsap.set(c, { transformPerspective: 800 });
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); rx(((e.clientY - r.top) / r.height - .5) * -10); ry(((e.clientX - r.left) / r.width - .5) * 10); });
      c.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }

  ScrollTrigger.sort();
  ScrollTrigger.refresh();
})();
