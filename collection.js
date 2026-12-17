const collection = document.querySelector('#collection');
const collectionBody = document.querySelector('#collection-body');
const collectionTabs = document.querySelector('#collection-tabs');
const listNames = {saved:'Избранное', trips:'Рейсы', ships:'Теплоходы'};
const lists = {saved:new Set(), trips:new Set(), ships:new Set()};
const storageKey = 'atlas-rivers:selection-v1';
let activeList, temporary = false;

// Entries are validated again when the demo schedule changes.
function initCollection() {
  const valid = {ships:Object.keys(cruiseShips),trips:voyages.map(v => v.departure)};
  valid.saved = [...valid.ships,...valid.trips];
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    for (const key of Object.keys(lists)) {
      if (Array.isArray(data?.[key])) lists[key] = new Set(data[key].filter(id => valid[key].includes(id)));
    }
  } catch { temporary = true; }
  for (const figure of document.querySelectorAll('.ship-gallery figure')) {
    const link = figure.querySelector('a');
    const id = link.hash.slice('#interior-'.length);
    const photo = document.createElement('a');
    photo.href = link.hash;
    photo.append(figure.querySelector('img'));
    figure.prepend(photo);
    figure.querySelector('figcaption').insertAdjacentHTML('beforeend',choiceButtons('ships',id));
  }
  refreshChoices();
}

function choiceButtons(type,id) {
  return '<span class="choices">'+['saved',type].map(key => {
    const pressed = lists[key].has(id);
    const name = key === 'saved' ? 'Избранное' : 'Сравнить';
    const icon = key === 'saved' ? (pressed?'♥':'♡') : '⇄';
    return `<button data-list="${key}" data-id="${id}" title="${name}" aria-label="${name}" aria-pressed="${pressed}">${icon}</button>`;
  }).join('')+'</span>';
}

function refreshChoices() {
  for (const button of document.querySelectorAll('[data-list]')) {
    const {list,id} = button.dataset;
    const active = lists[list].has(id);
    button.setAttribute('aria-pressed',active);
    if (list==='saved') button.textContent = active?'♥':'♡';
  }
  for (const count of document.querySelectorAll('[data-count]')) {
    count.textContent = lists[count.dataset.count]?.size ?? lists.trips.size + lists.ships.size;
  }
}

function toggleItem(key,id) {
  const list = lists[key];
  if (list.has(id)) list.delete(id);
  else list.add(id);
  try {
    localStorage.setItem(storageKey,JSON.stringify(lists,(k,v) => v instanceof Set?[...v]:v));
  } catch { temporary = true; }
  refreshChoices();
}

function itemDetails(id) {
  if (onboard[id]) {
    const info = onboard[id];
    const prices = voyages.filter(v => v.ship===id).map(v => v.price);
    return {
      title: cruiseShips[id], action: 'На борт', photo:document.querySelector('#ship-'+id+' img').src,
      facts: {'Пассажиров':info.passengers,'Длина':info.length+' м','На борту':info.feature,
        'Рейсы от':prices.length ? currency.format(Math.min(...prices)) : '—'}
    };
  }
  const trip = voyages.find(v => v.departure===id);
  return {
    title: 'Москва — '+places[trip.route].name, action: 'Подробнее',
    photo:document.querySelector('#ship-'+trip.ship+' img').src,
    facts: {'Даты':displayDates(trip),'В пути':displayNights(trip),'Теплоход':cruiseShips[trip.ship],
      'Каюта':trip.cabin,'За гостя от':currency.format(trip.price)}
  };
}

function showCollection(key) {
  activeList = key==='compare' ? (lists.trips.size || !lists.ships.size ? 'trips':'ships') : key;
  collectionTabs.innerHTML = Object.entries(listNames).map(([k,name]) =>
    `<button data-open-list="${k}" aria-pressed="${k===activeList}">${name} · ${lists[k].size}</button>`).join('');
  const ids = [...lists[activeList]];
  const saved = activeList==='saved';
  const heading = saved?'Избранное':activeList==='trips'?'Сравнение рейсов':'Сравнение теплоходов';
  collectionBody.innerHTML = '<h2>'+heading+'</h2>';
  if (temporary) collectionBody.insertAdjacentHTML('beforeend','<p>Хранилище браузера недоступно. Выбор сохраняется до перезагрузки.</p>');
  if (ids.length<(saved?1:2)) {
    const hint = saved?'Отметьте рейс или теплоход сердечком ♡.':'Отметьте хотя бы два варианта кнопкой ⇄ для сравнения.';
    collectionBody.insertAdjacentHTML('beforeend',`<p>${hint}</p><div class="section-tools">
      ${activeList==='ships'?'':'<a class="text-link" href="#sailings">Выбрать рейсы</a>'}
      ${activeList==='trips'?'':'<a class="text-link" href="#onboard">Выбрать теплоходы</a>'}</div>`);
  }
  if (ids.length) {
    const columns = ids.map(id => {
      const item = itemDetails(id);
      return `<article><img alt="" src="${item.photo}"><h3>${item.title}</h3>
        ${Object.entries(item.facts).map(([name,value])=>`<div><small>${name}</small><br>${value}</div>`).join('')}
        <div><button class="button" data-details="${id}">${item.action}</button>
        <button class="text-link" data-remove="${id}">Убрать</button></div></article>`;
    });
    collectionBody.insertAdjacentHTML('beforeend',`<div class="comparison">${columns.join('')}</div>
      <p class="demo">Расписание и цены за гостя демонстрационные.</p>`);
  }
  if (!collection.open) collection.showModal();
  else collectionTabs.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
}

document.addEventListener('click',event => {
  const button = event.target.closest('button');
  if (!button) return;
  const {list,id,openList,remove,details} = button.dataset;
  if (list) toggleItem(list,id);
  if (openList) showCollection(openList);
  if (remove) {
    toggleItem(activeList,remove);
    showCollection(activeList);
  }
  if (details) {
    collection.close();
    if (onboard[details]) {
      selectInteriorShip(details);
      goToSection('interior-'+details,document.querySelector('#interior-'+details));
    } else showSailing(voyages.findIndex(v => v.departure===details));
  }
});
collectionBody.addEventListener('click',event => {
  if (event.target.closest('a')) collection.close();
});
