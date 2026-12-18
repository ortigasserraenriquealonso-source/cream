'use strict';

const config = {
  productionDrive: '',
};

const storagePrefix = visitDemoPrefix;
const id = key => document.getElementById(key);
const views = [...document.querySelectorAll('[data-view]')];
const dateFormat = new Intl.DateTimeFormat('es-PE', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'America/Lima',
});
const displayDate = value => dateFormat.format(new Date(value));
const decimal = new Intl.NumberFormat('es-PE', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const exampleRows = [
  ['a', 0, 5, 'Vengo seguido', 'Me lo recomendaron', 'La comida y las bebidas', 'Restaurantes, cafés o bares', 'Me gustó tener varias opciones para almorzar.'],
  ['b', 1, 4, 'Sí, es mi primera vez', 'Instagram', 'El ambiente', 'Entretenimiento familiar', 'La plaza estuvo agradable para venir con niños.'],
  ['c', 2, 2, 'Sí, es mi primera vez', 'Instagram', '', 'La plaza o un evento', 'Me costó encontrar la entrada al evento.', true],
  ['d', 3, 5, 'Vengo seguido', 'Google o Maps', 'La atención', 'Gimnasio o bienestar', ''],
  ['e', 4, 4, 'Ya había venido antes', 'Pasaba por aquí', 'La variedad de locales', 'Restaurantes, cafés o bares', 'Volvería a probar otro local.'],
  ['f', 5, 5, 'Ya había venido antes', 'Me lo recomendaron', 'Los espacios para la familia', 'Entretenimiento familiar', ''],
  ['g', 6, 3, 'Sí, es mi primera vez', 'Google o Maps', 'La comida y las bebidas', 'Restaurantes, cafés o bares', 'Me ayudaría ver más indicaciones dentro del mall.'],
  ['h', 7, 5, 'Vengo seguido', 'Instagram', 'La atención', 'Gimnasio o bienestar', ''],
  ['i', 10, 5, 'Sí, es mi primera vez', 'TikTok', 'El ambiente', 'Varios espacios', ''],
  ['j', 12, 4, 'Ya había venido antes', 'Instagram', 'La comida y las bebidas', 'Restaurantes, cafés o bares', ''],
  ['k', 16, 5, 'Vengo seguido', 'Me lo recomendaron', 'La comida y las bebidas', 'Restaurantes, cafés o bares', ''],
  ['l', 17, 4, 'Ya había venido antes', 'Instagram', 'El ambiente', 'La plaza o un evento', ''],
  ['m', 19, 5, 'Sí, es mi primera vez', 'Instagram', 'Los espacios para la familia', 'Entretenimiento familiar', ''],
  ['n', 22, 4, 'Vengo seguido', 'Pasaba por aquí', 'La variedad de locales', 'Tiendas y servicios', ''],
  ['o', 25, 4, 'Sí, es mi primera vez', 'Facebook', 'El ambiente', 'La plaza o un evento', ''],
  ['p', 29, 5, 'Ya había venido antes', 'Me lo recomendaron', 'La comida y las bebidas', 'Restaurantes, cafés o bares', ''],
  ['q', 33, 5, 'Vengo seguido', 'Instagram', 'La atención', 'Tiendas y servicios', ''],
  ['r', 38, 4, 'Sí, es mi primera vez', 'Google o Maps', 'El ambiente', 'Varios espacios', ''],
  ['s', 43, 5, 'Ya había venido antes', 'Instagram', 'La comida y las bebidas', 'Restaurantes, cafés o bares', ''],
  ['t', 50, 4, 'Vengo seguido', 'Me lo recomendaron', 'La atención', 'Gimnasio o bienestar', ''],
  ['u', 57, 5, 'Ya había venido antes', 'Instagram', 'La comida y las bebidas', 'Restaurantes, cafés o bares', ''],
  ['v', 64, 5, 'Sí, es mi primera vez', 'TikTok', 'La variedad de locales', 'Varios espacios', ''],
  ['w', 70, 4, 'Ya había venido antes', 'Instagram', 'La comida y las bebidas', 'Restaurantes, cafés o bares', ''],
  ['x', 77, 5, 'Vengo seguido', 'Pasaba por aquí', 'El ambiente', 'La plaza o un evento', ''],
];
const demoVenues = [
  ['Tostao Café', 36, 'Restaurantes, cafés o bares', 'Comer o tomar algo'],
  ['World Light', 27, 'Gimnasio o bienestar', 'Entrenar o cuidarme'],
  ['Patronal', 21, 'Restaurantes, cafés o bares', 'Comer o tomar algo'],
  ['Morrop', 11, 'Restaurantes, cafés o bares', 'Comer o tomar algo'],
  ['La Piettra', 9, 'Restaurantes, cafés o bares', 'Comer o tomar algo'],
  ['El Cuarto de Vale', 6, 'Entretenimiento familiar', 'Pasear en familia'],
  ['Barbol', 5, 'Restaurantes, cafés o bares', 'Comer o tomar algo'],
  ['Errante', 5, 'Restaurantes, cafés o bares', 'Comer o tomar algo'],
];
const dayInMs = 86400000;
const limaOffset = 5 * 3600000;

function limaClock(value) {
  return new Date(new Date(value).getTime() - limaOffset);
}

function buildExamples() {
  const venues = demoVenues.flatMap(venue => Array.from({ length: venue[1] }, () => venue));
  const days = [22, 10, 9, 12, 14, 21, 32].flatMap((count, day) =>
    Array.from({ length: count }, (_, index) => [day, index % 5]));
  const hours = [9, 11, 12, 13, 14, 16, 16, 17, 17, 18, 19, 19, 20, 22];
  const yesterday = limaClock(Date.now() - dayInMs);
  return venues.map((_, index) => {
    const original = exampleRows[index % exampleRows.length];
    const [key, , rating, visit, source, highlight, , comment, followup] = original;
    const [venue, , area, motive] = venues[(index * 37) % venues.length];
    const [day, weeksAgo] = days[(index * 29) % days.length];
    const daysAgo = (yesterday.getUTCDay() - day + 7) % 7 + weeksAgo * 7;
    const date = new Date(Date.UTC(yesterday.getUTCFullYear(), yesterday.getUTCMonth(),
      yesterday.getUTCDate() - daysAgo, hours[index % hours.length] + 5, (index * 17) % 60)).toISOString();
    const firstBatch = index < exampleRows.length;
    return {
      key: firstBatch ? key : 'demo-' + index,
      date, rating, visit, source, highlight, area, motive, venue, demo: true,
      comment: firstBatch ? comment : '',
      followup: firstBatch && Boolean(followup),
      contact: index % 5 === 0 ? { visitor: '', phone: '', birthday: '', news: false } : null,
    };
  });
}
const examples = buildExamples();
const live = typeof globalThis.sumaApi === 'function';
let liveResponses = [];
let panelKey = '';
try { panelKey = sessionStorage.getItem('suma.panel.acceso') || ''; } catch { /* Access can stay in memory. */ }
let panelBusy = false;
let panelStatus = '';

function make(tag, content = '', className = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = content;
  return element;
}

function closedKey(key) {
  return storagePrefix + 'closed.' + key;
}

function readKey(key) {
  return storagePrefix + 'read.' + key;
}

function readResponses() {
  if (live) return liveResponses;
  const entries = [...examples];
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(storagePrefix + 'response.')) continue;
      try {
        const entry = JSON.parse(localStorage.getItem(key));
        if (entry && typeof entry.key === 'string' && Number.isFinite(Date.parse(entry.date)) &&
          [1, 2, 3, 4, 5].includes(entry.rating)) entries.push(entry);
      } catch { /* Skip an unreadable demo record without dropping the others. */ }
    }
    return entries.map(response => ({
      ...response,
      closed: localStorage.getItem(closedKey(response.key)) === 'yes',
      read: localStorage.getItem(readKey(response.key)) === 'yes',
    })).sort((first, second) => second.date.localeCompare(first.date));
  } catch {
    return entries.sort((first, second) => second.date.localeCompare(first.date));
  }
}

