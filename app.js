{
var CARDS = {
R01: { title: 'Кажется, дел стало слишком много?', obs: 'Ты отмечаешь высокую нагрузку и много дел.', body: 'Когда дел становится много, бывает сложно даже понять, с чего начать. Кажется, что нужно успеть всё и сразу, а от этого становится ещё тяжелее. Попробуй немного разгрузить голову: выпиши на лист или в заметки всё, что сейчас требует твоего внимания. Не нужно сразу расставлять приоритеты, просто перенеси мысли на бумагу. Затем посмотри на список и выбери одно дело, с которого действительно стоит начать. Остальное может немного подождать. Необязательно разбираться со всем прямо сейчас.', short: 'Выпиши всё, что тебя беспокоит, и выбери одно дело, которым займёшься первым.', why: 'Ты отметила высокую нагрузку и большое количество дел (или учёбу/работу), а сейчас тебе важнее либо решить проблему, либо восстановить силы. Выгрузка задач на бумагу снижает ощущение перегруза и помогает мозгу перестать держать всё в голове.' },
R02: { title: 'Трудно начать дело?', obs: 'Ты отмечаешь, что на состояние влияет учёба.', body: 'Иногда самое сложное — не сама задача, а первый шаг к ней. Особенно если впереди много работы и непонятно, как к ней подступиться. Попробуй немного упростить себе начало: не думай о том, как закончить всё целиком, а выбери одно небольшое действие. Например, открой документ, найди нужный материал или напиши первые несколько предложений. Удели этому всего 10 минут. Возможно, когда ты начнёшь, продолжить будет уже не так сложно. А если нет — ничего страшного, первый шаг уже сделан!', short: 'Выдели 10 минут на самое простое действие, с которого можно начать задачу.', why: 'День был сильно загружен, а тебе сейчас нужнее решить проблему или пока неясно, с чего начать. Маленький конкретный шаг снижает сопротивление и часто запускает дальнейшее действие.' },
R04: { title: 'Тревожно перед важным событием?', obs: 'Ты отмечаешь тревогу перед конкретным событием.', body: 'Перед важными событиями легко начать представлять всё, что может пойти не так. Иногда такие мысли только усиливают тревогу и мешают сосредоточиться на подготовке. Попробуй подумать не только о том, чего ты боишься, но и о том, как можешь себе помочь. Например, если во время выступления забудешь мысль, можно посмотреть в план и продолжить со следующего пункта. Если не знаешь ответа на экзамене — перейти к следующему вопросу и вернуться позже. Необязательно предусмотреть всё. Иногда достаточно знать, что у тебя есть план действий даже на случай неожиданностей.', short: 'Подумай, что будешь делать, если произойдёт то, чего ты сейчас опасаешься.', why: 'На состояние влияет учёба, и есть тревога перед конкретным событием. План «если — то» снижает ощущение беспомощности и даёт чувство контроля.' },
R05: { title: 'Не получается перестать беспокоиться о будущем?', obs: 'Ты отмечаешь переживания о будущем.', body: 'Бывает, что тревожные мысли звучат настолько убедительно, будто всё плохое уже произошло. Но ожидание неприятного события ещё не означает, что оно действительно случится. Попробуй немного разобраться в своих переживаниях. Запиши, что тебе точно известно, а что пока остаётся только предположением или страхом. Затем подумай, есть ли что-то, что ты можешь сделать сейчас, чтобы повлиять на ситуацию. Не нужно заставлять себя мыслить исключительно позитивно. Гораздо полезнее увидеть происходящее более ясно.', short: 'Раздели свои мысли на две группы: что ты точно знаешь и чего только опасаешься.', why: 'Сильнее всего влияет неопределённость и переживания о будущем. Разделение фактов и предположений уменьшает катастрофизацию и возвращает ощущение ясности.' },
R09: { title: 'Не хватает общения и близости?', obs: 'Ты отмечаешь, что не хватает общения.', body: 'Иногда даже среди большого количества людей можно чувствовать себя одиноко. Возможно, сейчас тебе не хватает общения с кем-то, с кем можно поделиться мыслями, посмеяться или просто провести время. Если есть такой человек, попробуй написать ему первым. Необязательно придумывать особенный повод: можно предложить созвониться, сходить за кофе или вместе посмотреть фильм. А если сейчас тебе не хватает новых знакомств, присмотрись к занятиям, которые тебе интересны: курсам, творческим встречам, клубам по интересам. Иногда близкое общение начинается с совершенно обычного знакомства.', short: 'Напиши человеку, с которым тебе хотелось бы провести время, и предложи встретиться.', why: 'Сильнее всего влияет одиночество или нехватка общения, и тебе сейчас нужнее почувствовать контакт. Адресное небольшое действие быстрее возвращает ощущение связи, чем ожидание.' },
R18: { title: 'Не получается наладить сон?', obs: 'Ты несколько дней отмечаешь, что спишь мало.', body: 'Качественный сон влияет не только на физическое самочувствие, но и на настроение, концентрацию и способность справляться с повседневными задачами. Если в последнее время режим сбился, не обязательно пытаться изменить всё за один день. Начни с небольшого шага: выбери комфортное и реалистичное время подъёма и постарайся придерживаться его. Утром полезно немного побыть при дневном свете, а вечером постепенно переключиться с рабочих и учебных дел на отдых. Если уснуть сразу не получается, не ругай себя за это. Попробуй заняться чем-нибудь спокойным при приглушённом освещении. Если проблемы со сном сохраняются и мешают повседневной жизни, стоит обсудить их со специалистом.', short: 'Попробуй выбрать комфортное время подъёма и придерживаться его в ближайшие дни.', why: 'Сильнее всего влияет недостаток сна и отдыха, и сон сегодня был плохим. Стабильный подъём — один из самых рабочих способов начать выравнивать режим.' },
R20: { title: 'Всё начинает раздражать?', obs: 'Ты отмечаешь конфликт или раздражение.', body: 'Раздражение не всегда возникает без причины. Часто за ним скрывается усталость, нехватка времени, нарушенные договорённости или ощущение, что с твоим мнением не считаются. Попробуй немного разобраться, что именно вызвало такую реакцию. Возможно, тебе не хватает личного пространства, хочется больше определённости или важно, чтобы окружающие учитывали твои планы. Когда поймёшь, что именно тебя беспокоит, будет проще объяснить это другим. Например, попросить заранее предупреждать об изменениях или выделить немного времени, когда тебя никто не отвлекает.', short: 'Попробуй понять, чего тебе сейчас не хватает и что именно вызывает раздражение.', why: 'На состояние повлиял конфликт, а нагрузка высокая. Понимание реальной потребности за раздражением помогает снизить его интенсивность.' },
R22: { title: 'Хочешь понять, что делает твои дни лучше?', obs: 'Сегодня ты отмечаешь хорошее состояние.', body: 'Здорово, когда день складывается именно так, как хотелось бы. Иногда полезно ненадолго остановиться и подумать, что помогло тебе почувствовать себя лучше. Может быть, это была приятная встреча, интересная задача, прогулка, свободное время или просто ощущение, что сегодня всё получилось. Попробуй запомнить, какие моменты особенно повлияли на твоё настроение. Возможно, некоторые из них получится повторить в ближайшие дни.', short: 'Вспомни один момент сегодняшнего дня, который сделал тебя счастливее, и запиши его в дневник.', why: 'Самочувствие сегодня хорошее. Фиксация того, что работает, помогает повторять полезные моменты осознанно.' },
R24: { title: 'Чувствуешь сильное эмоциональное напряжение?', obs: 'Ты отмечаешь сильное напряжение и мало сил.', body: 'Когда эмоций становится слишком много, бывает сложно собраться с мыслями и понять, что делать дальше. Если тебе сейчас это подходит, попробуй ненадолго переключить внимание на окружающий мир. Посмотри вокруг и найди пять предметов, которые можешь увидеть, прислушайся к звукам и обрати внимание на то, что тебя окружает. Можно также налить себе воды, перейти в более спокойное место или написать человеку, рядом с которым ты чувствуешь себя комфортно. Необязательно сразу пытаться разобраться во всех переживаниях. Иногда сначала достаточно немного снизить напряжение и дать себе время.', short: 'Посмотри вокруг, найди пять предметов и выбери одно небольшое действие, которое поможет тебе сейчас.', why: 'Состояние сейчас очень тяжёлое, а тебе нужнее восстановить силы. Заземление через органы чувств быстро снижает уровень перевозбуждения нервной системы.' }
};
var MEDIA = {
R01: [['Книга', 'Оливер Беркман — «Четыре тысячи недель»', 'Помогает пересмотреть отношение к ограниченному времени и выбору приоритетов.'], ['Фильм', '«Дьявол носит Prada»', 'Художественная иллюстрация того, как размытые границы превращают работу в бесконечную гонку.'], ['Статья', '«Осознанная саморегуляция как ресурс преодоления стресса и достижения субъективного благополучия»', 'О саморегуляции как осознанном управлении поведением в стрессе.']],
R02: [['Книга', 'Джеймс Клир — «Атомные привычки»', 'Понятная модель того, как снизить порог входа в действие.'], ['Фильм', '«Невероятная жизнь Уолтера Митти»', 'Переход от фантазий о действии к реальному опыту.'], ['Статья', '«Психологические предикторы прокрастинации студентов-психологов»', 'Прокрастинация через тревожность, перфекционизм и стресс, а не через «лень».']],
R04: [['Книга', 'Расс Хэррис — «Ловушка счастья»', 'Почему борьба с тревожными мыслями превращается в борьбу с собой.'], ['Фильм', '«Король говорит!»', 'Как тревога в ситуации оценки влияет на поведение.'], ['Статья', '«Психологические, психофизиологические и психоэндокринные основы принятия решений»', 'Почему в напряжённом состоянии сложнее выбрать следующий шаг.']],
R05: [['Книга', 'Роберт Лихи — «Свобода от тревоги»', 'О тревожном прогнозировании и непереносимости неопределённости.'], ['Фильм', '«Всё везде и сразу»', 'Иллюстрация перегрузки сценариями и невозможности всё контролировать.'], ['Статья', '«Осознанная саморегуляция как ресурс преодоления стресса и достижения субъективного благополучия»', 'Чем действие отличается от бесконечного прокручивания сценариев.']],
R09: [['Книга', 'Йоханн Хари — «Потерянные связи»', 'Одиночество как состояние, связанное с качеством связей и средой.'], ['Фильм', '«1+1»', 'О значимости контакта и совместного опыта.'], ['Статья', '«Отношение к одиночеству: поведенческие стратегии как ресурсы преодоления»', 'О стратегиях совладания с одиночеством.']],
R18: [['Книга', 'Мэттью Уокер — «Зачем мы спим»', 'О роли сна для мозга, памяти и эмоций. Отдельные утверждения стоит воспринимать критически.'], ['Фильм', '«Бессонница» (2002)', 'Художественный пример того, как недосып влияет на человека.'], ['Статья', 'Sleep problems — NHS', 'О причинах нарушений сна, полезных привычках и о том, когда обратиться к врачу.']],
R20: [['Книга', 'Харриет Лернер — «Танец гнева»', 'О гневе, нарушении границ и способах выражать недовольство.'], ['Фильм', '«Головоломка 2» (2024)', 'О функциях эмоций и о том, почему их не стоит подавлять.'], ['Статья', 'Assertiveness — Centre for Clinical Interventions', 'Как обозначать свои потребности без агрессии.']],
R22: [['Книга', 'Соня Любомирски — «Психология счастья. Новый подход»', 'О привычках, которые помогают замечать хорошее.'], ['Фильм', '«Идеальные дни» (2023)', 'О внимании к небольшим приятным событиям в обычном дне.'], ['Статья', 'Savoring: A New Model of Positive Experience', 'Брайант и Верофф о том, как замечать и сохранять положительные переживания.']],
R24: [['Книга', 'Маккей, Вуд, Брантли — The Dialectical Behavior Therapy Skills Workbook', 'Практические навыки переносимости дистресса и эмоциональной регуляции.'], ['Фильм', '«Мой мальчик» (2002)', 'Об эмоциональной изоляции и контакте с другими.'], ['Статья', 'Doing What Matters in Times of Stress — ВОЗ', 'Упражнения на заземление и дистанцирование от тяжёлых мыслей.']]
};
var SUPPORT = {
anx: ['Волноваться перед важным — нормально: это значит, что тебе не всё равно. Чтобы справиться, не обязательно чувствовать себя уверенно.', 'Ты уже много сделала для подготовки, даже если сейчас так не кажется. Завтра можно опереться на то, что ты знаешь.'],
tired: ['Похоже, последние дни были тяжёлыми. Усталость — это сигнал, а не слабость. Сегодня можно сделать меньше и всё равно двигаться вперёд.', 'Ты заметила, как тебе сейчас, и это уже забота о себе. Отдых тоже считается делом.'],
low: ['Сегодня непростой день, и это нормально. Не каждый день обязан быть продуктивным.', 'Тяжёлые состояния проходят, даже если сейчас в это сложно поверить. Ты не обязана справляться со всем сразу.'],
good: ['Здорово, что сегодня так! Заметь, что помогло, — это пригодится в другие дни.', 'Хорошие дни тоже стоит отмечать: так проще понять, что тебя поддерживает.']
};
var STOPS = [[169, 163, 189], [143, 176, 242], [195, 178, 250], [255, 201, 139], [255, 224, 113]];
const SLIDERS = [
  { key: 'sleep', q: 'Сколько ты спала сегодня?', labels: ['Почти не спала', 'Мало', 'Немного', 'Нормально', 'Выспалась'], lo: '3 ч', hi: '12 ч', w: v => v / 100, txt: v => hours(v).toString().replace('.', ',') + ' ч' },
  { key: 'quality', q: 'Как ты выспалась?', labels: ['Разбитая', 'Сонная', 'Нормально', 'Бодрая', 'Полна сил'], lo: 'разбитая', hi: 'полна сил', w: v => v / 100 },
  { key: 'feel', q: 'Как ты себя чувствуешь?', labels: ['Опустошённо', 'Грустно', 'Тревожно', 'Спокойно', 'Хорошо', 'Радостно', 'Отлично'], lo: 'очень плохо', hi: 'отлично', w: v => v / 100 },
  { key: 'load', q: 'Насколько ты загружена сегодня?', labels: ['Совсем свободна', 'Спокойно', 'Нормально', 'Много дел', 'Перегружена'], lo: 'свободна', hi: 'перегружена', w: v => 1 - v / 100 },
  { key: 'social', q: 'Сколько сегодня было общения?', labels: ['Совсем одна', 'Мало', 'В меру', 'Много', 'Слишком много'], lo: 'никого', hi: 'слишком много', w: v => 1 - Math.abs(v - 50) / 60 }
];
const WSL = { key: 'wfreq', q: 'Как часто ты выполняла наши рекомендации?', labels: ['Никогда', 'Редко', 'Иногда', 'Часто', 'Каждый раз'], lo: 'никогда', hi: 'каждый раз', w: v => v / 100 };
const DECKS = {
  care: { q: 'Как ты заботилась о себе сегодня?', hint: 'Смахни вправо, если про тебя, и влево, если нет', items: [['Пила достаточно воды', 'water'], ['Нормально поела', 'food'], ['Была на свежем воздухе', 'air'], ['Двигалась или гуляла', 'move'], ['Делала что-то для удовольствия', 'fun'], ['Отдыхала без телефона', 'rest']] },
  infl: { q: 'Что сегодня повлияло на твоё состояние?', hint: 'Смахни вправо всё, что про тебя', items: [['Учёба или работа', 'work'], ['Много дел, не успеваю', 'many'], ['Волнуюсь перед экзаменом', 'event'], ['Переживаю о будущем', 'future'], ['Не хватает общения', 'lonely'], ['Конфликт или ссора', 'irritated'], ['Сильное напряжение', 'tension'], ['Ничего особенного', 'none']] }
};
const FMT = [['rec', 'Рекомендация', 'Один конкретный шаг на сегодня и объяснение, почему именно он'], ['sup', 'Поддержка', 'Тёплые слова без советов и заданий']];
const NEEDS = [['Решить проблему', 'Разобраться, что делать дальше'], ['Восстановить силы', 'Отдохнуть и выдохнуть'], ['Почувствовать контакт', 'Побыть с кем-то'], ['Отвлечься', 'Переключиться на другое'], ['Пока не знаю', 'Подберём вместе']];
const RES = [['2 минуты', '2 мин', 'совсем чуть-чуть'], ['10 минут', '10 мин', 'небольшая пауза'], ['30 минут и больше', '30+ мин', 'есть время'], ['Сейчас нет ресурса', 'Нет сил', 'только самое лёгкое']];
const RATES = ['Полезные', 'Приятные', 'Банальные', 'Не про меня'];
const RED = ['не хочу жить', 'покончить', 'убить себя', 'навредить себе', 'суицид'];
const LABELS = { water: 'Пила воду', food: 'Нормально поела', air: 'Свежий воздух', move: 'Двигалась', fun: 'Что-то для удовольствия', rest: 'Отдых без телефона', work: 'Учёба или работа', many: 'Много дел', event: 'Волнение перед экзаменом', future: 'Переживания о будущем', lonely: 'Не хватает общения', irritated: 'Конфликт', tension: 'Сильное напряжение', none: 'Ничего особенного' };
const KEY = 'mood-proto-v2';
const QNAMES = ['Сон', 'Как выспалась', 'Самочувствие', 'Загруженность', 'Общение', 'Забота о себе', 'Что повлияло', 'Формат', 'Что нужнее', 'Время'];

const hours = v => Math.round((3 + v / 100 * 9) * 2) / 2;
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const label = (cfg, v) => cfg.labels[Math.min(cfg.labels.length - 1, Math.floor(v / 100 * cfg.labels.length))];
function emo(w) { w = Math.max(0, Math.min(1, w)); const p = w * 4, i = Math.min(3, Math.floor(p)), t = p - i, a = STOPS[i], b = STOPS[i + 1]; return 'rgb(' + [0, 1, 2].map(k => Math.round(a[k] + (b[k] - a[k]) * t)).join(',') + ')'; }
function cat(w) {
  const my = 116 + (w - 0.5) * 40, br = (0.5 - w) * 18, eye = 4 + w * 6, bl = Math.max(0, (w - 0.55) * 2.2);
  return '<polygon points="30,70 42,8 80,48" fill="#fff" stroke="#1E1A2E" stroke-width="5" stroke-linejoin="round"/><polygon points="150,70 138,8 100,48" fill="#fff" stroke="#1E1A2E" stroke-width="5" stroke-linejoin="round"/>' +
    '<ellipse cx="90" cy="100" rx="72" ry="60" fill="#fff" stroke="#1E1A2E" stroke-width="5"/>' +
    `<path d="M50 74 L72 ${(74 - br).toFixed(1)}" stroke="#1E1A2E" stroke-width="5" stroke-linecap="round"/><path d="M130 74 L108 ${(74 - br).toFixed(1)}" stroke="#1E1A2E" stroke-width="5" stroke-linecap="round"/>` +
    `<ellipse cx="62" cy="95" rx="7" ry="${eye.toFixed(1)}" fill="#1E1A2E"/><ellipse cx="118" cy="95" rx="7" ry="${eye.toFixed(1)}" fill="#1E1A2E"/>` +
    `<ellipse cx="44" cy="116" rx="11" ry="7" fill="#F29BB5" opacity="${bl.toFixed(2)}"/><ellipse cx="136" cy="116" rx="11" ry="7" fill="#F29BB5" opacity="${bl.toFixed(2)}"/>` +
    `<path d="M84 108 L96 108 L90 115 Z" fill="#F29BB5"/><path d="M70 120 Q90 ${my.toFixed(1)} 110 120" fill="none" stroke="#1E1A2E" stroke-width="5" stroke-linecap="round"/>`;
}

const fresh = () => ({ day: 1, days: [], d: null, screen: 'home', step: 1, ci: 0, chat: [{ from: 'bot', text: 'Привет! Я помощник. Я анализирую твои отметки, предлагаю советы и могу просто выслушать. Выбери готовый вопрос внизу или напиши своими словами.' }], pending: '', weeklyDone: false, wstep: 0, rates: [], wfreq: 50, wtext: '', open: -1, why: false, media: false, si: 0, resetArm: false, set: defSet() });
function defSet() { const d = new Date(); d.setDate(d.getDate() - 10); return { cycle: false, start: d.toISOString().slice(0, 10), len: 28, mlen: 5, text: false }; }
let S = null;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!S || !Array.isArray(S.days)) S = fresh();
if (!S.set) S.set = defSet();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const newDraft = () => ({ sleep: 50, quality: 50, feel: 50, load: 50, social: 50, care: [], infl: [], fmt: [], need: [], res: '', cards: [], ki: 0, choice: '', feedback: '', note: '', texts: {}, cycle: null });
const today = () => S.days[S.day - 1];
const curCard = e => e && e.cards.length ? e.cards[e.ki % e.cards.length] : null;

