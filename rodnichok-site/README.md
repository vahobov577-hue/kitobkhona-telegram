# Сайт «Родничок» · ООО «Шарбати Мева» — версия 2

Одностраничный сайт производителя воды, соков, лимонадов и консервации (Палас, Таджикистан, +992 92 842 00 88).
Статический сайт без сборки: работает на любом хостинге (GitHub Pages, Netlify, Cloudflare Pages, Vercel).

- Онлайн (GitHub Pages): https://vahobov577-hue.github.io/kitobkhona-telegram/rodnichok-site/
- Одним файлом: `rodnichok-site.html` (собирается командой `python3 build_single.py`)

## Запуск локально
```bash
cd rodnichok-site
python3 -m http.server 8000   # затем откройте http://localhost:8000
```

## Исследование: что делают лучшие сайты напитков
| Приём | У кого | Как сделано у нас |
|---|---|---|
| 3D-бутылка, которая двигается вместе с прокруткой (Three.js + GSAP + Lenis) | La Revoltosa (2026), PINEA, Bunta Beer, THANDA | **3D-лаборатория вкуса**: стеклянная бутылка на Three.js, 6 вкусов листаются прокруткой |
| Интерактивный продукт сразу, без барьеров | тренды 2026 (F7, Elementor) | Бутылку можно крутить пальцем или мышкой |
| Микро-взаимодействия с явной обратной связью | тренды 2026 (Clutch, Elementor) | Капля летит из карточки в заявку, звук «бульк», счётчик пружинит |
| Кадры, привязанные к прокрутке | More Nutrition (Awwwards, «Сайт дня») | Все сцены управляются ScrollTrigger |
| Горизонтальная прокрутка | Obrigado Coconut Water | Шесть линеек в закреплённой горизонтальной ленте |
| Плавные SVG-анимации | Royal Beverage | Путь капли, жидкие переходы между разделами |
| Курсор с пузырьками | Slosh Seltzer | Курсор-капля с пузырьками, клик даёт всплеск |
| Персонализация и локальность | тренды e-commerce 2026 | Три языка: русский, таджикский, английский |

У производителей Таджикистана и Согда сильных сайтов почти нет. Сайт с 3D, каталогом и онлайн-заявкой выделяет бренд сразу.

## Что нового во второй версии
1. **3D-лаборатория вкуса.** Бутылка построена из LatheGeometry. У неё стекло с отражениями студийного света, жидкость, крышка и этикетка, нарисованная на canvas: логотип, линейка, вкус, объём. Внутри лимонадов поднимаются пузырьки, вокруг бутылки кружат капли. Прокрутка листает 6 вкусов: цвет фона, жидкости и крышки перетекает, этикетка меняется во время оборота. Бутылку можно крутить с инерцией. Three.js (r160) загружается лениво, только когда раздел близко. Если устройство слабое, разрешение снижается само.
2. **Каталог для бизнеса.** 36 позиций с фильтрами (GSAP Flip). У каждой карточки своя рисованная тара (ПЭТ, сок, лимонад, VD, кувшин, банка), и жидкость в ней волнуется.
3. **Онлайн-заявка.** Выбираете позиции и количество, указываете имя и город, затем нажимаете кнопку. Готовое сообщение открывается в WhatsApp на номер компании. Заявка сохраняется в браузере.
4. **Три языка.** Русский, таджикский и английский, включая 3D-этикетки и сообщение заявки.
5. **Жидкие переходы.** При переходе по меню экран заливает волна с логотипом.
6. **Звук воды.** Журчание ручья синтезируется прямо в браузере (Web Audio), а на нажатиях звучит «бульк». По умолчанию звук выключен.

Всё из первой версии осталось: прелоадер с логотипом, который наполняется водой, WebGL-вода в hero, кинетическая типографика, ленты, манифест, горизонтальные линейки, путь капли, одометр, награды веером, раскрытие фото завода, магнитные кнопки, волны в подвале, бутылка-прогресс, поддержка `prefers-reduced-motion`, мобильная версия.

## Стек
GSAP 3.12 (ScrollTrigger, Flip), Lenis, Three.js r160, чистый WebGL-шейдер, Canvas 2D, Web Audio.
Библиотеки лежат в `assets/vendor`, поэтому от CDN сайт не зависит.

## Структура
```
index.html
assets/css/style.css   — основа
assets/css/v2.css      — лаборатория, каталог, заявка, языки
assets/js/i18n.js      — переводы RU / TJ / EN
assets/js/water.js     — WebGL-шейдер воды
assets/js/main.js      — анимации первой версии
assets/js/lab3d.js     — 3D-бутылка (Three.js)
assets/js/v2.js        — вкусы, каталог, заявка, переходы, звук
assets/img/            — фото в WebP, логотип с прозрачным фоном
assets/vendor/         — gsap, ScrollTrigger, Flip, lenis, three
build_single.py        — сборка в один файл
```

## Источники исследования
- La Revoltosa — Awwwards: https://www.awwwards.com/la-revoltosa-rebooting-a-70-year-old-spanish-soda-brand-for-the-scroll-generation.html
- 8 Best Three.js Websites of 2026: https://www.utsubo.com/blog/best-threejs-websites-2026
- PINEA 3D bottle: https://www.awwwards.com/inspiration/3d-bottle-image-transition-product-page-pinea
- Bunta Beer 3D scroll: https://www.awwwards.com/inspiration/3d-product-scroll-animation-bunta-beer
- THANDA beverage case: https://contra.com/p/bXXsULPW-thanda-immersive-beverage-experience-case
- More Nutrition: https://www.awwwards.com/more-nutrition-you-deserve-more.html
- Obrigado Coconut Water: https://www.awwwards.com/sites/obrigado-coconut-water
- Royal Beverage: https://www.awwwards.com/sites/royal-beverage
- The Story of Slosh: https://awwwards.com/the-story-of-slosh.html
- Тренды 2026: https://webflow.com/blog/web-design-trends-2026 , https://elementor.com/blog/web-design-trends-2026/ , https://f7.de/en/blog/designtrends-2026 , https://clutch.co/resources/web-design-trends-high-converting-websites

## Что стоит дополнить
- Точный адрес и карта, e-mail, Telegram/Instagram.
- Настоящие цены и упаковки (сколько бутылок в коробке) для заявки.
- Студийные фото продукции без фона.
