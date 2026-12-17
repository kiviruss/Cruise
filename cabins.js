function cabinFacts(ship, room) {
  const [number, type] = room;
  const facts = {...ship.types[type]};
  if (ship === cabinData.mustai) {
    if (number === 255) Object.assign(facts,{area:'28',desc:'Панорамные окна, диван и душ.'});
    if (type === 6) facts.desc += ' Балкон ' + (number===258 ? 6 : 4) + ' м².';
  }
  if (ship === cabinData.korotkov) {
    if (number >= 205 && number <= 208) Object.assign(facts,{area:'16',desc:'Две сдвигаемые односпальные кровати, обзорное окно и сейф.'});
    if ([317,318].includes(number)) Object.assign(facts,{area:'6,3',desc:'Одно спальное место. В этой каюте нет трюмо.'});
    if ([359,360].includes(number)) facts.area = '24,8';
    if (number>=201 && number<=204) facts.area = '7,7';
  }
  if (ship === cabinData.rostropovich && [205,215,216,225,235].includes(number)) {
    facts.desc = 'Балкон. В этой каюте кровати не раздвигаются.';
  }
  return facts;
}

function populate(select, pairs) {
  select.replaceChildren(...pairs.map(([value, name]) => new Option(name, value)));
}
function shipOptions(select) {
  populate(select, Object.entries(cabinData).map(([id, ship]) => [id, ship.name]));
}

function mountCabins(root, onChoose) {
  const find = selector => root.querySelector(selector);
  const ships = find('.c-ship'), decks = find('.c-deck'), choices = find('.c-room');
  const panel = find('.plan-window'), strip = find('.plan-strip'), zoom = find('.c-zoom');
  const image = find('.cabin-photo img');
  const variant = find('.c-variant');
  let ship, deck, room;
  shipOptions(ships);

  function centerRoom() {
    find('.plan-hint').hidden = panel.scrollWidth <= panel.clientWidth;
    panel.scrollLeft = (room[2]+room[4]/2) * strip.clientWidth/ship.size[0] - panel.clientWidth/2;
  }
  // The deck plan groups both bed layouts under the same colour.
  function showPhoto(second = false) {
    const shared = ship === cabinData.rostropovich && room[1] === 4;
    const type = ship.types[second ? 5 : room[1]];
    image.src = type.photo;
    image.alt = ship.name + ' · ' + type.title;
    variant.hidden = !shared;
    if (shared) {
      image.alt += second ? ' · Двуспальная кровать' : ' · Две кровати';
      variant.textContent = second ? 'Показать две кровати' : 'Показать двуспальную кровать';
      variant.onclick = () => showPhoto(!second);
    }
  }
  function selectRoom(number, center = true) {
    room = deck.rooms.find(r => r[0] === Number(number)) || deck.rooms[0];
    choices.value = String(room[0]);
    for (const button of strip.querySelectorAll('button')) {
      const current = Number(button.dataset.room) === room[0];
      button.setAttribute('aria-pressed',String(current));
      button.tabIndex = current ? 0 : -1;
    }
    const facts = cabinFacts(ship, room);
    find('.c-code').textContent = 'Каюта № ' + room[0] + ' · ' + deck.title + ' палуба';
    find('h3').textContent = facts.title;
    find('.c-facts').textContent = facts.area + ' м²   ·   ' + facts.beds + (facts.beds==='1'?' гость':' гостя');
    find('.c-desc').textContent = facts.desc;
    find('.c-confirm').textContent = '';
    showPhoto();
    if (center) centerRoom();
  }
  function setDeck(index, number) {
    decks.value = String(index);
    deck = ship.decks[index];
    const [width,height] = ship.size;
    populate(choices,deck.rooms.map(r => [r[0], '№ ' + r[0] + ' · ' + ship.types[r[1]].title]));
    strip.style.aspectRatio = width + ' / 150';
    const plan = document.createElement('img');
    plan.alt = '';
    plan.src = ship.plan;
    plan.style.top = -100 * deck.top/150 + '%';
    plan.style.height = height * 100 / 150 + '%';
    strip.replaceChildren(plan);
    for (const [n,t,x,y,w,h] of deck.rooms) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.room = n;
      button.title = '№ ' + n + ' · ' + ship.types[t].title;
      button.setAttribute('aria-label', button.title);
      Object.assign(button.style, {left:x*100/width+'%', top:y*100/150+'%',width:w*100/width+'%',height:h*100/150+'%'});
      strip.append(button);
    }
    selectRoom(number);
  }
  function pick(id, number) {
    ship = cabinData[id];
    ships.value = id;
    find('.plan-source').href = ship.link;
    populate(decks,ship.decks.map((d,i)=>[i,d.title]));
    const i = ship.decks.findIndex(d => d.rooms.some(r=>r[0]===Number(number)));
    setDeck(Math.max(i,0),number);
  }
  ships.onchange = () => pick(ships.value);
  decks.onchange = () => setDeck(Number(decks.value));
  choices.onchange = () => selectRoom(choices.value);
  strip.onclick = e => {
    if (e.target.dataset.room) selectRoom(e.target.dataset.room,false);
  };
  strip.onkeydown = e => {
    if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const i = deck.rooms.indexOf(room) + (e.key==='ArrowRight' ? 1 : -1);
    if (!deck.rooms[i]) return;
    selectRoom(deck.rooms[i][0]);
    find('.plan-strip [aria-pressed=true]').focus({preventScroll:true});
  };
  zoom.onclick = () => {
    const big = strip.classList.toggle('zoomed');
    zoom.textContent = big ? 'Уменьшить схему' : 'Увеличить схему';
    zoom.setAttribute('aria-pressed', String(big));
    centerRoom();
  };
  find('.c-choose').onclick = () => {
    const result = onChoose(ships.value, room[0]);
    find('.c-confirm').textContent = result || '';
  };
  pick('pushkin');
  const resize = new ResizeObserver(centerRoom);
  resize.observe(panel);
  return {pick, dispose:()=>resize.disconnect()};
}