function pickCards(d) {
  const sig = d.infl, out = [], add = id => { if (!out.includes(id)) out.push(id); };
  const bad = S.days.filter(x => x.feedback === 'Стало хуже').map(curCard);
  if (d.feel >= 65 && !sig.some(x => x !== 'none' && x !== 'work')) add('R22');
  if (sig.includes('tension') && (d.feel < 35 || d.quality < 35)) add('R24');
  [['event', 'R04'], ['future', 'R05'], ['many', 'R01'], ['lonely', 'R09'], ['irritated', 'R20'], ['tension', 'R24']].forEach(m => { if (sig.includes(m[0])) add(m[1]); });
  if (hours(d.sleep) < 6) add('R18');
  if (d.load > 70) add('R01');
  if (d.need.includes('Почувствовать контакт') || d.social < 20) add('R09');
  if (sig.includes('work') || d.need.includes('Решить проблему')) add('R02');
  if (d.need.includes('Восстановить силы') && d.feel < 40) add('R24');
  ['R01', 'R18', 'R24', 'R22'].forEach(add);
  const ok = out.filter(c => !bad.includes(c));
  return ok.length ? ok : out;
}
function supportKey(e) { if (e.infl.includes('event') || e.infl.includes('future')) return 'anx'; if (e.feel >= 65) return 'good'; if (e.quality < 40 || e.sleep < 34) return 'tired'; return 'low'; }
function cycleInfo(day) {
  const c = S.set; if (!c.cycle || !c.start) return null;
  const st = new Date(c.start + 'T00:00:00'), now = new Date(); now.setHours(0, 0, 0, 0);
  if (isNaN(st)) return null;
  const len = Math.max(20, Math.min(45, +c.len || 28)), ml = Math.max(2, Math.min(10, +c.mlen || 5));
  const diff = Math.floor((now - st) / 864e5) + (day - 1);
  const cd = ((diff % len) + len) % len + 1;
  const phase = cd <= ml ? 'менструация' : cd < len - 15 ? 'фолликулярная фаза' : cd <= len - 12 ? 'овуляция' : 'лютеиновая фаза';
  return { day: cd, phase, len };
}
const avg = a => a.reduce((s, x) => s + x, 0) / a.length;
function insight() {
  const D = S.days; if (D.length < 4) return null;
  const lo = D.filter(x => hours(x.sleep) < 6), hi = D.filter(x => hours(x.sleep) >= 6);
  if (lo.length && hi.length && avg(hi.map(x => x.feel)) - avg(lo.map(x => x.feel)) >= 10) return 'В дни, когда ты спала меньше 6 часов, самочувствие было ниже';
  const ll = D.filter(x => x.load > 60), lh = D.filter(x => x.load <= 60);
  if (ll.length && lh.length && avg(lh.map(x => x.feel)) - avg(ll.map(x => x.feel)) >= 10) return 'В дни с большой нагрузкой самочувствие было ниже';
  const best = D.reduce((b, x, i) => x.feel > D[b].feel ? i : b, 0), care = D[best].care.map(k => LABELS[k].toLowerCase());
  return 'Лучше всего ты чувствовала себя в день ' + (best + 1) + (care.length ? ': ' + care.slice(0, 2).join(', ') : '');
}

