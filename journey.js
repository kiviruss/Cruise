// Примеры, не путевые листы. null означает переход между стоянками.
const programs = {
  petersburg: ['moscow', 'uglich', null, 'goritsy', null, 'kizhi', null, 'petersburg'],
  nizhny: ['moscow', 'uglich', 'yaroslavl', 'ples', null, 'nizhny'],
  astrakhan: ['moscow', null, null, 'nizhny', null, 'kazan', null, 'samara', null, null, 'volgograd', null, 'astrakhan'],
  rostov: ['moscow', null, null, 'nizhny', null, 'kazan', null, null, 'volgograd', null, 'canal', null, 'rostov']
};
const chart = document.querySelector('.chart');
const fullChart = document.querySelector('#full-chart');
const expand = document.querySelector('#expand-chart');
const days = chart.querySelector('.days');
const previous = chart.querySelector('#prev-day');
const next = chart.querySelector('#next-day');
const preview = chart.querySelector('.preview');
let currentDay, boat, track, positions, distance, frame;
let boatScale = 1;
function scaleBoat() {
  boatScale = Math.max(.84, voyageMap.viewBox.baseVal.width / Math.max(1,mapPanel.clientWidth));
  boat.setAttribute('transform', (boat.getAttribute('transform') || '').replace(/scale\([^)]+\)/, 'scale('+boatScale+')'));
}

function startJourney() {
  stopPlayback();
  cancelAnimationFrame(frame);
  preview.hidden = true;
  const program = programs[currentRoute];
  chart.querySelector('#trip-name').textContent = 'Москва — ' + places[currentRoute].name;
  days.innerHTML = program.map((key,i) => `<button data-day="${i}" title="${key ? places[key].name : 'На воде'}">День ${i+1}</button>`).join('');
  days.scrollLeft = 0;
  track = document.createElementNS(voyageMap.namespaceURI,'path');
  track.setAttribute('d',routes[currentRoute].segments.map(id => riverSegments[id]).join(' '));
  const lengths = {moscow:0};
  distance = 0;
  voyageMap.querySelectorAll('.route-line').forEach((line,i) => {
    distance += line.getTotalLength();
    lengths[routes[currentRoute].segments[i]] = distance;
  });
  // Place sailing days along the actual curves between the two adjacent ports.
  positions = program.map((id,i) => {
    if (id) return lengths[id];
    let from = i, to = i;
    while (!program[from]) from--;
    while (!program[to]) to++;
    const start = lengths[program[from]];
    return start + (lengths[program[to]] - start) * (i-from)/(to-from);
  });
  distance = 0;
  voyageMap.insertAdjacentHTML('beforeend', `<g class="boat" aria-hidden="true">
    <circle r="14" fill="#a14026" stroke="#fff9ee" stroke-width="2"/>
    <path d="M-9 1H9L5 6H-5Z M-6 -4H5V0H-6Z M-3 -8H1V-5H-3Z" fill="#fff9ee"/>
  </g>`);
  boat = voyageMap.querySelector('.boat');
  scaleBoat();
  if (mapVisible) playAtlasMotion(voyageMap, [
    {transform:'scale(.88)',opacity:.45},
    {transform:'scale(1)',opacity:1}
  ],{duration:570,easing:'ease-out'});
}

function moveBoat(target, animate) {
  cancelAnimationFrame(frame);
  const start = performance.now(), origin = distance;
  function tick(now) {
    const t = !animate || atlasMotionPreference.matches ? 1 : Math.min(1, Math.max(0,now-start)/1050);
    distance = origin + (target-origin)*t*t*(3-2*t);
    const pt = track.getPointAtLength(distance);
    boat.setAttribute('transform',`translate(${pt.x} ${pt.y}) scale(${boatScale})`);
    if (t<1) frame = requestAnimationFrame(tick);
  }
  tick(start);
}

