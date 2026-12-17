const voyageMap = document.querySelector('#voyage-map');
const routePicker = document.querySelector('#route-picker');
const stopList = document.querySelector('#stop-list');
const portDetail = document.querySelector('#port-detail');
const mapPanel = document.querySelector('#map-panel');
const stopStory = document.querySelector('#stop-story');
const storyMedia = stopStory.querySelector('.story-media');
const storyRoute = document.querySelector('#story-route');
const storyTitle = document.querySelector('#story-title');
const storyText = document.querySelector('#story-text');
const storyCaption = document.querySelector('#story-caption');
const storySource = document.querySelector('#story-source');
const storyLicense = document.querySelector('#story-license');
const storyPhoto = document.createElement('img');
storyPhoto.loading = 'lazy';
storyPhoto.decoding = 'async';
storyMedia.prepend(storyPhoto);

const quickSearch = document.querySelector('#quick-search');
const quickRoute = document.querySelector('#quick-route');
const quickMonth = document.querySelector('#quick-month');
const filterRoute = document.querySelector('#filter-route');
const filterShip = document.querySelector('#filter-ship');
const filterMonth = document.querySelector('#filter-month');
const filterSort = document.querySelector('#filter-sort');
const sailingList = document.querySelector('#sailing-list');
const resultCount = document.querySelector('#result-count');
const showAll = document.querySelector('#show-all');
const sailingDialog = document.querySelector('#sailing-dialog');
const sailingDetail = document.querySelector('#sailing-detail');
const dialogRoute = document.querySelector('#dialog-route');

const currency = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
const monthFormat = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const shortDateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const pluralRules = new Intl.PluralRules('ru');
const firstPageSize = 5;
let currentRoute = 'petersburg';
let currentStop;
let mapVisible = false;
let showAllVoyages = false;

function renderTerrain() {
  const contourRows = Array.from({ length: 11 }, (_, i) => {
    const shifts = [[-120 + i * 18, -150 + i * 8, 0], [430 + i * 18, -71 + i * 6, 12], [-68 + i * 13, 235 + i * 7, -16], [440 + i * 18, 311 + i * 6, 9]];
    return shifts.map(([x, y, angle]) => `<path class="contour" transform="translate(${x} ${y}) rotate(${angle})" d="M0 0C24 39 5 78 47 104S141 117 132 154s-67 57-43 92 94 17 141 49 17 59 64 77"/>`).join('');
  }).join('');
  const meridians = [114, 226, 338, 450, 562, 674].map(x => `M${x} 26v443`).join('');
  const parallels = [90, 177, 264, 351, 438].map(y => `M44 ${y}h680`).join('');
  return `<g aria-hidden="true">
    <path class="chart-grid" d="${meridians}${parallels}"/>
    ${contourRows}
    <path class="map-water" d="M158 104c3-16 5-23 13-27 4-2 15-7 13-17s8-14 17-11c11 4 11 11 23 19 9 5 7 11 1 17-8 9-14 11-27 14-9 2-17 3-23 8-7 6-14 5-17-3Z"/>
    <path class="map-water" d="M227 95c0-7 6-11 5-19-2-9 4-13 9-19s4-18 12-17c5 1 4 12 3 19-1 8 4 16 6 22 2 7-5 9-10 15-3 5-13 7-21 7-4 0-5-4-4-8Z"/>
    <path class="map-water" d="M269 199c2-12 9-15 17-16 5 0 11 7 14 10 5 4 13 3 16 10 2 4-3 9-8 10-11 2-12 7-21 8-8 0-20-11-18-22Z"/>
    <path class="map-water" d="M630 446c10 6 14 8 24 6 6-1 12-9 22-4s11 16 24 13c9-2 14-14 27-9l41 16v26H621l-2-20c-4-11 3-19 11-28Z"/>
    <path class="base-water" d="M123 94c10-3 18 2 26 15m95-45c-8-13-3-18 3-25m28 180c-22-12-30-8-52-23m209 67c-17 6-25 34-41 41s-47-10-66 10-63 2-72 7m332-67c4-26 16-35 33-49s13-42 32-48m-87 223c11 1 16-12 30-8s27 7 36 4m-10 52c11 2 13 12 25 18m-23-15c-8 9-5 20-6 28"/>
    <text class="map-water-label" x="487" y="229">Волга</text>
    <text class="map-water-label" x="443" y="443">Дон</text>
  </g>`;
}

