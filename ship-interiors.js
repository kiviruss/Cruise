const shipInteriors = {
  pushkin: {
    description: [
      '«Александр Пушкин» — четырёхпалубный теплоход проекта Q-040, построенный в Австрии в 1974 году. На открытой палубе стоят столики у борта, откуда удобно смотреть на реку.',
      'В ресторане «Нева» подают блюда карельской кухни и специалитеты других регионов. В каютах предусмотрены душ, кондиционер и холодильник.'
    ],
    photos: [
      { file: 'pushkin-deck', label: 'Открытая палуба', alt: 'Плетёные кресла и столики на открытой палубе с видом на реку' },
      { file: 'pushkin-restaurant', label: 'Ресторан', alt: 'Столики в ресторане вдоль больших окон с видом на воду' },
      { file: 'pushkin-lounge', label: 'Салон', alt: 'Светлый салон с мягкими креслами и круглыми столиками' },
      { file: 'pushkin-hall', label: 'Холл', alt: 'Холл со стойкой, диванами и лестницей между палубами' }
    ]
  },
  rostropovich: {
    description: [
      '«Мстислав Ростропович» — четырёхпалубный теплоход, построенный в Чехословакии. На борту есть светлые салоны, бары и ресторан с большими окнами.',
      'В каютах предусмотрены душ, кондиционер и холодильник. В каютах категорий «Полулюкс А», «Полулюкс Б» и «Люкс» также есть капсульные кофемашины и халаты.'
    ],
    photos: [
      { file: 'rostropovich-lounge', label: 'Панорамный салон', alt: 'Салон с мягкими креслами и большими окнами вдоль борта' },
      { file: 'rostropovich-window', label: 'Каюта', alt: 'Каюта с деревянной отделкой, креслами и остеклённой дверью', height: 759 },
      { file: 'rostropovich-restaurant', label: 'Ресторан', alt: 'Сервированные столики ресторана у панорамных окон' },
      { file: 'rostropovich-hall', label: 'Холл', alt: 'Холл с деревянным полом и лестницей по центру' }
    ]
  },
  korotkov: {
    description: [
      '«Константин Коротков» — четырёхпалубный теплоход проекта 301, построенный в Германии. В 2019–2020 годах на нём обновили каюты и общественные пространства.',
      'На борту есть ресторан, бар и салоны с панорамными окнами. В каютах предусмотрены душ, кондиционер и холодильник. В категории «Люкс» также есть кофемашина и халаты.'
    ],
    photos: [
      { file: 'korotkov-cabin', label: 'Каюта', alt: 'Светлая каюта с кроватью, тумбой и деревянной отделкой' },
      { file: 'korotkov-lounge', label: 'Салон', alt: 'Салон с роялем и креслами вдоль больших окон', width: 1533, height: 591 },
      { file: 'korotkov-restaurant', label: 'Ресторан', alt: 'Ресторан с круглыми сервированными столами', width: 1533, height: 591 },
      { file: 'korotkov-bar', label: 'Бар', alt: 'Гостья и бармен у стойки на фоне вечерней реки', width: 1533, height: 591 }
    ]
  },
  mustai: {
    description: [
      '«Мустай Карим» — четырёхпалубный теплоход проекта PV-300, построенный на верфи «Красное Сормово» в Нижнем Новгороде. В первый круиз он отправился в 2020 году.',
      'В панорамном салоне диваны стоят у самых окон, откуда открывается вид на реку. На борту есть ресторан и спа.'
    ],
    photos: [
      { file: 'mustai-lounge', label: 'Панорамный салон', alt: 'Диваны и столики у панорамных окон с видом на реку' },
      { file: 'mustai-cabin', label: 'Каюта', alt: 'Каюта с двуспальной кроватью, мягкой скамьёй и письменным столом' },
      { file: 'mustai-restaurant', label: 'Ресторан', alt: 'Светлый ресторан со столиками под белыми скатертями' },
      { file: 'mustai-hall', label: 'Холл', alt: 'Лестница с подсветкой и стеклянными перилами в холле' }
    ]
  }
};