const needsAttention = response => response.rating <= 3 || response.followup;
const isPending = response => Boolean(needsAttention(response) && !response.closed);
function responseState(response) {
  if (response.closed) return 'Atendida';
  if (isPending(response)) return 'Por atender';
  return response.read ? 'Leída' : 'Recibida';
}

function route(focus = true) {
  const hash = location.hash.slice(1);
  if (live && hash === 'encuesta') {
    location.replace('../encuesta/');
    return;
  }
  if (hash === 'contenido') {
    id('contenido').focus();
    return;
  }
  const needsPanel = live && ['panel','atencion','respuestas'].includes(hash);
  const showLogin = needsPanel && !panelKey;
  id('acceso-seguro').hidden = !showLogin;
  id('contenido').hidden = showLogin;
  if (showLogin) {
    document.title = 'Panel de SUMA';
    id('panel-login-status').textContent = panelStatus;
    if (focus) id('panel-login-title').focus();
    return;
  }
  const active = views.find(view => view.dataset.view === hash) || views[0];
  for (const view of views) view.hidden = view !== active;
  if (detailDialog.open) detailDialog.close();
  const showingSurvey = active.dataset.view === 'encuesta';
  if (showingSurvey) internalSurvey.resetIfDone();
  const heading = showingSurvey ? internalSurvey.heading() : active.querySelector('h1');
  document.title = active.dataset.view === 'inicio' ? 'SUMA · Hub digital'
    : (active.dataset.view === 'encuesta' ? 'Encuesta de visita' : heading.textContent.trim()) + ' · SUMA';
  renderCurrentPortal();
  if (needsPanel) loadLivePanel();
  if (live && hash === 'tarjeta' && id('print-qr').disabled) qrForm.requestSubmit();
  if (hash === 'herramientas') {
    id('herramientas').scrollIntoView();
    if (focus) id('herramientas').querySelector('h2').focus({ preventScroll: true });
  } else if (focus) {
    window.scrollTo(0, 0);
    heading.focus({ preventScroll: true });
  }
}