const terrain = renderTerrain();
const baseRivers = Object.values(riverSegments).map(path => `<path class="base-water" d="${path}"/>`).join('');

function renderPoint(key) {
  const { name, x, y, label } = places[key];
  const [offsetX, offsetY, anchor = 'start'] = label;
  const active = key === currentStop;
  return `<g class="map-point${active ? ' is-active' : ''}" role="button" tabindex="0" data-port="${key}" aria-label="${name}" aria-pressed="${active}" transform="translate(${x} ${y})">
    <circle class="point-hit" r="17"/><circle class="point-focus" r="0"/>
    <circle class="point-pulse" r="8" aria-hidden="true"/>
    <circle class="point-dot" r="${key === 'moscow' ? 6.7 : 5.2}"/>
    <text class="map-typography" x="${offsetX}" y="${offsetY}" text-anchor="${anchor}">${name}</text>
  </g>`;
}

function renderMap(animate) {
  const { segments, stops } = routes[currentRoute];
  const animation = animate ? ' draw-route' : '';
  const lines = segments.map((segment, index) => `<path class="route-line${animation}" d="${riverSegments[segment]}" pathLength="1" style="--segment-delay: ${index * 100}ms"/>`).join('');
  voyageMap.setAttribute('aria-label', `Схема маршрута Москва — ${places[currentRoute].name}`);
  voyageMap.innerHTML = `${terrain}${baseRivers}${lines}<path class="route-trace" pathLength="1" aria-hidden="true"/>${stops.map(renderPoint).join('')}`;
}

function renderPort() {
  const place = places[currentStop];
  const stage = place.underway ? 'С палубы' : currentStop === 'moscow' ? 'Отправление' : currentStop === currentRoute ? 'Прибытие' : 'На берегу';
  portDetail.innerHTML = `<p class="eyebrow">${stage}</p><h3>${place.name}</h3><p class="port-summary">${place.summary}</p>
    <ul>${place.sights.map(sight => `<li>${sight}</li>`).join('')}</ul>
    <a class="text-link port-story-link" href="#stop-story">${currentStop === 'kizhi' ? 'Увидеть Кижи с воды' : 'Посмотреть место'}</a>
    <a class="port-source" href="${place.source}" target="_blank" rel="noopener noreferrer">${place.underway ? 'О канале' : 'Подробнее о месте'}</a>`;
}