const onboard = {
  pushkin: {
    passengers: 186, length: '110,1', feature: 'Ресторан «Нева», открытая палуба',
    scenes: [4, 0, 6, 7],
    views: [
      ['Каюта', 'Кровать у стены с растительным рисунком',1296,972],
      ['Две кровати', 'Каюта с двумя кроватями и красными покрывалами',1296,972],
      ['Библиотека','Книги и кресла у окна',1600,617],
      ['Ужин','Рыба с овощами и соусом',1460,630]
    ]
  },
  rostropovich: {
    passengers: 196, length: '135,7', feature: 'Панорамный салон, каюты с балконом',
    scenes: [5, 6, 0, 7],
    views: [
      ['Каюта','Кровать с синим покрывалом и деревянное изголовье',1280,853],
      ['Балкон','Два кресла на балконе с видом на реку',1080,805],
      ['Кухня','Повар завершает сервировку блюда',1460,630],
      ['Вечер у причала','Теплоход в огнях у набережной',1600,617]
    ]
  },
  korotkov: {
    passengers: 218, length: '125', feature: 'Салон с роялем, бар',
    scenes: [6, 4, 1, 7],
    views: [
      ['Гостиная','Диван и столик рядом со спальней',1152,768],
      ['Две кровати','Светлая каюта с двумя кроватями у окна',1152,768],
      ['Завтрак','Гость с чашкой за завтраком',1460,630],
      ['На палубе','Вечер на открытой палубе',1533,591]
    ]
  },
  mustai: {
    passengers: 309, length: '141', feature: 'Панорамный салон, спа',
    scenes: [4, 2, 6, 7],
    views: [
      ['Спальня','Двуспальная кровать в каюте с отделкой из дерева',1500,1000],
      ['Две кровати','Каюта в светлых тонах с раздельными кроватями',1500,1000],
      ['Библиотека','Светлые кресла и книжные полки с подсветкой',1600,617],
      ['Десерты','Десерты с ягодами в стаканчиках',1460,630]
    ]
  }
};
for (const [id, info] of Object.entries(onboard)) {
  info.source = 'https://vodohod.com/ships/' + (id === 'mustai' ? 'mustai-karim' : id) + '/';
  info.views.forEach(([label, alt, width, height], i) => {
    shipInteriors[id].photos.push({file: id+'-view'+i, label, alt, width, height});
  });
}

const sceneBar = document.querySelector('#day-scenes');
const sceneText = document.querySelector('#scene-text');
const gallery = document.querySelector('#gallery');
const stage = document.querySelector('#interior-stage');
const times = ['Утро','День','После обеда','Вечер'];
const captions = {
  pushkin: ['Первые лучи в каюте','Свежий ветер на палубе','Час с книгой у окна','Ужин в ресторане'],
  rostropovich: ['Выйти на балкон','Последний штрих перед подачей','Мимо окон плывут берега','У причала зажигаются огни'],
  korotkov: ['Завтрак на реке','Отдых в каюте','У рояля в салоне','Последний свет на воде'],
  mustai: ['Проснуться на борту','Обед у панорамных окон','Выбрать книгу в библиотеке','Оставить место для десерта']
};
let photoIndex = 0;
sceneBar.innerHTML = times.map((time,i) => '<button data-time="'+i+'">'+time+'</button>').join('');
sceneBar.onclick = event => {
  if (event.target.matches('button')) showInteriorPhoto(onboard[activeInteriorShip].scenes[event.target.dataset.time],true);
};
const enlarge = document.createElement('button');
enlarge.textContent = 'Увеличить ⤢';
enlarge.className = 'enlarge';
stage.append(enlarge);
stage.onclick = () => gallery.showModal();
function stepPhoto(delta) {
  const count = shipInteriors[activeInteriorShip].photos.length;
  showInteriorPhoto((photoIndex+delta+count)%count,true);
}
gallery.querySelector('.trip-controls button:first-child').onclick = () => stepPhoto(-1);
gallery.querySelector('.trip-controls button:last-child').onclick = () => stepPhoto(1);
gallery.onkeydown = event => {
  if (event.key === 'ArrowRight') stepPhoto(1);
  if (event.key === 'ArrowLeft') stepPhoto(-1);
};
const interiorTabList = document.querySelector('#interior-tabs');
const interiorTabs = [...interiorTabList.querySelectorAll('[data-interior-ship]')];
const interiorPanel = document.querySelector('#interior-panel');
const interiorPhotos = document.querySelector('#interior-photos');
const interiorShipName = document.querySelector('#interior-ship-name');
const interiorDescription = document.querySelector('#interior-description');
const interiorPhotoCaption = document.querySelector('#interior-photo-caption');
const interiorPhoto = document.createElement('img');
interiorPhoto.loading = 'lazy';
interiorPhoto.decoding = 'async';
interiorPhoto.sizes = '(max-width: 800px) calc(100vw - 44px), (max-width: 1100px) calc(100vw - 72px), min(calc(100vw - 112px), 1328px)';
document.querySelector('#interior-stage').prepend(interiorPhoto);