if (config.productionDrive.startsWith('https://drive.google.com/drive/')) {
  document.querySelector('[data-drive-note]').textContent = 'Material compartido con el equipo de SUMA.';
  const drive = document.querySelector('[data-drive-link]');
  drive.href = config.productionDrive;
  drive.hidden = false;
}

const directory = [...id('directory-grid').children];
const categories = [...id('categories').querySelectorAll('button')];
function normalize(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function filterDirectory() {
  const category = categories.find(button => button.getAttribute('aria-pressed') === 'true').dataset.category;
  const query = normalize(id('local-search').value.trim());
  let count = 0;
  for (const card of directory) {
    const inCategory = category === 'Todos' || card.dataset.kinds.split('|').includes(category);
    card.hidden = !inCategory || !normalize(card.dataset.name).includes(query);
    if (!card.hidden) count++;
  }
  id('directory-empty').hidden = count > 0;
  id('directory-count').textContent = count === 1 ? '1 local' : count + ' locales';
}

id('categories').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  for (const category of categories) category.setAttribute('aria-pressed', String(category === button));
  filterDirectory();
});
id('local-search').addEventListener('input', filterDirectory);
filterDirectory();

const internalSurvey = createVisitSurvey(document.querySelector('[data-view="encuesta"]'));

const detailDialog = id('response-dialog');
const attentionModes = [...id('inbox-tabs').querySelectorAll('button')];
let displayedResponse = '';

function metric(title, value) {
  const node = make('div', '', 'surface metric');
  node.append(make('strong', value), make('p', title));
  return node;
}

function drawBars(target, counts, total, showPercent = true) {
  const rows = counts.map(([label, count]) => {
    const row = make('div', '', 'bar-row');
    const track = make('div', '', 'bar-track');
    const fill = make('span');
    const percent = Math.round(count * 100 / (total || 1));
    fill.style.width = percent + '%';
    track.setAttribute('aria-hidden', 'true');
    track.append(fill);
    row.append(make('span', label), make('strong', showPercent ? count + ' · ' + percent + '%' : count), track);
    return row;
  });
  target.replaceChildren(...(rows.length ? rows : [make('p', 'Todavía no hay datos.', 'muted')]));
}

function groupAnswers(responses, field) {
  const counts = new Map();
  for (const response of responses) {
    if (response[field]) counts.set(response[field], (counts.get(response[field]) || 0) + 1);
  }
  return [...counts.entries()].sort((first, second) => second[1] - first[1]);
}

function summarizeRatings(responses) {
  const counts = [0, 0, 0, 0, 0, 0];
  let sum = 0;
  for (const response of responses) {
    counts[response.rating]++;
    sum += response.rating;
  }
  return { counts, average: responses.length ? sum / responses.length : 0 };
}

function mondayLima(value) {
  const limaDate = limaClock(value);
  const midnight = Date.UTC(limaDate.getUTCFullYear(), limaDate.getUTCMonth(), limaDate.getUTCDate());
  return midnight - ((limaDate.getUTCDay() + 6) % 7) * dayInMs;
}