function renderStory() {
  const { title, text, caption, alt, photo } = stopStories[currentStop];
  const { file, author, license, width, height, position = '50% 50%', mobilePosition = position, copySide = 'left' } = photo;
  storyRoute.textContent = `Москва — ${places[currentRoute].name}`;
  storyTitle.textContent = title;
  storyText.textContent = text;
  storyCaption.textContent = caption;
  storySource.textContent = `Фото ${author}`;
  storySource.href = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`;
  storyLicense.textContent = license;
  storyLicense.href = photoLicenses[license];
  changePhoto(storyPhoto, () => {
    storyMedia.style.setProperty('--story-position', position);
    storyMedia.style.setProperty('--story-mobile-position', mobilePosition);
    storyMedia.dataset.copySide = copySide;
    storyPhoto.width = width;
    storyPhoto.height = height;
    storyPhoto.alt = alt;
    storyPhoto.src = currentStop === 'kizhi' ? 'assets/kizhi.webp' : `assets/stops/${currentStop}.webp`;
  });
  stopStory.hidden = false;
}

function pressed(container, selector, current) {
  for (const element of container.querySelectorAll(selector)) {
    const selected = element.dataset.route === current || element.dataset.port === current;
    element.setAttribute('aria-pressed', String(selected));
    element.classList.toggle('is-active', selected);
  }
}

function animateStopChoice(key, selectedSegment) {
  const trace = voyageMap.querySelector('.route-trace');
  const highlightedPath = routes[currentRoute].segments.slice(0, selectedSegment + 1)
    .map(segment => riverSegments[segment]).join(' ');
  trace.setAttribute('d', highlightedPath);
  if (highlightedPath) {
    playAtlasMotion(trace, [
      { strokeDashoffset: '.13', opacity: 0 },
      { strokeDashoffset: '0', opacity: 1, offset: .14 },
      { strokeDashoffset: '-.92', opacity: 1, offset: .86 },
      { strokeDashoffset: '-1.1', opacity: 0 }
    ], { duration: 770, easing: 'cubic-bezier(.42, 0, .35, 1)' });
  }

  const ring = voyageMap.querySelector(`[data-port="${key}"] .point-pulse`);
  playAtlasMotion(ring, [
    { opacity: 0, transform: 'scale(.72)' },
    { opacity: .94, transform: 'scale(1.13)', offset: .22 },
    { opacity: 0, transform: 'scale(2.24)' }
  ], { duration: 570, delay: highlightedPath ? 420 : 0 });
  revealAtlasElement(portDetail, { duration: 450, offset: 9, opacity: .55 });

}

function setStop(key, animate = false, day = programs[currentRoute].indexOf(key)) {
  currentStop = key;
  const selectedSegment = routes[currentRoute].segments.indexOf(key);
  voyageMap.querySelectorAll('.route-line').forEach((line, index) => line.classList.toggle('route-remaining', index > selectedSegment));
  pressed(voyageMap, '[data-port]', key);
  pressed(stopList, '[data-port]', key);
  renderPort();
  renderStory();
  showDay(day, animate);
  if (animate && !atlasMotionPreference.matches) animateStopChoice(key, selectedSegment);
}

function setRoute(key) {
  const { stops } = routes[key];
  currentRoute = key;
  currentStop = stops[0];
  stopList.innerHTML = stops.map(id => `<button type="button" data-port="${id}">${places[id].name}</button>`).join('');
  pressed(routePicker, '[data-route]', key);
  renderMap(mapVisible);
  fitChart();
  startJourney();
  setStop(currentStop);
}

function fillSelects() {
  for (const key of Object.keys(routes)) {
    quickRoute.add(new Option(places[key].name, key));
    filterRoute.add(new Option(places[key].name, key));
  }
  for (const [key, name] of Object.entries(cruiseShips)) {
    filterShip.add(new Option(name, key));
  }
  const months = [...new Set(voyages.map(voyage => voyage.departure.slice(0, 7)))].sort();
  for (const month of months) {
    const label = monthFormat.format(new Date(`${month}-01`));
    const capitalized = label[0].toLocaleUpperCase('ru') + label.slice(1);
    quickMonth.add(new Option(capitalized, month));
    filterMonth.add(new Option(capitalized, month));
  }
}

function displayDates(voyage, format = dateFormat) {
  return format.formatRange(new Date(voyage.departure), new Date(voyage.arrival));
}

function displayNights(voyage) {
  const nights = Math.round((Date.parse(voyage.arrival) - Date.parse(voyage.departure)) / 86400000);
  const forms = { one: 'ночь', few: 'ночи', many: 'ночей', other: 'ночей' };
  return `${nights} ${forms[pluralRules.select(nights)]}`;
}

function renderSailing(voyage) {
  const year = voyage.departure.slice(0, 4);
  const withinOneYear = voyage.arrival.startsWith(year);
  const routeName = `Москва — ${places[voyage.route].name}`;
  const dates = displayDates(voyage, withinOneYear ? shortDateFormat : dateFormat);
  const nights = displayNights(voyage);
  return `<article class="sailing-row" data-vessel="${voyage.ship}">
    <div class="sailing-period"><p class="sailing-date">${dates}</p><p class="sailing-nights">${withinOneYear ? `${year} · ` : ''}${nights}</p></div>
    <div class="sailing-route">
      <h3>${routeName}</h3>
      <p class="sailing-vessel"><span>«${cruiseShips[voyage.ship]}»</span><span>Каюта «${voyage.cabin}»</span></p>
    </div>
    <div class="sailing-fare"><p class="sailing-price"><span>от</span> ${currency.format(voyage.price)}</p><p class="sailing-price-basis">за гостя</p></div>
    <div class="row-tools">${choiceButtons("trips", voyage.departure)}<button class="button button-outline" type="button" data-voyage="${voyages.indexOf(voyage)}" aria-label="Подробнее о рейсе ${routeName}, ${displayDates(voyage)}">Подробнее</button></div>
  </article>`;
}

function renderSailings({ animate = false, firstAnimatedRow = 0 } = {}) {
  const route = filterRoute.value;
  const ship = filterShip.value;
  const month = filterMonth.value;
  const sort = filterSort.value;
  const compareByDate = (a, b) => a.departure.localeCompare(b.departure);
  const sorters = { date: compareByDate, price: (a, b) => a.price - b.price || compareByDate(a, b), 'price-desc': (a, b) => b.price - a.price || compareByDate(a, b) };
  const matches = voyages.filter(voyage =>
    (route === 'all' || voyage.route === route) &&
    (ship === 'all' || voyage.ship === ship) &&
    (month === 'all' || voyage.departure.startsWith(month))
  ).sort(sorters[sort]);
  const displayed = showAllVoyages ? matches : matches.slice(0, firstPageSize);
  const forms = { one: 'рейс', few: 'рейса', many: 'рейсов', other: 'рейсов' };
  showAll.hidden = showAllVoyages || matches.length <= firstPageSize;
  showAll.textContent = `Показать все рейсы (${matches.length})`;
  resultCount.textContent = matches.length ? `Найдено ${matches.length} ${forms[pluralRules.select(matches.length)]}` : 'Рейсы не найдены';
  sailingList.innerHTML = matches.length ? displayed.map(renderSailing).join('') : '<p class="empty-state">По этим параметрам рейсов нет. Попробуйте изменить направление, теплоход или месяц.</p>';
  if (animate) {
    [...sailingList.children].slice(firstAnimatedRow, firstAnimatedRow + firstPageSize).forEach((row, index) => {
      revealAtlasElement(row, { duration: 430, delay: index * 42, offset: 11, opacity: .4 });
    });
  }
}

function applyFilters() {
  showAllVoyages = false;
  quickRoute.value = filterRoute.value;
  quickMonth.value = filterMonth.value;
  renderSailings({ animate: true });
}

function showSailings({ route = 'all', ship = 'all', month = 'all' }) {
  filterRoute.value = route;
  filterShip.value = ship;
  filterMonth.value = month;
  applyFilters();
  goToSection('sailings', document.querySelector('#sailings-title'));
}

function goToSection(id, focusTarget, behavior = 'auto') {
  if (location.hash !== `#${id}`) {
    const url = new URL(location.href);
    url.hash = id;
    history.pushState(null, '', url);
  }
  document.getElementById(id).scrollIntoView({ behavior });
  focusTarget.focus({ preventScroll: true });
}

