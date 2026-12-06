const PER_PAGE = 9;
const TYPES = ['common', 'gork', 'mork'];

const BOONS = [
  ['common', `toughen up`, `passive`, `+1 max hp`],
  ['common', `sneakin' up`, `passive`, `+1" to step movement`],
  ['common', `menacin'`, `passive`, `+1 to any friendly courage roll done within 3" of this model`],
  ['common', `runnin' time`, `once per round`, `+1" to movement (run, walk, step)`],
  ['common', `krumpin' time`, `once per round`, `any squad mate within 3" gains 2 momentum`],
  ['common', `shoutin' time`, `once per battle`, `resolve the next battle cry twice`],
  ['common', `humie med kit`, `once per battle`, `instantly heal 2 dmg on any target within 3"`],
  ['common', `pat on the back`, `once per battle`, `choose one squad mate; they pass their next courage check`],
  ['common', `lucky green tide`, `once per battle`, `your next battle cry also heals 1 dmg on every model that gains momentum from it`],
  ['common', `lootin' time`, `once per battle`, `buy the boon in the 2-slot for 1`],
  ['common', `snipin' time`, `once per battle`, `when a defender draws a Taking cover line against this squad mate, the attacker draws it instead`],

  ['gork', `dakka! dakka! dakka!`, `once per round`, `when resolving a LRA, immediately resolve a second one`],
  ['gork', `call of da waaagh`, `passive`, `improved battle cry: dice can be rolled for any squad mate regardless of where they are`],
  ['gork', `'ard as nails`, `when taking damage`, `roll a die per damage incurred; on a 5+, ignore it`],
  ['gork', `cruisin' for a bruisin'`, `passive`, `+2 to any non-automatic damage caused; +1 to any damage taken`],
  ['gork', `bigger boom`, `passive`, `treat all blast effects as 1 higher`],
  ['gork', `breakin' heads`, `passive`, `+1 to clash tests when not behind the target`],

  ['mork', `quick lootin'`, `before resolving a die`, `roll 1d6 on the instant consumable list. 1-3: gain the item and use it on this squad mate immediately. 4-5: -1 to any clash test caused by resolving this die. 6: no effect`],
  ['mork', `extra kunnin`, `passive`, `+2 to clash tests when behind the target`],
  ['mork', `cleva choppa`, `after rolling a clash test as a defender`, `you may swap your roll with your opponent's (die result only, +/- are unaffected)`],
  ['mork', `speediest freek`, `passive`, `+2" to any movement (run, walk, step)`],
  ['mork', `dirty trick`, `after resolving a die`, `predict a d6 result, then roll. Off by 0: steal 1 die. Off by 1: steal 1 die with the same value as the resolved die. Off by 2+: the enemy player steals 1 die. Steal: up to one unresolved die from the other side's pool is added to the stealer's pool of unresolved dice`],
  ['mork', `lootin' freek`, `passive`, `when a new boon enters the shop (after a buy or a loot action), after it is revealed you may veto it: discard it and reveal the next one instead`],
];

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

function card(type, name, when, effect) {
  const c = el('div', 'card ' + type);
  const img = el('img');
  img.src = 'img/card_' + type + '.png';
  img.alt = '';
  c.append(img);
  if (!name) return c;
  const t = el('div', 'txt');
  t.append(el('div', 'name', name), el('div', 'when', when), el('div', 'effect', effect));
  if (when === 'once per battle') t.append(el('div', 'back', 'after use: shuffle back into the boon deck'));
  c.append(t);
  return c;
}

function cutMarks(grid) {
  for (let i = 0; i <= 3; i++) {
    for (const side of ['top', 'bottom']) {
      const m = el('span', 'cut v ' + side);
      m.style.left = (i * 100 / 3) + '%';
      grid.append(m);
    }
    for (const side of ['left', 'right']) {
      const m = el('span', 'cut h ' + side);
      m.style.top = (i * 100 / 3) + '%';
      grid.append(m);
    }
  }
}

// Shrink each card's text until it fits its parchment panel; long boons like dirty trick need much less than short ones.
function fit() {
  for (const t of document.querySelectorAll('.card .txt')) {
    const n = t.querySelector('.name');
    let ns = 13;
    n.style.fontSize = ns + 'pt';
    while (n.scrollWidth > n.clientWidth && ns > 6) { ns -= 0.25; n.style.fontSize = ns + 'pt'; }
    let s = 9;
    t.style.fontSize = s + 'pt';
    while (t.scrollHeight > t.clientHeight && s > 4) { s -= 0.2; t.style.fontSize = s + 'pt'; }
  }
}

function readSettings() {
  const q = new URLSearchParams(location.search);
  const s = {};
  for (const t of TYPES) s[t] = q.has(t) ? Math.max(0, parseInt(q.get(t), 10) || 0) : 1;
  return s;
}

// Each type gets its own pages, filled up with blank cards of that type, so one type's pages can be printed on their own.
function build(s) {
  const cards = [];
  const ranges = [];
  for (const t of TYPES) {
    const start = cards.length;
    for (const b of BOONS) if (b[0] === t) for (let i = 0; i < s[t]; i++) cards.push(card(...b));
    if (cards.length === start) continue;
    while (cards.length % PER_PAGE) cards.push(card(t));
    const first = start / PER_PAGE + 1, last = cards.length / PER_PAGE;
    ranges.push(`${t}: page${first === last ? ' ' + first : 's ' + first + '-' + last}`);
  }
  sheets.replaceChildren();
  for (let p = 0; p < cards.length; p += PER_PAGE) {
    const page = el('section', 'page');
    const grid = el('div', 'cardgrid');
    grid.append(...cards.slice(p, p + PER_PAGE));
    cutMarks(grid);
    page.append(grid);
    sheets.append(page);
  }
  info.textContent = ranges.join(', ');
  fit();
}

function onChange() {
  const s = {};
  for (const t of TYPES) s[t] = Math.max(0, parseInt(inputs[t].value, 10) || 0);
  try {
    const q = new URLSearchParams();
    for (const t of TYPES) q.set(t, s[t]);
    history.replaceState(null, '', '?' + q);
  } catch (e) {}
  build(s);
}

const settings = readSettings();
const bar = el('div', 'toolbar');
bar.append(el('b', '', 'Copies of each boon:'));
const inputs = {};
for (const t of TYPES) {
  const label = el('label', '', t + ' ');
  inputs[t] = el('input');
  inputs[t].type = 'number';
  inputs[t].min = 0;
  inputs[t].value = settings[t];
  inputs[t].addEventListener('input', onChange);
  label.append(inputs[t]);
  bar.append(label);
}
const info = el('span', 'info');
const printButton = el('button', '', 'Print');
printButton.addEventListener('click', () => window.print());
bar.append(info, printButton);

const sheets = el('div');
document.body.append(bar, sheets);
build(settings);
document.fonts.ready.then(fit);