function renderWeeks(responses) {
  const currentWeek = mondayLima(Date.now());
  const counts = new Map();
  for (const response of responses) {
    const week = mondayLima(response.date);
    counts.set(week, (counts.get(week) || 0) + 1);
  }
  const period = id('portal-period').value;
  const oldestWeek = period === 'all' ? currentWeek - 11 * 7 * dayInMs
    : mondayLima(Date.now() - (Number(period) - 1) * dayInMs);
  const length = 1 + (currentWeek - oldestWeek) / (7 * dayInMs);
  const weeks = Array.from({ length }, (_, index) => oldestWeek + index * 7 * dayInMs);
  id('week-chart').style.setProperty('--weeks', length);
  const max = Math.max(1, ...weeks.map(week => counts.get(week) || 0));
  const labels = new Intl.DateTimeFormat('es-PE', { day: '2-digit', month: '2-digit', timeZone: 'UTC' });
  id('week-start').textContent = labels.format(weeks[0]);
  const bars = weeks.map((week, index) => {
    const count = counts.get(week) || 0;
    const bar = make('div', '', 'week-column');
    const description = 'Semana del ' + labels.format(week) + ': ' + count + (count === 1 ? ' respuesta' : ' respuestas');
    bar.title = description;
    bar.append(make('span', description, 'sr'));
    const fill = make('span', '', 'week-fill');
    fill.style.height = count * 100 / max + '%';
    if (index === weeks.length - 1) {
      bar.classList.add('current');
      const number = make('span', count, 'week-number');
      number.setAttribute('aria-hidden', 'true');
      fill.append(number);
    }
    bar.append(fill);
    return bar;
  });
  id('week-chart').replaceChildren(...bars);
}

function overviewResponses(responses) {
  const period = id('portal-period').value;
  if (period === 'all') return responses;
  const today = Math.floor((Date.now() - limaOffset) / dayInMs) * dayInMs + limaOffset;
  const start = today - (Number(period) - 1) * dayInMs;
  return responses.filter(response => Date.parse(response.date) >= start);
}

function renderAcquisition(responses) {
  const channels = new Map();
  for (const response of responses) {
    if (!response.source || !response.visit) continue;
    const counts = channels.get(response.source) || { first: 0, repeat: 0 };
    if (response.visit === 'Sí, es mi primera vez') counts.first++;
    else counts.repeat++;
    channels.set(response.source, counts);
  }
  const ranked = [...channels.entries()].sort((a, b) => (b[1].first + b[1].repeat) - (a[1].first + a[1].repeat));
  const rows = ranked.map(([channel, counts]) => {
    const row = make('div', '', 'acquisition-row');
    row.append(make('strong', channel), make('span', 'Primeras: ' + counts.first), make('span', 'Recurrentes: ' + counts.repeat));
    return row;
  });
  id('acquisition-chart').replaceChildren(...(rows.length ? rows : [make('p', 'Todavía no hay datos.', 'muted')]));
}

const weekdayLabels = [
  ['Lun', 'lunes'], ['Mar', 'martes'], ['Mié', 'miércoles'], ['Jue', 'jueves'],
  ['Vie', 'viernes'], ['Sáb', 'sábado'], ['Dom', 'domingo'],
];
const hourSlots = [
  [0, 6, '00 a 06'], [6, 10, '06 a 10'], [10, 14, '10 a 14'],
  [14, 18, '14 a 18'], [18, 22, '18 a 22'], [22, 24, '22 a 00'],
];
const percentFormat = new Intl.NumberFormat('es-PE', { style: 'percent', maximumFractionDigits: 1 });

function renderVenues(responses) {
  const ranked = groupAnswers(responses, 'venue');
  const base = ranked.reduce((total, [, count]) => total + count, 0);
  id('venue-base').hidden = base === 0;
  id('venue-base').textContent = base === 1 ? '1 respuesta indicó un local' : base + ' respuestas indicaron un local';
  id('venue-empty').hidden = base > 0;
  const rows = ranked.map(([name, count], index) => {
    const row = make('li', '', 'venue-rank');
    const percent = percentFormat.format(count / base);
    row.append(make('span', index + 1, 'venue-position'), make('span', name, 'venue-name'),
      make('strong', count, 'venue-count'), make('span', percent, 'venue-percent'));
    const track = make('span', '', 'venue-track');
    track.setAttribute('aria-hidden', 'true');
    const fill = make('span');
    fill.style.width = count * 100 / base + '%';
    track.append(fill);
    row.append(track);
    return row;
  });
  id('venues-chart').hidden = rows.length === 0;
  id('venues-chart').replaceChildren(...rows.slice(0, 3));
  id('other-venues').hidden = rows.length <= 3;
  id('other-venues-chart').replaceChildren(...rows.slice(3));
}

