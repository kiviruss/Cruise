const places = {
  moscow: {
    name: 'Москва', x: 186, y: 276, label: [-12, 24, 'end'],
    summary: 'Начало путешествия у Северного речного вокзала. Если есть время до посадки, пройдитесь по парку и спуститесь к причалам.',
    sights: ['Северный речной вокзал', 'Парк у речного вокзала'], source: 'https://mosmuseum.ru/tours/p/river_station/'
  },
  uglich: {
    name: 'Углич', x: 290, y: 218, label: [-13, -12, 'end'],
    summary: 'Исторический центр встречает путешественников прямо у Волги. У причала начинается прогулка по кремлю.',
    sights: ['Угличский кремль', 'Церковь царевича Димитрия на Крови'], source: 'https://visituglich.ru/info/museums/muzej_kreml_v_ugliche/'
  },
  goritsy: {
    name: 'Горицы', x: 305, y: 143, label: [12, -9],
    summary: 'Стоянка на Шексне, откуда можно отправиться в Кириллов и осмотреть монастырь на берегу Сиверского озера.',
    sights: ['Кирилло-Белозерский монастырь в Кириллове'], source: 'https://kirmuseum.org/ru/muzeynie_kompleksi/ansambl_kirillo_belozerskogo_monastirya'
  },
  kizhi: {
    name: 'Кижи', x: 245, y: 65, label: [12, -11],
    summary: 'Остров в Онежском озере, известный ансамблем деревянного зодчества. Его силуэт виден ещё до швартовки.',
    sights: ['Кижский погост', 'Церковь Преображения Господня'], source: 'https://kizhi.karelia.ru/collections/arxitekturnyie-pamyatniki/ansambl-%C2%ABkizhskij-pogost%C2%BB'
  },
  petersburg: {
    name: 'Санкт-Петербург', x: 149, y: 109, label: [-12, -11, 'end'],
    summary: 'После прибытия стоит оставить время на Дворцовую площадь и прогулку вдоль Невы.',
    sights: ['Дворцовая площадь', 'Эрмитаж'], source: 'https://www.gov.spb.ru/gov/otrasl/c_information/news/293303/'
  },
  yaroslavl: {
    name: 'Ярославль', x: 344, y: 217, label: [2, -15],
    summary: 'На Стрелке сходятся Волга и Которосль. От набережной легко продолжить прогулку по историческому центру.',
    sights: ['Стрелка', 'Церковь Ильи Пророка'], source: 'https://yarkremlin.ru/museum/tserkov-ili-proroka/'
  },
  ples: {
    name: 'Плёс', x: 394, y: 235, label: [5, -12],
    summary: 'Волжские холмы, старые улицы и пейзажи, которые писал Исаак Левитан.',
    sights: ['Дом-музей Исаака Левитана', 'Вид с Соборной горы'], source: 'https://visitivanovo.ru/see-ples'
  },
  nizhny: {
    name: 'Нижний Новгород', x: 441, y: 261, label: [0, 25, 'middle'],
    summary: 'С высокого берега открывается вид на Волгу и Оку. Прогулку можно начать у кремля и продолжить по Чкаловской лестнице.',
    sights: ['Нижегородский кремль', 'Чкаловская лестница'], source: 'https://kremlnn.ru/public-spaces/chkalovskaya-lestnica'
  },
  kazan: {
    name: 'Казань', x: 576, y: 245, label: [12, -12],
    summary: 'Главный ансамбль города расположен на холме над Казанкой. За кремлёвскими стенами соседствуют мечеть и православный собор.',
    sights: ['Казанский кремль', 'Мечеть Кул-Шариф'], source: 'https://www.visit-tatarstan.com/places/sightseeings/kazanskiy-kreml/'
  },
  samara: {
    name: 'Самара', x: 632, y: 299, label: [12, 5],
    summary: 'Купеческие особняки и длинная набережная Волги. Для короткой прогулки подойдёт исторический центр.',
    sights: ['Особняк Клодта', 'Волжская набережная'], source: 'https://visit-samara.ru/places/klodts-mansion'
  },
  volgograd: {
    name: 'Волгоград', x: 541, y: 368, label: [13, -13],
    summary: 'Два ключевых места для знакомства с историей города: мемориал на Мамаевом кургане и панорама Сталинградской битвы.',
    sights: ['Мамаев курган', 'Музей-панорама «Сталинградская битва»'], source: 'https://stalingrad-battle.ru/'
  },
  astrakhan: {
    name: 'Астрахань', x: 627, y: 439, label: [12, 3],
    summary: 'Финал путешествия по Волге. Над белыми стенами кремля возвышается Успенский собор.',
    sights: ['Астраханский кремль', 'Успенский собор'], source: 'https://www.culture.ru/institutes/10076/ansambl-astrakhanskogo-kremlya'
  },
  canal: {
    name: 'Волго-Донской канал', x: 491, y: 389, label: [-8, -15, 'end'],
    summary: 'Участок пути между Волгой и Доном. С палубы можно увидеть, как теплоход проходит шлюзы.',
    sights: ['Шлюзы Волго-Донского канала'], source: 'https://cruiseinform.ru/catalog/6/vdsk/vdsk1/', underway: true
  },
  rostov: {
    name: 'Ростов-на-Дону', x: 429, y: 413, label: [-11, 23, 'end'],
    summary: 'После прибытия пройдитесь по набережной Дона и поднимитесь по Соборному переулку в старый центр.',
    sights: ['Донская набережная', 'Кафедральный собор Рождества Пресвятой Богородицы'], source: 'https://tourism.rostov-gorod.ru/meet-rostov-on-don/'
  }
};