// Calendar dates are all-day events. The end of an iCalendar interval is exclusive.
function downloadVoyage(voyage) {
  const end = new Date(voyage.arrival);
  end.setUTCDate(end.getUTCDate() + 1);
  const event = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Atlas Rek//Cruise//RU',
    'BEGIN:VEVENT',
    'UID:' + voyage.route + '-' + voyage.departure + '@atlas.invalid',
    'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g,'').slice(0,15) + 'Z',
    'DTSTART;VALUE=DATE:' + voyage.departure.replaceAll('-',''),
    'DTEND;VALUE=DATE:' + end.toISOString().slice(0,10).replaceAll('-',''),
    'SUMMARY:Москва — ' + places[voyage.route].name + ' (пример)',
    'DESCRIPTION:Пример рейса. Без бронирования.',
    'TRANSP:TRANSPARENT', 'END:VEVENT', 'END:VCALENDAR', ''
  ].join('\r\n');
  const href = URL.createObjectURL(new Blob([event],{type:'text/calendar;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = href;
  link.download = 'atlas-' + voyage.departure + '.ics';
  link.click();
  setTimeout(() => URL.revokeObjectURL(href),30000);
}

function showSailing(index) {
  const voyage = voyages[index];
  const {route, ship, cabin, price, departure} = voyage;
  const shipName = cruiseShips[ship];
  const shipImage = document.querySelector('#ship-' + ship + ' img');
  const stages = routes[route].stops.map(id => {
    const place = places[id];
    const day = programs[route].indexOf(id) + 1;
    return `<li class="pass-stop">
      <button type="button" class="pass-port" data-stop="${id}" aria-label="День ${day}. ${place.name} на карте">
        <span>${place.name}</span><small>День ${day} ↗</small>
      </button>
      <p>${place.underway ? 'Прохождение без высадки' : place.sights[0]}</p>
    </li>`;
  }).join('');

  sailingDetail.innerHTML = `
    <div class="pass-banner">
      <img src="${shipImage.getAttribute('src')}" alt="Теплоход «${shipName}»">
      <p class="pass-kicker">Демонстрационный рейс</p>
      <h2 id="dialog-title"><i>Москва →</i> ${places[route].name}</h2>
      <p class="pass-dates">${displayDates(voyage)} <span>${displayNights(voyage)}</span></p>
    </div>
    <div class="pass-columns">
      <section class="pass-plan">
        <p class="pass-kicker">Пример программы</p><h3>Путь по дням</h3>
        <ol>${stages}</ol>
      </section>
      <section class="pass-budget">
        <p class="pass-kicker">Теплоход</p>
        <h3><a class="dialog-ship-link" href="#interior-${ship}" aria-label="Фото и описание теплохода «${shipName}»">«${shipName}» ↗</a></h3>
        <p>Каюта «${cabin}»</p>
        <p class="pass-muted">Проживание и питание на борту</p>
        <button type="button" class="pass-link cabin-shortcut" data-pick-trip="${departure}">Выбрать каюту на схеме →</button>
        <div class="pass-stepper">Гостей
          <div>
            <button type="button" aria-label="Уменьшить число гостей" disabled>−</button>
            <b>1</b>
            <button type="button" aria-label="Увеличить число гостей">+</button>
          </div>
        </div>
        <div class="pass-total"><small>Итого от</small><output aria-live="polite">${currency.format(price)}</output></div>
        <p class="pass-muted">${currency.format(price)} за гостя · пример расчёта</p>
        <details class="pass-muted"><summary>Как рассчитана цена?</summary>
          <p>Минимальная цена за гостя умножается на число гостей. Размещение по каютам и скидки не учитываются.</p>
        </details>
        <button type="button" class="pass-calendar"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18m-9 2v7m-3.5-3.5h7"/></svg> Скачать для календаря</button>
        <p class="pass-muted">Файл .ics с датами поездки. Без бронирования.</p>
      </section>
    </div>`;
  sailingDialog.querySelector('.pass-tools .choices')?.remove();
  dialogRoute.insertAdjacentHTML('afterend', choiceButtons('trips', departure));
  dialogRoute.dataset.route = route;
  const [less,more] = sailingDetail.querySelectorAll('.pass-stepper button');
  const guests = sailingDetail.querySelector('.pass-stepper b');
  const total = sailingDetail.querySelector('output');
  let count = 1;
  function adjustGuests(delta) {
    count = Math.min(8, Math.max(1, count + delta));
    less.disabled = count === 1;
    more.disabled = count === 8;
    guests.textContent = count;
    total.textContent = currency.format(count * price);
  }
  less.onclick = () => adjustGuests(-1);
  more.onclick = () => adjustGuests(1);
  sailingDetail.querySelector('.pass-calendar').onclick = () => downloadVoyage(voyage);
  sailingDialog.showModal();
  sailingDialog.scrollTop = 0;
}

routePicker.innerHTML = Object.keys(routes).map((key,i) => {
 const data=voyages.filter(v=>v.route===key);
 const {author,license,file}=stopStories[key].photo;
 return `<div class="destination"><button type="button" data-route="${key}"><img loading="lazy" alt="" src="assets/stops/${key}.webp"><small>0${i+1}</small><strong>${places[key].name}</strong><span>${displayNights(data[0])} · от ${currency.format(Math.min(...data.map(v=>v.price)))}</span></button><div class="credits"><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ','_'))}">${author}</a> · <a href="${photoLicenses[license]}">${license}</a></div></div>`;
}).join('');
routePicker.insertAdjacentHTML('afterend','<p class="demo">Цены за гостя по демонстрационному расписанию</p>');
routePicker.addEventListener('click', event => {
  const button = event.target.closest('[data-route]');
  if (button) {
    setRoute(button.dataset.route);
    document.querySelector(".chart").scrollIntoView();
  }
});

for (const container of [voyageMap, stopList]) {
  container.addEventListener('click', event => {
    const point = event.target.closest('[data-port]');
    if (point) setStop(point.dataset.port, true);
  });
}

voyageMap.addEventListener('keydown', event => {
  const point = event.target.closest('[data-port]');
  if (point && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    setStop(point.dataset.port, true);
  }
});

quickSearch.addEventListener('submit', event => {
  event.preventDefault();
  showSailings({ route: quickRoute.value, month: quickMonth.value });
});

for (const field of [filterRoute, filterShip, filterMonth, filterSort]) field.addEventListener('change', applyFilters);

document.querySelector('#route-cta').addEventListener('click', () => showSailings({ route: currentRoute }));
document.querySelector('#story-sailings').addEventListener('click', () => showSailings({ route: currentRoute }));
document.querySelector('#interior-sailings').addEventListener('click', () => showSailings({ ship: activeInteriorShip }));

showAll.addEventListener('click', () => {
  showAllVoyages = true;
  renderSailings({ animate: true, firstAnimatedRow: firstPageSize });
  sailingList.querySelectorAll('[data-voyage]')[firstPageSize]?.focus({ preventScroll: true });
});

sailingList.addEventListener('click', event => {
  const button = event.target.closest('[data-voyage]');
  if (button) showSailing(Number(button.dataset.voyage));
});

sailingDetail.addEventListener('click', event => {
  const stop = event.target.closest('[data-stop]');
  if (stop) {
    openVoyageMap(stop.dataset.stop);
    return;
  }
  const link = event.target.closest('.dialog-ship-link');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const shipTab = document.getElementById(link.hash.slice(1));
  selectInteriorShip(shipTab.dataset.interiorShip);
  sailingDialog.close();
  goToSection(shipTab.id, shipTab);
});

function openVoyageMap(stop) {
  sailingDialog.close();
  setRoute(dialogRoute.dataset.route);
  if (stop) setStop(stop);
  goToSection('chart-home', days.children[currentDay]);
}
dialogRoute.addEventListener('click', () => openVoyageMap());

initCollection();
setRoute(currentRoute);
fillSelects();
renderSailings();

const mapEntrance = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {
    mapVisible = true;
    voyageMap.querySelectorAll('.route-line').forEach(line => line.classList.add('draw-route'));
    mapEntrance.disconnect();
  }
}, { threshold: .22 });
mapEntrance.observe(mapPanel);

