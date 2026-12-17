// The cover is a preview. Only an explicit action changes the map or the schedule.
(() => {
  const cover = document.querySelector('.cinema-cover');
  const scenes = cover.querySelector('.cinema-scenes');
  const image = cover.querySelector('img');
  const title = cover.querySelector('.cinema-title');
  const credit = cover.querySelector('.cinema-credit');
  const keys = ['all', ...Object.keys(routes)];
  let active;
  for (const [index, key] of keys.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.sceneRoute = key;
    const number = document.createElement('small');
    number.textContent = String(index).padStart(2, '0');
    number.setAttribute('aria-hidden', 'true');
    button.append(number, index ? places[key].name : 'Обзор');
    scenes.append(button);
    button.onclick = () => select(key);
  }

  function select(key) {
    if (key === active) return;
    const overview = key === 'all';
    const sailing = voyages.find(v => v.route === key);
    const photo = stopStories[key]?.photo;
    if (active) changePhoto(image, () => {
      image.src = overview ? 'assets/interiors/korotkov-view3.webp' : 'assets/stops/' + key + '.webp';
      image.style.objectPosition = overview ? '33% center' : photo.position;
    });
    for (const button of scenes.children) {
      button.setAttribute('aria-pressed', String(key === button.dataset.sceneRoute));
    }
    cover.querySelector('.cinema-kicker').textContent = overview
      ? 'Речные круизы  /  2027' : 'Из Москвы  /  ' + displayNights(sailing);
    if (overview) {
      const water = document.createElement('span');
      water.textContent = 'с воды';
      title.replaceChildren('Россия ', water);
    } else {
      title.textContent = places[key].name;
    }
    cover.querySelector('.cinema-note').textContent = overview
      ? 'От белых ночей Петербурга до берегов Дона'
      : routes[key].stops.slice(1, -1).map(id => places[id].name).join('  ·  ');
    cover.querySelector('.cinema-map').textContent = overview ? 'Все маршруты ↓' : 'На карте →';
    credit.replaceChildren();
    if (overview) {
      const source = document.createElement('a');
      source.href = 'https://vodohod.com/ships/korotkov/';
      source.textContent = '«Константин Коротков» · ВодоходЪ ↗';
      credit.append(source);
    } else {
      const source = routePicker.querySelector('[data-route="' + key + '"]').closest('.destination');
      credit.append(source.querySelector('.credits').cloneNode(true));
    }
    if (active) revealAtlasElement(title, {duration:520,offset:16});
    active = key;
  }

  cover.querySelector('.cinema-trips').onclick = () => showSailings({route:active});
  cover.querySelector('.cinema-map').onclick = () => {
    if (active === 'all') {
      goToSection('atlas', document.querySelector('#atlas-title'));
    } else {
      setRoute(active);
      goToSection('chart-home', document.querySelector('#trip-name'));
    }
  };
  select('all');
})();