const NAV = [['home', 'Сегодня', '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>'], ['diary', 'Дневник', '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><path d="M9 8h6"/>'], ['bot', 'Помощник', '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/>']];
const nav = () => '<nav>' + NAV.map(n => `<button data-a="go" data-v="${n[0]}" class="${S.screen === n[0] || (S.screen === 'entry' && n[0] === 'diary') ? 'on' : ''}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n[2]}</svg>${n[1]}</button>`).join('') + '</nav>';
const dot = e => e ? emo(e.feel / 100) : '';

function vHome() {
  const t = today(), n = S.days.length, ins = insight(), prev = S.day > 1 ? S.days[S.day - 2] : null;
  const sheet = prev && prev.fmt.includes('rec') && !prev.feedback && !t;
  const cy = cycleInfo(S.day);
  let h = `<div class="scr"><div class="top"><h1>День ${S.day}</h1><span style="display:flex;gap:8px;align-items:center"><span class="pill">${n} ${n === 1 ? 'день' : n >= 2 && n <= 4 ? 'дня' : 'дней'} с нами</span><button class="gear" data-a="go" data-v="settings" aria-label="Настройки"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button></span></div>`;
  if (cy) h += `<span class="chip">Цикл: день ${cy.day}, ${cy.phase} (примерно)</span>`;
  h += '<div class="card"><span class="mut" style="font-weight:600">Моя неделя</span><div class="week">' + Array.from({ length: 7 }, (_, i) => `<span><i style="${S.days[i] ? 'background:' + dot(S.days[i]) : ''}"></i>Д${i + 1}</span>`).join('') + '</div></div>';
  h += ins ? `<div class="hero"><small>Аналитика открыта · инсайт на сегодня</small><b>${esc(ins)}</b></div>` : `<div class="hero"><small>Аналитика</small><b>Откроется после 4 дней отметок. Осталось: ${4 - n}</b></div>`;
  if (n >= 4 && !S.weeklyDone) h += '<button class="weekly" data-a="weekly"><span><b>Еженедельный опрос</b><small>1 раз в неделю · 1 минута</small></span><span aria-hidden="true" style="font-size:22px;color:#6B5A1E">›</span></button>';
  if (!t) h += '<h1 style="font-size:22px;margin-top:4px">Как ты сегодня?</h1><button class="btn" data-a="start">Записать состояние</button>';
  else h += `<h1 style="font-size:22px;margin-top:4px">Спасибо, что заглянула!</h1><button class="btn" data-a="go" data-v="result">Открыть итог дня</button><button class="btn2" data-a="nextday">Перейти к дню ${S.day + 1} ›</button>`;
  h += '</div>';
  if (sheet) {
    const c = CARDS[curCard(prev)];
    h += `<div class="sheet"><div><span class="mut" style="font-weight:600">Вчерашний совет</span><h1 style="font-size:20px">Помогла ли тебе рекомендация «${esc(c.title)}»?</h1>` + ['Помогло', 'Без изменений', 'Стало хуже', 'Я отложила'].map(o => `<button data-a="fb" data-v="${o}">${o}</button>`).join('') + '</div></div>';
  }
  return h + nav();
}
function progress(total, step, back) { return `<div class="prog"><button class="back" data-a="${back}" aria-label="Назад">‹</button><div class="bars">${Array.from({ length: total }, (_, i) => `<i class="${i < step ? 'on' : ''}"></i>`).join('')}</div><em>${step}/${total}</em></div>`; }
function vSlider(cfg, v, btn) {
  const w = cfg.w(v);
  return `<div class="scr"><h1 style="min-height:60px">${cfg.q}</h1><div class="panel" id="panel" style="background:${emo(w)}"><svg id="cat" width="190" height="180" viewBox="0 0 180 170" aria-hidden="true">${cat(w)}</svg><b id="lab">${label(cfg, v)}</b><span id="val">${cfg.txt ? cfg.txt(v) : ''}</span></div>
  <label class="mut" for="rng" style="position:absolute;left:-9999px">${cfg.q}</label><input id="rng" type="range" min="0" max="100" value="${v}"><div class="ends"><span>${cfg.lo}</span><span>${cfg.hi}</span></div>${ftxt()}<div style="flex:1"></div><button class="btn" data-a="${btn}">Далее</button></div>`;
}
const ftxt = () => S.set.text && S.screen === 'checkin' ? `<label class="field" for="ftxt">Своими словами (необязательно)<textarea class="ftxt" id="ftxt" placeholder="Можно описать подробнее">${esc((S.d.texts || {})[S.step] || '')}</textarea></label>` : '';
function deckItems() { const k = S.step === 6 ? 'care' : 'infl'; let it = DECKS[k].items; if (k === 'infl' && S.d.infl.length) it = it.filter(x => x[1] !== 'none'); return it; }
function vCheckin() {
  const d = S.d, total = d.fmt.includes('rec') ? 10 : 8;
  let h = progress(total, S.step, 'back');
  if (S.step <= 5) return h + vSlider(SLIDERS[S.step - 1], d[SLIDERS[S.step - 1].key], 'next');
  if (S.step <= 7) {
    const D = DECKS[S.step === 6 ? 'care' : 'infl'], it = deckItems(), cur = it[S.ci];
    return h + `<div class="scr"><h1>${D.q}</h1><span class="mut">${D.hint}</span><div class="deck">${S.ci + 1 < it.length ? '<div class="under"></div>' : ''}<div class="sw ${S.step === 6 && S.ci === 0 && S.day === 1 ? 'hint' : ''}" id="sw"><div style="display:flex;justify-content:space-between;width:100%"><span class="tag no" id="tno">Не то</span><span class="tag yes" id="tyes">Про меня</span></div><b>${cur[0]}</b><span class="mut">${S.ci + 1} из ${it.length}</span></div></div><div class="row"><button class="btn2" style="color:var(--ink);border-color:var(--line);min-height:52px" data-a="swipe" data-v="0">✕ Не то</button><button class="btn" data-a="swipe" data-v="1">✓ Про меня</button></div>${ftxt()}</div>`;
  }
  if (S.step === 8) return h + `<div class="scr"><h1>Что тебе сейчас хочется получить?</h1><span class="mut">Можно выбрать оба варианта</span>` + FMT.map(f => { const on = d.fmt.includes(f[0]); return `<button class="opt ${on ? 'on' : ''}" aria-pressed="${on}" data-a="fmt" data-v="${f[0]}"><span class="box">${on ? '✓' : ''}</span><span><b>${f[1]}</b><small>${f[2]}</small></span></button>`; }).join('') + `${ftxt()}<div style="flex:1"></div><button class="btn" data-a="next" ${d.fmt.length ? '' : 'disabled'}>Далее</button></div>`;
  if (S.step === 9) return h + `<div class="scr"><h1>Что тебе сейчас нужнее?</h1><span class="mut">Можно выбрать несколько</span>` + NEEDS.map((n, i) => { const on = d.need.includes(n[0]); return `<button class="opt ${on ? 'on' : ''}" style="padding:12px 16px" aria-pressed="${on}" data-a="need" data-v="${i}"><span class="box">${on ? '✓' : ''}</span><span><b style="font-size:16px">${n[0]}</b><small>${n[1]}</small></span></button>`; }).join('') + `${ftxt()}<div style="flex:1"></div><button class="btn" data-a="next" ${d.need.length ? '' : 'disabled'}>Далее</button></div>`;
  return h + `<div class="scr"><h1>Сколько у тебя есть времени?</h1><span class="mut">Подберём совет под твой ресурс</span><div class="tiles">` + RES.map((r, i) => { const on = d.res === r[0]; return `<button class="tile ${on ? 'on' : ''}" aria-pressed="${on}" data-a="res" data-v="${i}"><b>${r[1]}</b><small>${r[2]}</small></button>`; }).join('') + `</div>${ftxt()}<div style="flex:1"></div><button class="btn" data-a="finish" ${d.res ? '' : 'disabled'}>Подобрать совет</button></div>`;
}
function vResult() {
  const e = today(); if (!e) return vHome();
  const rec = e.fmt.includes('rec'), sup = e.fmt.includes('sup'), id = curCard(e), c = CARDS[id], light = e.res === '2 минуты' || e.res === 'Сейчас нет ресурса';
  let h = '<div class="scr"><h1>Твой итог дня</h1>';
  if (rec) {
    h += `<div class="rec"><span class="k">Рекомендация</span><h3>${c.title}</h3><span class="mut">${c.obs}</span><p>${light ? c.short : c.body}</p><div class="lite"><b>Если сил совсем мало:</b> ${c.short}</div>`;
    h += `<button class="link" data-a="why">${S.why ? 'Скрыть объяснение' : 'Почему этот совет?'}</button>${S.why ? `<p class="mut" style="color:#3B3550">${c.why}</p>` : ''}`;
    h += `<button class="link" data-a="media">${S.media ? 'Скрыть подборку' : 'Что почитать и посмотреть'}</button>${S.media ? MEDIA[id].map(m => `<div class="media"><em>${m[0]}</em><b>${m[1]}</b><small>${m[2]}</small></div>`).join('') : ''}`;
    h += e.choice ? `<div class="lite" style="color:var(--p);font-weight:600">${e.choice === 'tried' ? 'Отлично! Завтра спрошу, помогло ли.' : 'Хорошо, совет сохранён. Вернёмся к нему позже.'}</div>` : '<button class="btn" data-a="choice" data-v="tried">Сделаю!</button><div class="row"><button class="btn2" data-a="other">Другой совет</button><button class="btn2" data-a="choice" data-v="later">Отложить</button></div>';
    h += '</div>';
  }
  if (sup) h += `<div class="sup"><small style="font-weight:600;opacity:.85">Поддержка</small><p>${SUPPORT[supportKey(e)][S.si % 2]}</p><button data-a="moresup">Ещё слова</button></div>`;
  return h + '<div class="row"><button class="btn" style="font-size:15px" data-a="go" data-v="bot">Спросить помощника</button><button class="btn2" data-a="go" data-v="home">На главную</button></div></div>';
}
function vBot() {
  return `<div class="bothead"><h1 style="font-size:20px">Помощник</h1><button class="sos" data-a="go" data-v="sos">SOS</button></div><div class="chat" id="chat">` + S.chat.map(m => `<div class="msg ${m.from}">${esc(m.text)}</div>`).join('') +
    (S.pending ? '<div class="row" style="flex:none;width:80%"><button class="btn" style="font-size:14px;min-height:44px;padding:10px" data-a="savenote" data-v="1">Да, добавить</button><button class="btn2" style="font-size:14px;min-height:44px" data-a="savenote" data-v="0">Нет</button></div>' : '') + '</div>' +
    '<div class="quick">' + ['Почему мне хуже последние дни?', 'Что мне поможет сегодня?', 'Что почитать или посмотреть?', 'Как цикл влияет на моё настроение?'].map(q => `<button data-a="ask" data-v="${q}">${q}</button>`).join('') + '</div>' +
    '<form class="send" id="sendf"><label for="msg" style="position:absolute;left:-9999px">Сообщение помощнику</label><input id="msg" autocomplete="off" placeholder="Напиши, что у тебя на душе"><button class="btn" style="font-size:15px;padding:0 16px;min-height:48px">Отправить</button></form>' + nav();
}
function vDiary() {
  let h = '<div class="scr"><h1 style="font-size:26px">Дневник</h1>';
  if (!S.days.length) h += '<div class="card"><b>Пока нет записей</b><span class="mut">Отметь состояние на главной, и здесь появится первый день.</span></div>';
  S.days.map((e, i) => [e, i]).reverse().forEach(([e, i]) => { const c = curCard(e); h += `<button class="entry" data-a="open" data-v="${i}"><i style="background:${dot(e)}"></i><span style="flex:1"><b>День ${i + 1} · ${label(SLIDERS[2], e.feel)}</b><small>${e.fmt.includes('rec') && c ? 'Совет: ' + CARDS[c].title : e.fmt.includes('sup') ? 'Выбрана поддержка' : 'Отметка'}</small></span><span aria-hidden="true" style="color:var(--mut);font-size:20px">›</span></button>`; });
  return h + '</div>' + nav();
}
function vEntry() {
  const e = S.days[S.open], c = curCard(e), kv = (k, v) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`;
  let h = `<div class="scr"><button class="link" data-a="go" data-v="diary">‹ Все записи</button><div class="top"><h1>День ${S.open + 1}</h1><span class="pill" style="background:${dot(e)};border-color:transparent;color:var(--ink)">${label(SLIDERS[2], e.feel)}</span></div><div class="card">`;
  h += kv('Сон', SLIDERS[0].txt(e.sleep)) + kv('Как выспалась', label(SLIDERS[1], e.quality)) + kv('Самочувствие', label(SLIDERS[2], e.feel)) + kv('Загруженность', label(SLIDERS[3], e.load)) + kv('Общение', label(SLIDERS[4], e.social));
  if (e.cycle) h += kv('Цикл', 'день ' + e.cycle.day + ', ' + e.cycle.phase);
  h += kv('Забота о себе', e.care.length ? e.care.map(k => LABELS[k]).join(', ') : 'ничего не отмечено') + kv('Что повлияло', e.infl.length ? e.infl.map(k => LABELS[k]).join(', ') : 'ничего не отмечено') + '</div>';
  if (e.fmt.includes('rec') && c) h += `<div class="rec"><span class="k">Совет дня</span><h3>${CARDS[c].title}</h3><p class="mut">${CARDS[c].short}</p>${e.feedback ? `<div class="lite">Оценка: ${e.feedback}</div>` : ''}</div>`;
  if (e.fmt.includes('sup')) h += `<div class="sup"><small style="font-weight:600;opacity:.85">Поддержка</small><p>${SUPPORT[supportKey(e)][0]}</p></div>`;
  const tx = Object.keys(e.texts || {}).filter(k => e.texts[k].trim());
  if (tx.length) h += '<div class="card"><b>Твои слова</b>' + tx.map(k => `<span><span class="mut">${QNAMES[k - 1]}:</span> ${esc(e.texts[k])}</span>`).join('') + '</div>';
  if (e.note) h += `<div class="card"><b>Дополнение</b><span>${esc(e.note)}</span></div>`;
  return h + '</div>' + nav();
}
function vWeekly() {
  const st = S.wstep;
  if (st === 4) return '<div class="scr" style="align-items:center;justify-content:center;text-align:center"><svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="44" fill="#EFE9FD"/><path d="M30 49 L43 62 L67 36" fill="none" stroke="#5B2FE0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><h1>Спасибо! Увидимся через неделю</h1><button class="btn" style="padding:14px 28px" data-a="go" data-v="home">На главную</button></div>';
  let h = progress(3, st, 'wback');
  if (st === 1) return h + '<div class="scr"><h1>Какими были рекомендации на этой неделе?</h1><span class="mut">Можно выбрать несколько</span>' + RATES.map((r, i) => { const on = S.rates.includes(r); return `<button class="opt ${on ? 'on' : ''}" style="padding:14px 16px" aria-pressed="${on}" data-a="rate" data-v="${i}"><span class="box">${on ? '✓' : ''}</span><span><b style="font-size:16px">${r}</b></span></button>`; }).join('') + `<div style="flex:1"></div><button class="btn" data-a="wnext" ${S.rates.length ? '' : 'disabled'}>Далее</button></div>`;
  if (st === 2) return h + vSlider(WSL, S.wfreq, 'wnext');
  return h + `<div class="scr"><h1>Что нам стоит улучшить?</h1><label class="mut" for="wt">Необязательно, но нам правда важно</label><textarea id="wt" style="min-height:160px;border:2px solid var(--lav);border-radius:16px;padding:14px;font-size:16px;resize:none;background:#fff" placeholder="Например: хочется больше советов на вечер">${esc(S.wtext)}</textarea><div style="flex:1"></div><button class="btn" data-a="wsend">Отправить</button></div>`;
}
function vSettings() {
  const c = S.set, sw = (k, on) => `<button class="switch ${on ? 'on' : ''}" role="switch" aria-checked="${on}" data-a="tog" data-v="${k}" aria-label="${k === 'cycle' ? 'Трекер цикла' : 'Свой текст в ответах'}"></button>`;
  let h = '<div class="scr"><button class="link" data-a="go" data-v="home">‹ Назад</button><h1 style="font-size:26px">Настройки</h1>';
  h += `<div class="card"><div class="set"><span><b>Трекер цикла</b><small>Отмечать цикл, чтобы видеть, как он связан с настроением</small></span>${sw('cycle', c.cycle)}</div>`;
  if (c.cycle) { const cy = cycleInfo(S.day); h += `<label class="field" for="cstart">Первый день последних месячных<input type="date" id="cstart" value="${esc(c.start)}"></label><div class="fields"><label class="field" for="clen">Длина цикла, дней<input type="number" inputmode="numeric" min="20" max="45" id="clen" value="${+c.len}"></label><label class="field" for="cml">Месячные, дней<input type="number" inputmode="numeric" min="2" max="10" id="cml" value="${+c.mlen}"></label></div>${cy ? `<span class="chip">Сегодня: день ${cy.day}, ${cy.phase}</span>` : ''}`; }
  h += '</div>';
  h += `<div class="card"><div class="set"><span><b>Свой текст в ответах</b><small>Под каждым вопросом чек-ина появится поле, чтобы ответить своими словами. Если выключено, только слайдеры и карточки</small></span>${sw('text', c.text)}</div></div>`;
  h += `<div class="card"><b>Данные</b><span class="mut">Все отметки хранятся только в этом браузере</span><button class="btn2" style="color:#B42318;border-color:#F3C4C0" data-a="reset">${S.resetArm ? 'Нажми ещё раз, чтобы стереть все дни' : 'Начать тест заново'}</button></div>`;
  return h + '</div>' + nav();
}
const vLoading = () => '<div class="scr" style="align-items:center;justify-content:center;gap:22px"><div class="dots" aria-hidden="true"><i></i><i></i><i></i></div><h1 style="font-size:20px;font-weight:600">Подбираю для тебя…</h1></div>';
const vSos = () => '<div class="scr"><h1>Ты не одна. Давай сначала позаботимся о твоей безопасности</h1><p style="margin:0">Если ты можешь навредить себе или кому-то прямо сейчас, позвони в экстренную службу или кризисную линию и напиши человеку, которому доверяешь, чтобы он был рядом.</p><a href="tel:112" class="btn" style="text-align:center;text-decoration:none;background:#B42318;display:block">Позвонить 112</a><div class="card" style="text-align:center;font-weight:600">Кризисная линия: [НОМЕР КРИЗИСНОЙ ЛИНИИ]</div><button class="btn2" data-a="go" data-v="bot">Вернуться к помощнику</button></div>';

function render() {
  const v = { home: vHome, checkin: vCheckin, loading: vLoading, result: vResult, bot: vBot, diary: vDiary, entry: vEntry, weekly: vWeekly, sos: vSos, settings: vSettings }[S.screen] || vHome;
  document.getElementById('app').innerHTML = v();
  after(); save();
}
function after() {
  const r = document.getElementById('rng');
  if (r) {
    const cfg = S.screen === 'weekly' ? WSL : SLIDERS[S.step - 1];
    r.addEventListener('input', () => {
      const v = +r.value; if (S.screen === 'weekly') S.wfreq = v; else S.d[cfg.key] = v;
      const w = cfg.w(v);
      document.getElementById('panel').style.background = emo(w);
      document.getElementById('cat').innerHTML = cat(w);
      document.getElementById('lab').textContent = label(cfg, v);
      document.getElementById('val').textContent = cfg.txt ? cfg.txt(v) : '';
      save();
    });
  }
  const sw = document.getElementById('sw');
  if (sw) {
    let x0 = 0, dx = 0, drag = false;
    const tyes = document.getElementById('tyes'), tno = document.getElementById('tno');
    const paint = () => { sw.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; tyes.style.opacity = Math.max(0, Math.min(1, dx / 90)); tno.style.opacity = Math.max(0, Math.min(1, -dx / 90)); };
    sw.addEventListener('pointerdown', e => { drag = true; x0 = e.clientX; sw.classList.remove('hint'); sw.style.transition = 'none'; try { sw.setPointerCapture(e.pointerId); } catch (er) { } });
    sw.addEventListener('pointermove', e => { if (!drag) return; dx = e.clientX - x0; paint(); });
    const up = () => { if (!drag) return; drag = false; sw.style.transition = ''; if (dx > 90) decide(true); else if (dx < -90) decide(false); else { dx = 0; paint(); } };
    sw.addEventListener('pointerup', up); sw.addEventListener('pointercancel', up);
  }
  const chat = document.getElementById('chat'); if (chat) chat.scrollTop = chat.scrollHeight;
  const f = document.getElementById('sendf');
  if (f) f.addEventListener('submit', e => { e.preventDefault(); const t = document.getElementById('msg').value.trim(); if (t) sendMsg(t); });
  const ft = document.getElementById('ftxt'); if (ft) ft.addEventListener('input', () => { S.d.texts = S.d.texts || {}; S.d.texts[S.step] = ft.value; save(); });
  [['cstart', 'start'], ['clen', 'len'], ['cml', 'mlen']].forEach(([id, k]) => { const el = document.getElementById(id); if (el) el.addEventListener('change', () => { S.set[k] = el.value; render(); }); });
  const wt = document.getElementById('wt'); if (wt) wt.addEventListener('input', () => { S.wtext = wt.value; save(); });
}
let busy = false;
function decide(yes) {
  if (busy) return; busy = true;
  const sw = document.getElementById('sw'), it = deckItems(), item = it[S.ci], k = S.step === 6 ? 'care' : 'infl';
  if (sw) { sw.style.transform = `translateX(${yes ? 520 : -520}px) rotate(${yes ? 25 : -25}deg)`; sw.style.opacity = 0; }
  setTimeout(() => {
    busy = false;
    if (yes) S.d[k].push(item[1]);
    const n = deckItems().length;
    if (S.ci + 1 >= n) { S.ci = 0; S.step++; } else S.ci++;
    render();
  }, 260);
}
function finish() {
  const d = S.d; d.cards = d.fmt.includes('rec') ? pickCards(d) : []; d.ki = 0; d.cycle = cycleInfo(S.day);
  S.days[S.day - 1] = d; S.d = null; S.why = false; S.media = false; S.screen = 'loading'; render();
  setTimeout(() => { S.screen = 'result'; render(); }, 1500);
}
function botSay(text) { S.chat.push({ from: 'bot', text }); }
function ask(q) {
  S.chat.push({ from: 'me', text: q }); S.pending = '';
  const D = S.days, t = today(), last = t || D[D.length - 1], id = curCard(t);
  if (q.startsWith('Почему')) {
    if (D.length < 3) botSay(`Пока у меня ${D.length} ${D.length === 1 ? 'отметка' : 'отметки'}, этого мало, чтобы делать выводы. Давай поотмечаем состояние ещё несколько дней, и я честно скажу, что вижу.`);
    else { const ins = insight(); const f = D.map((x, i) => `день ${i + 1}: ${label(SLIDERS[2], x.feel).toLowerCase()}, сон ${SLIDERS[0].txt(x.sleep)}`).join('\n'); botSay('Вот что я вижу по твоим отметкам:\n' + f + (ins ? '\n\nПохоже, есть связь: ' + ins.charAt(0).toLowerCase() + ins.slice(1) + '.' : '\n\nЯвной закономерности пока не вижу.') + '\nЭто наблюдение, а не диагноз: чем больше отметок, тем точнее картина.'); }
  } else if (q.startsWith('Что мне')) {
    if (!t) botSay('Сначала давай отметим, как ты сегодня, тогда я смогу подобрать совет под тебя. Нажми «Записать состояние» на главной.');
    else if (id) botSay(`Сегодня я предложил: «${CARDS[id].title}»\nЕсли сил мало: ${CARDS[id].short}`);
    else botSay('Сегодня ты выбрала поддержку без совета. ' + SUPPORT[supportKey(t)][0]);
  } else if (q.startsWith('Что почитать')) {
    const c = id || curCard(last);
    if (!c) botSay('Подборка появится, когда я предложу тебе первый совет. Отметь состояние и выбери «Рекомендация».');
    else botSay('Под твоё состояние подойдёт:\n' + MEDIA[c].map(m => `• ${m[0]}: ${m[1]}. ${m[2]}`).join('\n'));
  } else {
    const cy = cycleInfo(S.day);
    if (!cy) botSay('Пока не могу ответить: данных о цикле у меня нет. Если хочешь, включи трекер цикла в настройках (шестерёнка на главной) и продолжай отмечать состояние, тогда через пару циклов я смогу что-то заметить.');
    else {
      const by = {}; D.filter(x => x.cycle).forEach(x => { (by[x.cycle.phase] = by[x.cycle.phase] || []).push(x.feel); });
      const ph = Object.keys(by).filter(k => by[k].length >= 2);
      let txt = `Сейчас примерно ${cy.day}-й день цикла, ${cy.phase}.`;
      if (ph.length >= 2) { ph.sort((a, b) => avg(by[b]) - avg(by[a])); const dlt = avg(by[ph[0]]) - avg(by[ph[ph.length - 1]]); txt += dlt >= 15 ? `\nПо твоим отметкам самочувствие было лучше в фазе «${ph[0]}», чем в фазе «${ph[ph.length - 1]}». Это пока предварительно: для уверенных выводов нужно хотя бы 2–3 цикла.` : '\nЗаметной разницы между фазами пока не видно.'; }
      else txt += '\nЧтобы увидеть связь цикла с настроением, нужно больше отметок: хотя бы по несколько дней в разных фазах, а лучше 2–3 полных цикла. Я буду следить и скажу, если что-то замечу.';
      botSay(txt);
    }
  }
  render();
}
function sendMsg(t) {
  const low = t.toLowerCase();
  if (RED.some(w => low.includes(w))) { S.screen = 'sos'; render(); return; }
  S.chat.push({ from: 'me', text: t });
  botSay('Спасибо, что рассказала. Понимаю, это может быть непросто. Хочешь добавить это в дневник, чтобы мы учитывали это при дальнейшем анализе?');
  S.pending = t; render();
}
const toggle = (arr, v) => { const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); };
const A = {
  go: v => { S.screen = v; S.resetArm = false; render(); },
  start: () => { S.d = newDraft(); S.step = 1; S.ci = 0; S.screen = 'checkin'; render(); },
  next: () => { const d = S.d; if (S.step === 8 && !d.fmt.length) return; if (S.step === 9 && !d.need.length) return; if (S.step === 8 && !d.fmt.includes('rec')) return finish(); S.step++; S.ci = 0; render(); },
  back: () => { if (S.step > 1) { S.step--; S.ci = 0; if (S.step === 7) S.d.infl = []; if (S.step === 6) S.d.care = []; } else S.screen = 'home'; render(); },
  swipe: v => decide(v === '1'),
  fmt: v => { toggle(S.d.fmt, v); render(); },
  need: v => { toggle(S.d.need, NEEDS[+v][0]); render(); },
  res: v => { S.d.res = RES[+v][0]; render(); },
  finish: () => { if (S.d.res) finish(); },
  why: () => { S.why = !S.why; render(); },
  media: () => { S.media = !S.media; render(); },
  choice: v => { today().choice = v; render(); },
  other: () => { const e = today(); e.ki = (e.ki + 1) % e.cards.length; S.why = false; S.media = false; render(); },
  moresup: () => { S.si++; render(); },
  fb: v => { S.days[S.day - 2].feedback = v; render(); },
  nextday: () => { S.day++; S.screen = 'home'; S.si = 0; render(); },
  reset: () => { if (!S.resetArm) { S.resetArm = true; render(); return; } S = fresh(); render(); },
  tog: v => { S.set[v] = !S.set[v]; render(); },
  weekly: () => { S.screen = 'weekly'; S.wstep = 1; render(); },
  wback: () => { if (S.wstep > 1) S.wstep--; else S.screen = 'home'; render(); },
  rate: v => { toggle(S.rates, RATES[+v]); render(); },
  wnext: () => { if (S.wstep === 1 && !S.rates.length) return; S.wstep++; render(); },
  wsend: () => { S.wstep = 4; S.weeklyDone = true; render(); },
  open: v => { S.open = +v; S.screen = 'entry'; render(); },
  ask: v => ask(v),
  savenote: v => { const t = today() || S.days[S.days.length - 1]; if (v === '1' && t) { t.note = t.note ? t.note + '\n' + S.pending : S.pending; botSay('Готово, добавил это в дневник к дню ' + (S.days.indexOf(t) + 1) + '. Буду учитывать при анализе.'); } else if (v === '1') botSay('Пока некуда сохранить: сначала отметь состояние на главной.'); else botSay('Хорошо, не сохраняю. Я рядом, если захочешь поговорить ещё.'); S.pending = ''; render(); }
};
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || el.disabled) return; const f = A[el.dataset.a]; if (f) f(el.dataset.v); });
if (S.screen === 'loading') S.screen = 'result';
if (S.screen === 'checkin' && !S.d) S.screen = 'home';
render();
}