const riverSegments = {
  uglich: 'M186 276 C197 259 194 252 208 246 S230 248 237 231 S260 228 269 220 S281 223 290 218',
  goritsy: 'M290 218 C297 207 279 197 288 184 S306 177 303 162 S312 152 305 143',
  kizhi: 'M305 143 C298 130 282 130 286 114 S276 99 265 101 S262 75 245 65',
  petersburg: 'M245 65 C226 63 231 102 219 116 S212 130 202 122 S185 121 184 113 S159 119 149 109',
  yaroslavl: 'M290 218 C303 204 305 203 312 211 S324 223 344 217',
  ples: 'M344 217 C359 216 361 226 378 228 S384 238 394 235',
  nizhny: 'M394 235 C412 231 415 236 421 249 S431 247 441 261',
  kazan: 'M441 261 C465 275 471 249 490 256 S513 257 523 245 S547 242 556 248 S572 251 576 245',
  samara: 'M576 245 C593 242 594 258 600 270 S626 269 628 283 S618 299 632 299',
  volgograd: 'M632 299 C629 312 607 313 609 327 S595 339 584 335 S565 359 555 356 S541 359 541 368',
  astrakhan: 'M541 368 C545 379 554 377 565 381 S566 392 580 394 S582 415 598 414 S611 432 627 439',
  canal: 'M541 368 C534 375 513 369 509 380 S500 392 491 389',
  rostov: 'M491 389 C480 387 482 406 469 405 S443 423 429 413'
};

const northbound = ['uglich', 'goritsy', 'kizhi', 'petersburg'];
const upperVolga = ['uglich', 'yaroslavl', 'ples', 'nizhny'];
const commonVolga = [...upperVolga, 'kazan', 'samara', 'volgograd'];
const routes = {
  petersburg: { segments: northbound, stops: ['moscow', ...northbound] },
  nizhny: { segments: upperVolga, stops: ['moscow', ...upperVolga] },
  astrakhan: { segments: [...commonVolga, 'astrakhan'], stops: ['moscow', 'nizhny', 'kazan', 'samara', 'volgograd', 'astrakhan'] },
  rostov: { segments: [...commonVolga, 'canal', 'rostov'], stops: ['moscow', 'nizhny', 'kazan', 'volgograd', 'canal', 'rostov'] }
};

const cruiseShips = {
  pushkin: 'Александр Пушкин',
  rostropovich: 'Мстислав Ростропович',
  korotkov: 'Константин Коротков',
  mustai: 'Мустай Карим'
};

// Демонстрационные данные. Стоимость хранится в рублях за одного гостя.
const voyages = [
  { route: 'nizhny', departure: '2027-05-14', arrival: '2027-05-19', ship: 'pushkin', cabin: 'Стандарт', price: 138000 },
  { route: 'petersburg', departure: '2027-05-23', arrival: '2027-05-30', ship: 'rostropovich', cabin: 'Делюкс', price: 192000 },
  { route: 'astrakhan', departure: '2027-06-02', arrival: '2027-06-14', ship: 'mustai', cabin: 'Делюкс', price: 279000 },
  { route: 'petersburg', departure: '2027-06-18', arrival: '2027-06-25', ship: 'mustai', cabin: 'Делюкс', price: 214000 },
  { route: 'nizhny', departure: '2027-06-26', arrival: '2027-07-01', ship: 'korotkov', cabin: 'Полулюкс', price: 154000 },
  { route: 'rostov', departure: '2027-07-04', arrival: '2027-07-16', ship: 'rostropovich', cabin: 'Полулюкс', price: 305000 },
  { route: 'astrakhan', departure: '2027-07-25', arrival: '2027-08-06', ship: 'mustai', cabin: 'Делюкс', price: 289000 },
  { route: 'petersburg', departure: '2027-08-02', arrival: '2027-08-09', ship: 'rostropovich', cabin: 'Делюкс', price: 205000 },
  { route: 'nizhny', departure: '2027-08-19', arrival: '2027-08-24', ship: 'pushkin', cabin: 'Полулюкс', price: 149000 },
  { route: 'rostov', departure: '2027-08-29', arrival: '2027-09-10', ship: 'korotkov', cabin: 'Полулюкс', price: 294000 },
  { route: 'petersburg', departure: '2027-09-08', arrival: '2027-09-15', ship: 'korotkov', cabin: 'Стандарт', price: 182000 },
  { route: 'astrakhan', departure: '2027-09-19', arrival: '2027-10-01', ship: 'mustai', cabin: 'Делюкс', price: 262000 }
];