let activeInteriorShip;

function showInteriorPhoto(index, animate = false) {
  const { file, label, alt, width = 1760, height = 678 } = shipInteriors[activeInteriorShip].photos[index];
  const path = `assets/interiors/${file}`;
  photoIndex = index;
  const scene = onboard[activeInteriorShip].scenes.indexOf(index);
  for (const button of sceneBar.children) button.setAttribute('aria-pressed', Number(button.dataset.time) === scene);
  sceneText.textContent = scene < 0 ? label : captions[activeInteriorShip][scene];
  stage.dataset.scene = scene;
  const full = gallery.querySelector('img');
  changePhoto(full, () => { full.src = path + '.webp'; });
  full.alt = alt;
  gallery.querySelector('span').textContent = cruiseShips[activeInteriorShip] + ' · ' + label + ' · ' + (index+1) + ' / ' + shipInteriors[activeInteriorShip].photos.length;
  changePhoto(interiorPhoto, () => {
    interiorPhoto.alt = alt;
    interiorPhoto.width = width;
    interiorPhoto.height = height;
    interiorPhoto.srcset = `${path}-thumb.webp 400w, ${path}.webp ${width}w`;
    interiorPhoto.src = `${path}.webp`;
  });
  interiorPhotoCaption.textContent = label;
  interiorPhotos.querySelectorAll('button').forEach((button, photoIndex) => {
    button.setAttribute('aria-pressed', String(index === photoIndex));
  });
  if (animate) revealAtlasElement(sceneText, { offset: 8, duration: 540 });
}

function selectInteriorShip(ship) {
  if (activeInteriorShip === ship) return;
  const profile = shipInteriors[ship];
  const animate = Boolean(activeInteriorShip);
  activeInteriorShip = ship;
  for (const tab of interiorTabs) {
    const active = tab.dataset.interiorShip === ship;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  interiorPanel.setAttribute('aria-labelledby', `interior-${ship}`);
  interiorShipName.textContent = `«${cruiseShips[ship]}»`;
  interiorDescription.replaceChildren(...profile.description.map(text => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
  }));
  interiorPhotos.innerHTML = profile.photos.map(({ file, label }, index) => `<button type="button" data-interior-photo="${index}" aria-pressed="false">
    <span class="interior-thumb"><img src="assets/interiors/${file}-thumb.webp" alt="" loading="lazy" decoding="async"></span><span class="interior-thumb-caption">${label}</span>
  </button>`).join('');
  interiorPanel.hidden = false;
  showInteriorPhoto(onboard[ship].scenes[0], animate);
  document.querySelector('.photo-source').innerHTML = 'Фото и характеристики · <a target="_blank" rel="noopener" href="'+onboard[ship].source+'">ВодоходЪ ↗</a>. Интерьеры зависят от категории каюты.';
  if (animate) revealAtlasElement(interiorDescription, { duration: 460, offset: 10, opacity: .56 });
}

function activateInteriorTab(tab) {
  selectInteriorShip(tab.dataset.interiorShip);
  const url = new URL(location.href);
  url.hash = tab.id;
  history.replaceState(null, '', url);
}

function interiorShipFromHash() {
  return interiorTabs.find(tab => `#${tab.id}` === location.hash)?.dataset.interiorShip;
}

interiorTabList.addEventListener('click', event => {
  const tab = event.target.closest('[data-interior-ship]');
  if (tab) activateInteriorTab(tab);
});

interiorTabList.addEventListener('keydown', event => {
  const index = interiorTabs.indexOf(event.target);
  if (index < 0) return;

  const count = interiorTabs.length;
  const targets = { ArrowLeft: (index + count - 1) % count, ArrowRight: (index + 1) % count, Home: 0, End: count - 1 };
  if (!Object.hasOwn(targets, event.key)) return;
  event.preventDefault();
  const tab = interiorTabs[targets[event.key]];
  activateInteriorTab(tab);
  tab.focus();
});

interiorPhotos.addEventListener('click', event => {
  const button = event.target.closest('[data-interior-photo]');
  if (button) showInteriorPhoto(Number(button.dataset.interiorPhoto), true);
});

window.addEventListener('hashchange', () => {
  const ship = interiorShipFromHash();
  if (ship) selectInteriorShip(ship);
});

selectInteriorShip(interiorShipFromHash() ?? 'pushkin');