function showDay(i, animate) {
  currentDay = i;
  const program = programs[currentRoute];
  previous.disabled = !i;
  next.disabled = i === program.length-1;
  chart.querySelector('#trip-day').textContent = `День ${i+1} из ${program.length}`;
  for (const day of days.children) day.setAttribute('aria-pressed', Number(day.dataset.day)===i);
  const selected = days.children[i];
  days.scrollLeft = selected.offsetLeft - (days.clientWidth-selected.offsetWidth)/2;
  const atSea = !program[i];
  stopStory.hidden = atSea;
  if (atSea) {
    const to = program.slice(i).find(Boolean);
    portDetail.innerHTML = `<p class="eyebrow">Переход</p><h3>На воде</h3>
      <p class="port-summary">Позади — ${places[currentStop].name}. Впереди — ${places[to].name}.</p>
      <p class="port-summary">Сегодня можно провести день на палубе или выбрать место у окна в салоне.</p>
      <a class="text-link" href="#onboard">Посмотреть теплоходы</a>`;
    pressed(stopList,'[data-port]',null);
    pressed(voyageMap,'[data-port]',null);
  } else {
    portDetail.insertAdjacentHTML('afterbegin',`<a href="#stop-story" class="port-image"><img src="${storyPhoto.src}" alt="${storyPhoto.alt}"></a>`);
  }
  moveBoat(positions[i],animate);
  if (i===program.length-1) stopPlayback();
}

function selectDay(i) {
  const program = programs[currentRoute];
  if (i>=0 && i<program.length) setStop(program[i] || program.slice(0,i).filter(Boolean).at(-1),true,i);
}
previous.onclick = () => selectDay(currentDay-1);
next.onclick = () => selectDay(currentDay+1);
days.onclick = event => {
  if (event.target.matches('button')) selectDay(Number(event.target.dataset.day));
};

function collapseChart() {
  document.querySelector('#chart-home').append(chart);
  expand.textContent = 'Развернуть карту ⤢';
  fullChart.close();
  expand.focus({preventScroll:true});
}
expand.onclick = () => {
  if (fullChart.open) return collapseChart();
  fullChart.append(chart);
  expand.textContent = 'Закрыть карту ×';
  fullChart.showModal();
  expand.focus();
};
fullChart.oncancel = event => { event.preventDefault(); collapseChart(); };
chart.addEventListener('click',event => {
  if (fullChart.open && event.target.closest('a, #route-cta')) collapseChart();
},true);
chart.addEventListener('pointerover',event => {
  const point = event.target.closest('[data-port]');
  if (!point || event.pointerType !== 'mouse') return;
  const key = point.dataset.port;
  const item = stopStories[key];
  const rect = mapPanel.getBoundingClientRect();
  const x = event.clientX - rect.left;
  preview.style.left = Math.max(4,Math.min(x-80,rect.width-168))+'px';
  const y = event.clientY - rect.top;
  preview.style.top = (y>145 ? y-140 : Math.min(rect.height-124,y+18))+'px';
  preview.innerHTML = `<img alt="" src="assets/${key==='kizhi'?'kizhi':'stops/'+key}.webp">${places[key].name}<small>${item.photo.author} · ${item.photo.license}</small>`;
  preview.hidden = false;
});
chart.addEventListener('pointerout',event => {
  if (event.target.closest('[data-port]')) preview.hidden = true;
});

// User-initiated tour. Any manual step takes precedence.
const playTrip = document.querySelector('#play-trip');
let playback;
function stopPlayback() {
  clearInterval(playback);
  playback = null;
  playTrip.textContent = '▶ Весь путь';
}
playTrip.onclick = () => {
  if (playback) return stopPlayback();
  if (currentDay === programs[currentRoute].length-1) selectDay(0);
  playTrip.textContent = 'Ⅱ Пауза';
  playback = setInterval(() => selectDay(currentDay+1),3600);
  selectDay(currentDay+1);
};
chart.addEventListener('click',event => {
  if (!event.target.closest('#play-trip,#expand-chart')) stopPlayback();
},true);
chart.addEventListener('keydown',event => {
  if (event.target.closest('[data-port]')) stopPlayback();
});
document.addEventListener('visibilitychange',() => {
  if (document.hidden) stopPlayback();
});
new IntersectionObserver(([entry])=>{
  if (!entry.isIntersecting && !fullChart.open) stopPlayback();
}).observe(chart);
