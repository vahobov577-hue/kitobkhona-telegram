/* =========================================================
   Языки: RU (в разметке) · TJ · EN
   Применяется до разбивки текста на буквы, поэтому анимации
   работают на любом языке. Выбор хранится в localStorage.
   ========================================================= */
(() => {
  const D = {
    ru: {
      'cur.sound': 'Звук', 'cur.down': 'Вниз', 'cur.view': 'Смотреть', 'cur.call': 'Позвонить', 'cur.top': 'Наверх', 'cur.drag': 'Крутить', 'cur.add': 'В заявку',
      'ct.all': 'Все', 'ct.water': 'Вода', 'ct.juice': 'Соки', 'ct.lemonade': 'Лимонады', 'ct.nectar': 'Нектары', 'ct.cans': 'Консервация',
      'ct.add': 'В заявку', 'ct.added': 'В заявке',
      'or.empty': 'Пока пусто. Добавьте позиции из каталога.',
      'or.msg': 'Здравствуйте! Хочу сделать заявку на продукцию «Родничок»:', 'or.from': 'От', 'or.citym': 'Город',
      'or.pcs': 'уп.',
      'lab.facts.water': ['Без газа', 'Очищенная', '0,5–6 л'],
      'lab.facts.fructo': ['Без концентратов', 'Витамин C', '750 мл'],
      'lab.facts.lemon': ['Сильногазированный', 'Стекло', 'Хрустальная бутылка'],
      'lab.facts.vd': ['Газированный', 'Стекло', '6 вкусов'],
      'lab.facts.dolina': ['Нектар', 'Кувшин с ручкой', '7 вкусов']
    },
    tj: {
      'loader': 'пур мекунем…',
      'nav.lab': 'Таъмҳо', 'nav.products': 'Хатҳо', 'nav.catalog': 'Каталог', 'nav.awards': 'Мукофотҳо', 'nav.factory': 'Истеҳсолот', 'nav.contact': 'Тамос',
      'hero.kicker': 'ҶДММ «Шарбати Мева» · Палас, Тоҷикистон',
      'hero.lead': 'Покизагии кӯҳсор дар ҳар қатра. Об, шарбат, лимонад ва консерваҳо, ки зери офтоби Тоҷикистон офарида шудаанд.',
      'hero.scroll': 'Варақ занед',
      'rib.a': '<span>Об</span><b>✦</b><span>Шарбат</span><b>✦</b><span>Лимонад</span><b>✦</b><span>Нектар</span><b>✦</b><span>Консерва</span><b>✦</b>',
      'rib.b': '<span>Мева, офтоб ва дигар ҳеҷ чиз</span><b>●</b><span>Сифат худ сухан мегӯяд</span><b>●</b>',
      'man.label': '— Дар бораи мо',
      'man.text': 'Мо обро <span class="pill"><img src="assets/img/water.webp" alt=""></span> мисли чашмаи кӯҳӣ тоза мегирем, ва меваҳоро <span class="pill"><img src="assets/img/fructo.webp" alt=""></span> ки дар офтоби Суғд пухтаанд. Ҳеҷ чизи иловагӣ: <em>бе консентрат</em>, бо ғамхорӣ ба ҳар шиша <span class="pill"><img src="assets/img/vd.webp" alt=""></span> ва ҳар зарф <span class="pill"><img src="assets/img/konservy.webp" alt=""></span> — аз сарчашма то дастархони шумо.',
      'lab.label': '— Озмоишгоҳи таъм', 'lab.hint': 'Шишаро кашед, то онро гардонед', 'lab.loading': '3D бор мешавад…',
      'lines.label': '— Хатҳои мо',
      'l1.sub': 'Оби нӯшокии тозашудаи ошхонагӣ', 'l1.desc': 'Оби бегаз барои тамоми оила: аз шишаи хурд барои варзиш то зарфи шашлитра барои ошхона.',
      'l1.chips': '<li>0,5 л</li><li>1 л</li><li>1,5 л</li><li>6 л</li><li>Спорт</li><li>Спорт-Актив</li>',
      'l2.sub': 'Шарбати мева · 750 мл', 'l2.desc': 'Шарбат бе консентрат, бо витамини C. «Мева, офтоб ва дигар ҳеҷ чиз!» — рост дар сарпӯш навишта шудааст.',
      'l2.chips': '<li>Анор</li><li>Шафтолу</li><li>Зардолу</li><li>Мултимева</li>',
      'l3.sub': 'Лимонади сергаз', 'l3.desc': 'Шишаи булӯрин, ҳубобҳои дурахшон ва ҳамон таъме, ки аз кӯдакӣ дар хотир мондааст.',
      'l3.chips': '<li>Мохито-кулфинай</li><li>Себ</li><li>Мохито</li><li>Афлесун</li><li>Анор</li>',
      'l4.sub': '«Вкус детства» дар шакли нав', 'l4.desc': 'Тарроҳии ҷасур, шишаи қулай ва шаш таъм барои онҳое, ки ҳамеша дар ҳаракатанд.',
      'l4.chips': '<li>Мохито-кулфинай</li><li>Себ</li><li>Мохито</li><li>Афлесун</li><li>Анор</li><li>Нок</li>',
      'l5.sub': 'Шарбат ва нектар дар кӯза', 'l5.desc': 'Ҳафт таъм дар кӯзаи шишагии дастадори шинохта, ки ба дастархон гузоштан мувофиқ аст.',
      'l5.chips': '<li>Себ</li><li>Анор</li><li>Мултимева</li><li>Банан-кулфинай</li><li>Зардолу</li><li>Олуболу</li><li>Шафтолу</li>',
      'l6.title': 'Консерваҳо', 'l6.sub': 'Сабзавот бо дорухатҳои хонагӣ', 'l6.desc': 'Бодиринги хурди тарсак, помидори серҳосил ва аҷикаи тунд, мисли таҳхонаи бибиҷон.',
      'l6.chips': '<li>Аҷикаи тунд</li><li>Помидори черри ва бодиринг</li><li>Бодиринги хурд</li><li>Ассорти</li><li>Бодиринги маринадӣ</li><li>Помидор дар шарбати худ</li>',
      'jr.label': '— Роҳи қатра', 'jr.title': 'Аз сарчашмаи кӯҳӣ<br>то дастархони шумо',
      's1.t': 'Сарчашма', 's1.p': 'Ҳама чиз аз оби тоза оғоз мешавад. Кӯҳҳои Тоҷикистон сарвати асосии мо ҳастанд.',
      's2.t': 'Тозакунӣ', 's2.p': 'Тозакунии бисёрмарҳила обро ба оби нӯшокии ошхонагии «Родничок» табдил медиҳад.',
      's3.t': 'Офтоб ва мева', 's3.p': 'Зардолу, шафтолу, анор ва сабзавот аз водии ҳосилхези Суғд.',
      's4.t': 'Пуркунӣ', 's4.p': 'Об дар ПЭТ, шарбат ва лимонад дар шиша. Ҳар шиша ва зарф зери назорат.',
      's5.t': 'Ба дастархони шумо', 's5.p': 'Аз Палас то мағозаҳои тамоми кишвар: тоза, болаззат ва ҳалол.',
      'st.1': 'хатҳои бренд', 'st.2': 'таъм ва навъи маҳсулот', 'st.3': '«Бренди сол»-и Тоҷикистон', 'st.4': 'шарбати бе консентрат дар Fructo',
      'aw.label': '— Эътироф', 'aw.title': 'Бренди сол.<br>Куллаи шараф.',
      'aw.1': 'Шаҳодатнома барои ҷойи аввал. Вазорати рушди иқтисод ва савдои ҶТ, 2023',
      'aw.2': 'Ҷоми «Brand of the Year 2022» — Куллаи шараф',
      'aw.3': 'Барои саҳм дар рушди саноати хӯроквории вилояти Суғд. Хуҷанд, 2023',
      'fc.label': '— Истеҳсолот', 'fc.title': 'Сохта шуда<br>дар Палас',
      'fc.text': 'Истеҳсолоти худии ҶДММ «Шарбати Мева»: пуркунии об, шарбат ва лимонад, консервакунии сабзавот. Барои дистрибюторҳо, мағозаҳо ва HoReCa кушодаем.',
      'ct.label': '— Каталог барои тиҷорат', 'ct.title': 'Дархостро<br>дар як дақиқа ҷамъ кунед',
      'ct.lead': 'Маҳсулоти лозимиро қайд кунед ва дархост ба WhatsApp-и мо меравад. Менеҷер занг зада, ҳаҷм ва нархҳоро аниқ мекунад.',
      'cn.label': '— Ҳамкорӣ', 'cn.w1': 'Биёед', 'cn.w2': 'рафҳоро', 'cn.w3': 'пур кунем', 'cn.call': 'Занг задан',
      'cn.company': 'Ширкат', 'cn.companyv': 'ҶДММ «Шарбати Мева»', 'cn.brand': 'Бренд', 'cn.brandv': '«Родничок»', 'cn.addr': 'Суроға', 'cn.addrv': 'Палас, Тоҷикистон',
      'or.bar': 'Мавқеъ дар дархост', 'or.open': 'Кушодан', 'or.title': 'Дархости шумо', 'or.name': 'Ном ё ширкат', 'or.city': 'Шаҳр', 'or.send': 'Ба WhatsApp фиристодан',
      'ft.text': 'ҶДММ «Шарбати Мева». Об, шарбат, лимонад ва консерва.',
      'cur.sound': 'Садо', 'cur.down': 'Поён', 'cur.view': 'Дидан', 'cur.call': 'Занг', 'cur.top': 'Боло', 'cur.drag': 'Гардондан', 'cur.add': 'Ба дархост',
      'ct.all': 'Ҳама', 'ct.water': 'Об', 'ct.juice': 'Шарбат', 'ct.lemonade': 'Лимонад', 'ct.nectar': 'Нектар', 'ct.cans': 'Консерва',
      'ct.add': 'Ба дархост', 'ct.added': 'Дар дархост',
      'or.empty': 'Ҳоло холӣ. Аз каталог маҳсулот илова кунед.',
      'or.msg': 'Ассалому алейкум! Мехоҳам ба маҳсулоти «Родничок» дархост диҳам:', 'or.from': 'Аз', 'or.citym': 'Шаҳр', 'or.pcs': 'қуттӣ',
      'lab.facts.water': ['Бегаз', 'Тозашуда', '0,5–6 л'],
      'lab.facts.fructo': ['Бе консентрат', 'Витамини C', '750 мл'],
      'lab.facts.lemon': ['Сергаз', 'Шиша', 'Шишаи булӯрин'],
      'lab.facts.vd': ['Газнок', 'Шиша', '6 таъм'],
      'lab.facts.dolina': ['Нектар', 'Кӯзаи дастадор', '7 таъм']
    },
    en: {
      'loader': 'filling up…',
      'nav.lab': 'Flavours', 'nav.products': 'Lines', 'nav.catalog': 'Catalogue', 'nav.awards': 'Awards', 'nav.factory': 'Production', 'nav.contact': 'Contact',
      'hero.kicker': 'Sharbati Meva LLC · Palas, Tajikistan',
      'hero.lead': 'Mountain purity in every drop. Water, juices, lemonades and preserves made under the Tajik sun.',
      'hero.scroll': 'Scroll',
      'rib.a': '<span>Water</span><b>✦</b><span>Juices</span><b>✦</b><span>Lemonades</span><b>✦</b><span>Nectars</span><b>✦</b><span>Preserves</span><b>✦</b>',
      'rib.b': '<span>Fruit, sun and nothing else</span><b>●</b><span>Quality speaks for itself</span><b>●</b>',
      'man.label': '— About us',
      'man.text': 'We take water <span class="pill"><img src="assets/img/water.webp" alt=""></span> as pure as a mountain spring, and fruit <span class="pill"><img src="assets/img/fructo.webp" alt=""></span> ripened by the Sughd sun. Nothing extra: <em>no concentrates</em>, with care for every bottle <span class="pill"><img src="assets/img/vd.webp" alt=""></span> and every jar <span class="pill"><img src="assets/img/konservy.webp" alt=""></span> — from the source to your table.',
      'lab.label': '— Flavour lab', 'lab.hint': 'Drag the bottle to spin it', 'lab.loading': 'Loading 3D…',
      'lines.label': '— Our lines',
      'l1.sub': 'Purified still table water', 'l1.desc': 'Still water for the whole family: from a compact gym bottle to a six-litre bottle for the kitchen.',
      'l1.chips': '<li>0.5 L</li><li>1 L</li><li>1.5 L</li><li>6 L</li><li>Sport</li><li>Sport-Active</li>',
      'l2.sub': 'Fruit juice · 750 ml', 'l2.desc': 'Not-from-concentrate juice with vitamin C. “Fruit, sun and nothing else!” is printed right on the cap.',
      'l2.chips': '<li>Pomegranate</li><li>Peach</li><li>Apricot</li><li>Multifruit</li>',
      'l3.sub': 'Sparkling lemonade', 'l3.desc': 'Crystal-cut glass, lively bubbles and the very taste people remember from childhood.',
      'l3.chips': '<li>Mojito-strawberry</li><li>Apple</li><li>Mojito</li><li>Orange</li><li>Pomegranate</li>',
      'l4.sub': '“Taste of Childhood”, new format', 'l4.desc': 'Bold design, a handy bottle and six flavours for people on the move.',
      'l4.chips': '<li>Strawberry mojito</li><li>Apple</li><li>Mojito</li><li>Orange</li><li>Pomegranate</li><li>Pear</li>',
      'l5.sub': 'Juices and nectars in jugs', 'l5.desc': 'Seven flavours in the signature glass jug with a handle, made for the table.',
      'l5.chips': '<li>Apple</li><li>Pomegranate</li><li>Multifruit</li><li>Banana-strawberry</li><li>Apricot</li><li>Cherry</li><li>Peach</li>',
      'l6.title': 'Preserves', 'l6.sub': 'Vegetables from home recipes', 'l6.desc': 'Crunchy gherkins, juicy tomatoes and hot adjika, just like from grandma’s cellar.',
      'l6.chips': '<li>Hot adjika</li><li>Cherry tomatoes &amp; gherkins</li><li>Gherkins</li><li>Assorted</li><li>Pickled cucumbers</li><li>Tomatoes in own juice</li>',
      'jr.label': '— Journey of a drop', 'jr.title': 'From a mountain spring<br>to your table',
      's1.t': 'Source', 's1.p': 'It all starts with clean water. The mountains of Tajikistan are our greatest wealth.',
      's2.t': 'Purification', 's2.p': 'Multi-stage purification turns it into Rodnichok drinking table water.',
      's3.t': 'Sun and fruit', 's3.p': 'Apricots, peaches, pomegranates and vegetables from the fertile Sughd valley.',
      's4.t': 'Bottling', 's4.p': 'Water in PET, juices and lemonades in glass. Every bottle and jar is checked.',
      's5.t': 'To your table', 's5.p': 'From Palas to shops across the country: fresh, tasty and honest.',
      'st.1': 'brand lines', 'st.2': 'flavours and products', 'st.3': 'Brand of the Year in Tajikistan', 'st.4': 'not-from-concentrate juice in Fructo',
      'aw.label': '— Recognition', 'aw.title': 'Brand of the Year.<br>Peak of Glory.',
      'aw.1': 'Certificate for first place. Ministry of Economic Development and Trade of Tajikistan, 2023',
      'aw.2': '“Brand of the Year 2022” trophy — Peak of Glory',
      'aw.3': 'For contribution to the food industry of the Sughd region. Khujand, 2023',
      'fc.label': '— Production', 'fc.title': 'Made<br>in Palas',
      'fc.text': 'Sharbati Meva’s own production: bottling water, juices and lemonades, preserving vegetables. Open to distributors, retailers and HoReCa.',
      'ct.label': '— Trade catalogue', 'ct.title': 'Build an order<br>in a minute',
      'ct.lead': 'Tick the products you need and the request goes to our WhatsApp. A manager will call back to confirm volumes and prices.',
      'cn.label': '— Partnership', 'cn.w1': 'Let’s', 'cn.w2': 'fill the', 'cn.w3': 'shelves', 'cn.call': 'Call us',
      'cn.company': 'Company', 'cn.companyv': 'Sharbati Meva LLC', 'cn.brand': 'Brand', 'cn.brandv': 'Rodnichok', 'cn.addr': 'Address', 'cn.addrv': 'Palas, Tajikistan',
      'or.bar': 'Items in your order', 'or.open': 'Open', 'or.title': 'Your order', 'or.name': 'Name or company', 'or.city': 'City', 'or.send': 'Send via WhatsApp',
      'ft.text': 'Sharbati Meva LLC. Water, juices, lemonades and preserves.',
      'cur.sound': 'Sound', 'cur.down': 'Down', 'cur.view': 'View', 'cur.call': 'Call', 'cur.top': 'Top', 'cur.drag': 'Spin', 'cur.add': 'Add',
      'ct.all': 'All', 'ct.water': 'Water', 'ct.juice': 'Juices', 'ct.lemonade': 'Lemonades', 'ct.nectar': 'Nectars', 'ct.cans': 'Preserves',
      'ct.add': 'Add to order', 'ct.added': 'In order',
      'or.empty': 'Nothing here yet. Add products from the catalogue.',
      'or.msg': 'Hello! I would like to order Rodnichok products:', 'or.from': 'From', 'or.citym': 'City', 'or.pcs': 'cases',
      'lab.facts.water': ['Still', 'Purified', '0.5–6 L'],
      'lab.facts.fructo': ['No concentrates', 'Vitamin C', '750 ml'],
      'lab.facts.lemon': ['Sparkling', 'Glass', 'Crystal-cut bottle'],
      'lab.facts.vd': ['Sparkling', 'Glass', '6 flavours'],
      'lab.facts.dolina': ['Nectar', 'Jug with handle', '7 flavours']
    }
  };

  let lang = 'ru';
  try { lang = localStorage.getItem('rodnichok-lang') || 'ru'; } catch (e) {}
  if (lang === 'tg') lang = 'tj';
  if (!D[lang]) lang = 'ru';

  const T = key => (D[lang][key] !== undefined ? D[lang][key] : D.ru[key]);
  window.LANG = lang;
  window.T = T;
  document.documentElement.lang = lang === 'tj' ? 'tg' : lang;

  if (lang !== 'ru') {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = D[lang][el.dataset.i18n];
      if (typeof v === 'string') el.innerHTML = v;
    });
  }
  document.querySelectorAll('[data-cursor-i18n]').forEach(el => { el.dataset.cursor = T(el.dataset.cursorI18n); });
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));

  window.setLang = l => { try { localStorage.setItem('rodnichok-lang', l); sessionStorage.setItem('rodnichok-quick', '1'); } catch (e) {} location.reload(); };
})();