function renderTiming(responses) {
  const byHour = id('timing-mode').value === 'hour';
  const labels = byHour ? hourSlots.map(([, , label]) => [label, label + ' h']) : weekdayLabels;
  const counts = labels.map(() => 0);
  for (const response of responses) {
    const local = limaClock(response.date);
    const index = byHour ? hourSlots.findIndex(([start, end]) => local.getUTCHours() >= start && local.getUTCHours() < end)
      : (local.getUTCDay() + 6) % 7;
    if (index >= 0) counts[index]++;
  }
  const max = Math.max(...counts);
  const chart = id('timing-chart');
  chart.style.setProperty('--columns', labels.length);
  chart.setAttribute('aria-label', byHour ? 'Cantidad de respuestas por franja horaria de Lima' : 'Cantidad de respuestas por día en Lima');
  id('timing-peak').textContent = max
    ? 'Mayor volumen: ' + labels[counts.indexOf(max)][1] + ' · ' + max + (max === 1 ? ' respuesta' : ' respuestas')
    : 'Todavía no hay respuestas para este periodo.';
  chart.replaceChildren(...labels.map(([label, fullLabel], index) => {
    const count = counts[index];
    const column = make('li', '', 'timing-column');
    column.setAttribute('aria-label', fullLabel + ': ' + count + (count === 1 ? ' respuesta' : ' respuestas'));
    if (!byHour && index >= 5) column.classList.add('is-weekend');
    if (count === max && max > 0) column.classList.add('is-peak');
    const slot = make('div', '', 'timing-slot');
    const fill = make('span', '', 'timing-bar');
    fill.dataset.empty = String(count === 0);
    fill.style.height = count * 100 / (max || 1) + '%';
    fill.append(make('span', count, 'timing-count'));
    slot.append(fill);
    column.append(slot, make('span', label, 'timing-label'));
    return column;
  }));
}

function renderPanel() {
  const allResponses = readResponses();
  const responses = overviewResponses(allResponses);
  const { average, counts } = summarizeRatings(responses);
  const total = responses.length;
  const favorable = counts[4] + counts[5];
  const groupings = [
    ['visits-chart', groupAnswers(responses, 'visit')],
    ['sources-chart', groupAnswers(responses, 'source')],
    ['highlights-chart', groupAnswers(responses, 'highlight')],
    ['areas-chart', groupAnswers(responses, 'area')],
    ['motives-chart', groupAnswers(responses, 'motive')],
  ];
  renderVenues(responses);
  renderTiming(responses);
  id('portal-average').textContent = total ? decimal.format(average) : '—';
  id('portal-scale').hidden = total === 0;
  id('portal-total').textContent = total;
  id('portal-pending').textContent = allResponses.filter(isPending).length;
  id('metrics').replaceChildren(
    metric('Dieron 4 o 5 estrellas', favorable),
    metric('Vinieron por primera vez', responses.filter(response => response.visit === 'Sí, es mi primera vez').length),
    metric('Dejaron su WhatsApp', responses.filter(response => response.contact).length),
  );
  drawBars(id('ratings-chart'), [5, 4, 3, 2, 1].map(value => [value + ' ★', counts[value]]), total);
  for (const [chart, countsByOption] of groupings) {
    drawBars(id(chart), countsByOption, countsByOption.reduce((sum, [, count]) => sum + count, 0));
  }
  renderWeeks(responses);
  renderAcquisition(responses);
  renderComments(responses);

  const insights = [];
  if (total) insights.push('El ' + Math.round(favorable * 100 / total) + '% de las respuestas dio 4 o 5 estrellas.');
  const topChannel = groupings[1][1][0];
  if (topChannel) insights.push('El canal más mencionado fue «' + topChannel[0] + '» (' + topChannel[1] + ').');
  const highlight = groupings[2][1][0];
  if (highlight) insights.push('Lo que más visitantes eligieron fue «' + highlight[0] + '» (' + highlight[1] + ').');
  id('portal-insights').replaceChildren(...insights.map(text => make('li', text)));
}

const unreadComments = responses => responses.filter(response => response.comment && !response.read && !isPending(response));

function renderComments(responses) {
  const comments = unreadComments(responses);
  id('read-all').hidden = comments.length < 2;
  renderFeedbackList(id('recent-comments'), comments, 'No hay comentarios nuevos.', 'comments');
}

function renderAttention() {
  const responses = readResponses().filter(needsAttention);
  const pending = responses.filter(isPending);
  const closed = responses.filter(response => response.closed);
  const mode = attentionModes.find(button => button.getAttribute('aria-pressed') === 'true').dataset.inbox;
  id('count-pending').textContent = pending.length;
  id('count-closed').textContent = closed.length;
  renderFeedbackList(id('attention-list'), mode === 'pending' ? pending : closed,
    mode === 'pending' ? 'No hay casos pendientes.' : 'Todavía no hay casos atendidos.', 'inbox');
}