// Keep labels readable when the map resizes or opens in a dialog.
function fitChart() {
  const width = mapPanel.clientWidth;
  if (!width) return;
  const compact = width < 540;
  const boxes = {
    petersburg: compact ? [12, 10, 384, 340] : [-10, 0, 460, 340],
    nizhny: compact ? [104, 126, 425, 260] : [70, 60, 510, 330],
    astrakhan: compact ? [112, 132, 588, 390] : [60, 84, 700, 450],
    rostov: compact ? [112, 132, 588, 390] : [60, 84, 700, 450]
  };
  const box = boxes[currentRoute];
  voyageMap.setAttribute('viewBox', box.join(' '));
  const size = compact ? Math.min(box[2] * .041, 14 * box[2] / width) : Math.max(12, 14 * box[2] / width);
  const shifts = {
    moscow: [0, 46, 'middle'], nizhny: [-8, 48, 'middle'],
    yaroslavl: [0, -30, 'middle'], ples: [14, -18, 'start'],
    kazan: [0, -36, 'middle'], samara: [0, 49, 'middle'],
    astrakhan: [-2, 50, 'middle'], volgograd: [-12, -30, 'end'],
    canal: [-34, 8, 'end'], rostov: [0, 53, 'middle'],
    goritsy: [19, -10], kizhi: [17, -16], uglich: [-19, -13, 'end']
  };
  for (const point of voyageMap.querySelectorAll('[data-port]')) {
    const key = point.dataset.port;
    const label = point.querySelector('text');
    const offsets = key === 'petersburg' ? [-35, -22, 'middle'] : compact && shifts[key] || places[key].label;
    const [x, y, anchor = 'start'] = offsets;
    label.setAttribute('x', x);
    label.setAttribute('y', y);
    label.setAttribute('text-anchor', anchor);
    label.style.fontSize = size + 'px';
    point.querySelector('.point-hit').setAttribute('r', compact ? size * 1.35 : 17);
  }
  if (boat?.isConnected) scaleBoat();
}
new ResizeObserver(fitChart).observe(mapPanel);