function mountRequest(root, trips, onPick) {
  const find = selector => root.querySelector(selector);
  const ships = find('.r-ship'), rooms = find('.r-room'), dates = find('.r-trip');
  const guests = find('.r-guests'), customer = find('.r-name'), contact = find('.r-contact');
  const form = find('form'), status = find('.r-status');
  shipOptions(ships);
  populate(guests, Array.from({length:8},(_,i)=>[i+1, String(i+1)]));
  function describe() {
    status.textContent = '';
    const ship = cabinData[ships.value];
    const room = ship.decks.flatMap(d=>d.rooms).find(r=>r[0]===Number(rooms.value));
    const facts = room && cabinFacts(ship,room);
    const capacity = facts ? Number(facts.beds.slice(-1)) : 0;
    find('.r-note').textContent = !facts ? 'Можно сохранить заявку без номера каюты.' :
      facts.title + ' · ' + facts.area + ' м². ' +
      (Number(guests.value)>capacity ? 'Для всех гостей потребуется дополнительное размещение. ' : '') +
      'Номер — пожелание. Наличие и цена не подтверждены.';
  }
  function setRequest(id, number = '', trip = '', count = null) {
    const ship = cabinData[id];
    ships.value = id;
    populate(dates,[['','Даты пока не выбраны'], ...trips.filter(t=>t.ship===id).map(t=>[t.id,t.label])]);
    dates.value = trip;
    const options = ship.decks.flatMap(d=>d.rooms.map(r=>[r[0],'№ '+r[0]+' · '+d.title]));
    populate(rooms,[['','Без номера'],...options]);
    rooms.value = String(number);
    if (count) guests.value = String(count);
    describe();
  }
  ships.onchange = () => { setRequest(ships.value); onPick(ships.value); };
  rooms.onchange = () => { describe(); onPick(ships.value,rooms.value); };
  guests.onchange = describe;
  form.oninput = event => {
    event.target.setCustomValidity('');
    status.textContent = '';
  };
  form.onsubmit = event => {
    event.preventDefault();
    const name = customer.value.trim(), value = contact.value.trim();
    const email = /^[\p{L}\d_%+'-]+(?:\.[\p{L}\d_%+'-]+)*@[\p{L}\d-]+(?:\.[\p{L}\d-]+)*\.[\p{L}]{2,}$/u.test(value);
    const phone = /^\+?[\d ()-]+$/.test(value) && /^\d{10,15}$/.test(value.replace(/\D/g,''));
    customer.setCustomValidity(/\p{L}/u.test(name) ? '' : 'Введите имя.');
    contact.setCustomValidity(email || phone ? '' : 'Укажите почту или телефон из 10–15 цифр.');
    if (!form.reportValidity()) return;
    const lines = [
      'Атлас рек · Демонстрационная заявка',
      'Заявка не отправлена. Бронирование не создано.',
      '', 'Имя — '+name, 'Контакт — '+value, 'Гостей — '+guests.value,
      'Теплоход — '+cabinData[ships.value].name,
      'Рейс из Москвы — '+dates.selectedOptions[0].text,
      'Каюта — '+rooms.selectedOptions[0].text, find('.r-note').textContent
    ];
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
    link.download = 'atlas-request-'+ships.value+'.txt';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    status.textContent = 'Файл подготовлен. Проверьте загрузки браузера.';
  };
  setRequest('pushkin');
  return setRequest;
}