function filteredResponses() {
  const filter = id('response-filter').value;
  const rating = id('rating-filter').value;
  const query = normalize(id('answer-search').value.trim());
  const matchesFilter = {
    test: response => !response.demo,
    sample: response => response.demo,
    pending: isPending,
    closed: response => response.closed,
    all: () => true,
  }[filter];
  return readResponses().filter(response => {
    if (!matchesFilter(response)) return false;
    if (rating !== 'all' && response.rating !== Number(rating)) return false;
    const text = [response.comment, response.area, response.venue, response.motive, response.source, response.highlight].filter(Boolean).join(' ');
    return normalize(text).includes(query);
  });
}

function renderResponses() {
  const responses = filteredResponses();
  renderFeedbackList(id('response-rows'), responses, 'No hay respuestas para esos filtros.', 'responses');
  id('response-count').textContent = responses.length + (responses.length === 1 ? ' respuesta' : ' respuestas');
  id('export-answers').disabled = responses.length === 0;
  const filterCount = ['response-filter', 'rating-filter'].filter(key => id(key).value !== 'all').length;
  id('answer-filter-count').textContent = filterCount ? ' (' + filterCount + ')' : '';
}

function renderFeedbackList(target, responses, empty, mode) {
  const rows = responses.map(response => responseRow(response, mode));
  target.replaceChildren(...(rows.length ? rows : [make('p', empty, 'empty-feedback')]));
}

function localButton(label, className, action) {
  const button = make('button', label, className);
  button.type = 'button';
  button.addEventListener('click', action);
  return button;
}

function responseRow(response, mode) {
  const row = make('article', '', 'feedback-row');
  const score = make('span', response.rating + ' ★', 'feedback-score');
  if (response.rating <= 3) score.classList.add('low-score');
  score.setAttribute('aria-label', response.rating + ' de 5 estrellas');
  const copy = make('div', '', 'feedback-copy');
  const heading = response.venue || response.area || response.motive || 'Visita a SUMA';
  const title = localButton(heading, 'feedback-open', () => openResponse(response.key));
  title.setAttribute('aria-label', 'Ver respuesta: ' + heading + ', ' + response.rating + ' de 5');
  const excerpt = make('p', response.comment || 'Sin comentario escrito', 'feedback-excerpt');
  const meta = make('p', displayDate(response.date) + (live ? '' : response.demo ? ' · Ejemplo' : ' · Prueba local'), 'feedback-meta');
  copy.append(title, excerpt, meta);
  row.append(score, copy);
  if (mode === 'inbox') {
    row.append(localButton(response.closed ? 'Reabrir' : 'Marcar atendida', 'button outline',
      () => setResolution(response, !response.closed, 'attention-notice')));
  } else if (mode === 'comments') {
    row.append(localButton('Marcar leído', 'quiet-button', () => markRead([response], 'comment-notice')));
  } else {
    row.append(make('span', responseState(response), isPending(response) ? 'state-pill pending' : 'state-pill'));
  }
  return row;
}

function renderCurrentPortal() {
  if (location.hash === '#panel') renderPanel();
  if (location.hash === '#atencion') renderAttention();
  if (location.hash === '#respuestas') renderResponses();
}

async function setResolution(response, closed, notice) {
  try {
    if (live) {
      await globalThis.sumaApi('/status', { keys: [response.key], field: 'closed', value: closed }, panelKey);
      response.closed = closed;
    } else if (closed) localStorage.setItem(closedKey(response.key), 'yes');
    else localStorage.removeItem(closedKey(response.key));
  } catch {
    id(notice).textContent = 'No se guardó el cambio. Vuelve a intentar.';
    return;
  }
  renderCurrentPortal();
  if (!detailDialog.open && location.hash === '#atencion') {
    attentionModes.find(button => button.getAttribute('aria-pressed') === 'true').focus();
  }
  refreshResponseDetail();
  id(notice).textContent = closed ? 'Marcaste la visita como atendida.' : 'El caso volvió a pendientes.';
}

async function markRead(responses, notice) {
  if (!responses.length) return;
  try {
    if (live) {
      await globalThis.sumaApi('/status', { keys: responses.map(response => response.key), field: 'read', value: true }, panelKey);
      for (const response of responses) response.read = true;
    } else {
      for (const response of responses) localStorage.setItem(readKey(response.key), 'yes');
    }
  } catch {
    renderCurrentPortal();
    refreshResponseDetail();
    id(notice).textContent = 'No se pudieron marcar todos los comentarios. Vuelve a intentar.';
    return;
  }
  renderCurrentPortal();
  refreshResponseDetail();
  id(notice).textContent = responses.length === 1 ? 'Marcaste el comentario como leído.' : 'Marcaste los comentarios como leídos.';
}

function openResponse(key) {
  displayedResponse = key;
  refreshResponseDetail();
  if (displayedResponse && !detailDialog.open) detailDialog.showModal();
}