// The booking draft stays in this page. No contact data is persisted.
const cabinRoot = document.querySelector('#cabins');
const requestRoot = document.querySelector('#request');
const requestTrips = voyages.map(v => ({
  ship: v.ship, id: v.departure, label: places[v.route].name + ' · ' + displayDates(v)
}));
const setRequest = mountRequest(requestRoot, requestTrips, (ship, number) => {
  picker.pick(ship, number);
});
const picker = mountCabins(cabinRoot, (ship, number) => {
  const keepDate = requestRoot.querySelector('.r-ship').value === ship;
  setRequest(ship, number, keepDate ? requestRoot.querySelector('.r-trip').value : '');
  openSunset();
});

// Expand the visible part of the cabin photograph into the river panorama.
// The browser keeps the outgoing page in a snapshot while the real form moves into place.
function openSunset() {
  const title = requestRoot.querySelector('#request-title');
  const photo = requestRoot.querySelector('.sun-photo');
  const root = document.documentElement;
  const frame = cabinRoot.querySelector('.cabin-photo').getBoundingClientRect();
  if (!document.startViewTransition || atlasMotionPreference.matches ||
      !photo.naturalWidth || frame.bottom < 64 || frame.top > innerHeight - 64 ||
      root.classList.contains('opening-sunset')) {
    goToSection('request', title);
    return;
  }
  const edges = [frame.top, root.clientWidth - frame.right, root.clientHeight - frame.bottom, frame.left];
  root.style.setProperty('--cabin-frame', edges.map(edge => Math.max(0, edge) + 'px').join(' '));
  const transition = document.startViewTransition(() => {
    root.classList.add('opening-sunset');
    goToSection('request', title, 'instant');
  });
  const skip = () => transition.skipTransition();
  const events = ['wheel', 'touchstart', 'keydown', 'pointerdown', 'resize'];
  for (const event of events) window.addEventListener(event, skip, { passive: true });
  atlasMotionPreference.addEventListener('change', skip);
  transition.finished.finally(() => {
    root.classList.remove('opening-sunset');
    root.style.removeProperty('--cabin-frame');
    for (const event of events) window.removeEventListener(event, skip);
    atlasMotionPreference.removeEventListener('change', skip);
  });
}

function browseCabins(ship, trip, guests) {
  const same = requestRoot.querySelector('.r-ship').value === ship;
  const number = same ? requestRoot.querySelector('.r-room').value : '';
  const date = same ? requestRoot.querySelector('.r-trip').value : '';
  setRequest(ship, number, trip || date, guests);
  picker.pick(ship, number);
  goToSection('cabins', document.querySelector('#cabin-title'));
}

document.querySelector('#interior-cabins').onclick = () => browseCabins(activeInteriorShip);
document.querySelector('#sailing-detail').addEventListener('click', event => {
  const link = event.target.closest('[data-pick-trip]');
  if (!link) return;
  const trip = voyages.find(v => v.departure === link.dataset.pickTrip);
  const guests = Number(sailingDetail.querySelector('.pass-stepper b').textContent);
  sailingDialog.close();
  browseCabins(trip.ship,trip.departure,guests);
});