function refreshResponseDetail() {
  if (!displayedResponse) return;
  const response = readResponses().find(entry => entry.key === displayedResponse);
  if (!response) {
    if (detailDialog.open) detailDialog.close();
    displayedResponse = '';
    return;
  }
  const status = make('p', response.rating + ' de 5 estrellas · ' + responseState(response), 'detail-status');
  const when = make('p', displayDate(response.date) + (live ? '' : response.demo ? ' · Ejemplo' : ' · Prueba local'), 'muted');
  const info = make('dl', '', 'detail-grid');
  for (const [label, detail] of [
    ['Frecuencia de visita', response.visit],
    ['Cómo conoció SUMA', response.source],
    ['Lo que más disfrutó', response.highlight],
    ['Local que visitó', response.venue],
    ['Espacio que visitó', response.area],
    ['Motivo de visita', response.motive],
    ['Contacto', response.contact ? 'Dejó su WhatsApp' : 'No dejó contacto'],
  ]) {
    if (!detail) continue;
    const group = make('div');
    group.append(make('dt', label), make('dd', detail));
    info.append(group);
  }
  const commentary = make('div', '', 'detail-comment');
  commentary.append(make('h3', 'Comentario privado'), make('p', response.comment || 'No dejó un comentario escrito.'));
  const actions = make('div', '', 'button-row');
  if (needsAttention(response)) {
    actions.append(localButton(response.closed ? 'Reabrir caso' : 'Marcar atendida', 'button primary',
      () => setResolution(response, !response.closed, 'detail-notice')));
  }
  if (response.comment && !response.read && !isPending(response)) {
    actions.append(localButton('Marcar leído', 'button outline', () => markRead([response], 'detail-notice')));
  }
  const notice = make('p', '', 'sr');
  notice.id = 'detail-notice';
  notice.setAttribute('role', 'status');
  id('response-detail').replaceChildren(status, when, info, commentary, actions, notice);
}

detailDialog.addEventListener('close', () => {
  displayedResponse = '';
  id('response-detail').replaceChildren();
});
detailDialog.addEventListener('click', event => { if (event.target === detailDialog) detailDialog.close(); });

id('portal-period').addEventListener('change', renderPanel);
id('timing-mode').addEventListener('change', () => renderTiming(overviewResponses(readResponses())));
id('read-all').addEventListener('click', () => markRead(unreadComments(overviewResponses(readResponses())), 'comment-notice'));
id('inbox-tabs').addEventListener('click', event => {
  const selected = event.target.closest('[data-inbox]');
  if (!selected) return;
  for (const button of attentionModes) button.setAttribute('aria-pressed', String(button === selected));
  renderAttention();
});
id('response-filter').addEventListener('change', renderResponses);
id('rating-filter').addEventListener('change', renderResponses);
id('answer-search').addEventListener('input', renderResponses);

function csvCell(value) {
  let cell = String(value ?? '');
  if (/^[\s\uFEFF]*[=+\-@]/u.test(cell)) cell = "'" + cell;
  return '"' + cell.replaceAll('"', '""') + '"';
}

id('export-answers').addEventListener('click', () => {
  const rows = [['Fecha (Lima)', 'Nota', 'Frecuencia de visita', 'Cómo conoció SUMA', 'Lo que más disfrutó',
    'Espacio visitado', 'Local visitado', 'Motivo de visita', 'Comentario', 'Estado']];
  for (const response of filteredResponses()) {
    rows.push([displayDate(response.date), response.rating, response.visit, response.source, response.highlight,
      response.area, response.venue, response.motive, response.comment, responseState(response)]);
  }
  const content = rows.map(row => row.map(csvCell).join(',')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\uFEFF', content], { type: 'text/csv;charset=utf-8' }));
  link.download = 'SUMA-respuestas.csv';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1500);
});

const qrForm = id('qr-form');
const slots = [...document.querySelectorAll('.qr-slot')];
function clearQr() {
  for (const slot of slots) slot.replaceChildren(make('span', 'Aquí va el QR'));
  id('print-qr').disabled = true;
  id('qr-status').textContent = '';
}
qrForm.addEventListener('input', clearQr);
qrForm.addEventListener('submit', event => {
  event.preventDefault();
  clearQr();
  try {
    const surveyUrl = new URL(new FormData(qrForm).get('url'));
    if (surveyUrl.protocol !== 'https:' || surveyUrl.username || surveyUrl.password) {
      id('qr-status').textContent = 'Usa una dirección HTTPS pública, sin credenciales.';
      return;
    }
    const code = qrcode(0, 'M');
    code.addData(surveyUrl.href);
    code.make();
    for (const slot of slots) {
      // SVG generated from the encoded URL by the bundled QR library.
      slot.innerHTML = code.createSvgTag({ cellSize: 4, margin: 16, scalable: true,
        alt: { text: 'QR para abrir la encuesta', id: 'qr-title-' + slots.indexOf(slot) } });
    }
    id('print-qr').disabled = false;
    id('qr-status').textContent = 'QR generado. Imprime en A4, al 100 % y sin encabezados del navegador.';
  } catch {
    id('qr-status').textContent = 'No pudimos generar el QR. Revisa la dirección o prueba un enlace más corto.';
  }
});
id('print-qr').addEventListener('click', () => window.print());

function renderMessage(form) {
  const fields = new FormData(form);
  const name = fields.get('name').trim() || 'Ana';
  const campaign = form.dataset.campaign;
  let message = '¡Hola, ' + name + '! ';
  if (campaign === 'cumple') {
    message += 'Todo el equipo de SUMA te desea un feliz cumpleaños. Ojalá encuentres un momento para celebrar con quienes más quieres. ¡Te esperamos en SUMA!';
  } else {
    const benefit = fields.get('benefit').trim();
    const expiry = fields.get('expiry');
    message += 'Gracias por contarnos cómo te fue en SUMA. Tu opinión nos ayuda a mejorar la experiencia de cada visita.';
    if (benefit) message += '\n\nQueremos agradecerte con este beneficio: ' + benefit + '.';
    if (benefit && expiry) message += ' Válido hasta el ' + displayDate(expiry + 'T12:00:00-05:00') + '.';
  }
  message += '\n\nAv. Miguel Grau 850, Chiclayo\nhttps://sumachiclayo.pe/';
  id(campaign + '-message').textContent = message;
  id(campaign + '-status').textContent = '';
}

for (const form of document.querySelectorAll('.message-form')) {
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', () => renderMessage(form));
  renderMessage(form);
}

id('notice-input').addEventListener('input', event => {
  const parts = event.target.value.split(/(\*[^*\n]+\*)/u);
  id('avisos-message').replaceChildren(...parts.map(part => part.startsWith('*') && part.endsWith('*') && part.length > 2
    ? make('strong', part.slice(1, -1)) : document.createTextNode(part)));
  id('avisos-status').textContent = '';
});

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const message = id(button.dataset.copy + '-message');
    const status = id(button.dataset.copy + '-status');
    try {
      await navigator.clipboard.writeText(button.dataset.copy === 'avisos' ? id('notice-input').value : message.textContent);
      status.textContent = 'Mensaje copiado.';
    } catch {
      if (button.dataset.copy === 'avisos') {
        const input = id('notice-input');
        input.focus();
        input.select();
      } else {
        const range = document.createRange();
        range.selectNodeContents(message);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = 'Mensaje seleccionado. Usa la opción Copiar de tu navegador.';
    }
  });
}

async function loadLivePanel() {
  if (!panelKey || panelBusy) return false;
  panelBusy = true;
  try {
    const { responses } = await globalThis.sumaApi('/panel', {}, panelKey);
    liveResponses = responses.sort((first, second) => second.date.localeCompare(first.date));
    document.querySelectorAll('.panel-demo').forEach(label => { label.textContent = 'Respuestas en vivo'; });
    renderCurrentPortal();
    refreshResponseDetail();
    return true;
  } catch (error) {
    if (error.status === 401) {
      panelKey = '';
      liveResponses = [];
      try { sessionStorage.removeItem('suma.panel.acceso'); } catch { /* Storage is optional. */ }
      panelStatus = error.message;
      route();
    } else {
      document.querySelectorAll('.panel-demo').forEach(label => { label.textContent = 'No se pudo actualizar'; });
    }
    return false;
  } finally {
    panelBusy = false;
  }
}

if (live) {
  id('panel-login').addEventListener('submit', async event => {
    event.preventDefault();
    if (panelBusy) return;
    panelKey = id('panel-secret').value.trim();
    id('panel-login-status').textContent = 'Conectando con el panel…';
    const success = await loadLivePanel();
    if (!success) {
      panelKey = '';
      id('panel-login-status').textContent = panelStatus || 'No se pudo conectar. Intenta de nuevo.';
      return;
    }
    try { sessionStorage.setItem('suma.panel.acceso', panelKey); } catch { /* Storage is optional. */ }
    id('panel-secret').value = '';
    route();
  });
  setInterval(() => {
    if (!document.hidden && ['#panel','#atencion','#respuestas'].includes(location.hash)) loadLivePanel();
  }, 30000);
}

window.addEventListener('hashchange', () => route());
window.addEventListener('storage', () => {
  renderCurrentPortal();
  refreshResponseDetail();
});
route(false);
