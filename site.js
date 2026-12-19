{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const WA = 'https://wa.me/919600727200', MAIL = 'service@amazefab.com';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const form = $('#form');
const nice = d => d ? new Date(d + 'T12:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* ── The wardrobe. Add, remove or edit pieces here; photos live in img/p-<id>.webp ── */
const OCC = { wedding: 'Wedding', sangeet: 'Sangeet', haldi: 'Haldi and mehendi', engagement: 'Engagement', reception: 'Reception', cocktail: 'Cocktail evening', screen: 'Film and series', stage: 'Stage and dance' };
const PIECES = [
  ['midnight-velvet', 'Midnight velvet sherwani', 'Men', 'wedding reception screen', 'Deep blue velvet, gold embroidery from collar to hem.'],
  ['plum-lehenga', 'Plum gota lehenga', 'Women', 'sangeet wedding screen', 'Plum skirt with scattered gold motifs and a bronze tissue dupatta.'],
  ['crimson-velvet', 'Crimson velvet sherwani', 'Men', 'wedding engagement screen', 'Red velvet with gold cord, fine buttons and a worked hem.'],
  ['green-pair', 'Bottle green velvet pair', 'Pairs', 'reception screen stage', 'A trained gown and a frock coat, both embroidered in silver.'],
  ['ivory-gown', 'Ivory embroidered gown', 'Women', 'engagement reception', 'Full-length ivory net over a fitted, beaded bodice.'],
  ['anarkali', 'Burgundy brocade anarkali', 'Women', 'wedding reception screen', 'Dark brocade, high collar, belt, and a burgundy dupatta.'],
  ['black-velvet', 'Black velvet sherwani', 'Men', 'reception cocktail screen', 'Open-front black velvet with heavy gold work and a wine lining.'],
  ['ivory-pair', 'Ivory court pair', 'Pairs', 'wedding engagement', 'Long ivory coat and waistcoat, with a matching jacket and skirt.'],
  ['blush-lehenga', 'Blush floral lehenga', 'Women', 'wedding engagement sangeet', 'Pastel floral embroidery all over, sheer dupatta, tasselled ties.'],
  ['crystal-jacket', 'Crystal dinner jacket', 'Men', 'cocktail reception stage', 'Black jacket worked edge to edge, with waistcoat and bow tie.'],
  ['kaftan', 'Marigold print kaftan set', 'Women', 'haldi screen', 'Printed kaftan top and trousers with a fringed suede bag.'],
  ['burgundy-pair', 'Burgundy and silver pair', 'Pairs', 'wedding sangeet stage', 'Coin-trimmed gown and dupatta, with a velvet waistcoat set.'],
  ['sage-kurta', 'Sage embroidered kurta', 'Men', 'haldi sangeet', 'Light sage fabric with raised floral embroidery.'],
  ['sequin', 'Black sequin gown', 'Women', 'cocktail stage screen', 'Wrap bodice, strong shoulders, floor-length sequins.'],
  ['blush-sherwani', 'Blush sherwani', 'Men', 'wedding engagement', 'Pale rose with paisley threadwork and a long matching stole.'],
  ['plum-kurta', 'Plum kurta and stole', 'Men', 'haldi sangeet', 'Plain plum body, embroidered yoke, cuffs, hem and stole.'],
  ['lapel-coat', 'Gold-lapel long coat', 'Men', 'reception cocktail screen', 'Black tailored coat, gold-embroidered lapels, wine lining.'],
  ['diamond-jacket', 'Diamond-stitch jacket set', 'Men', 'sangeet engagement', 'Black kurta set under a jacket quilted in white thread.'],
  ['stone-tux', 'Stone-lapel tuxedo', 'Men', 'cocktail reception stage', 'Velvet tuxedo with stonework on the lapel and shirt front.'],
].map(([id, name, who, occ, line]) => ({ id, name, who, occ: occ.split(' '), line, img: `img/p-${id}.webp` }));
const byId = Object.fromEntries(PIECES.map(p => [p.id, p]));

/* ── Hire list ── */
let list = [];
try { list = JSON.parse(localStorage.getItem('amazecloset-list') || '[]').filter(i => byId[i]); } catch {}
const listText = () => list.map(i => `- ${byId[i].name}`).join('\n');
const waLink = t => `${WA}?text=${encodeURIComponent(t)}`;
function drawList() {
  try { localStorage.setItem('amazecloset-list', JSON.stringify(list)); } catch {}
  $('#bagN').textContent = list.length;
  $('#openList').setAttribute('aria-label', `Open hire list, ${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`);
  $('#lItems').innerHTML = list.map(i => `<li><img src="${byId[i].img}" alt=""><strong>${byId[i].name}</strong><button class="text" type="button" data-drop="${i}" aria-label="Remove ${byId[i].name}">Remove</button></li>`).join('');
  $('#lEmpty').hidden = !!list.length; $('#lGo').hidden = !list.length; $('#lGo').style.display = list.length ? '' : 'none';
  $('#lSend').href = waLink(`Hello AmazeCloset, I would like to hire:\n${listText()}\n\nPlease tell me about availability, hire fee and sizes.`);
  $$('[data-add]').forEach(b => { const on = list.includes(b.dataset.add); b.textContent = on ? 'On your list ✓' : 'Add to hire list'; b.setAttribute('aria-pressed', on); });
  compose();
}
const toggle = id => { list = list.includes(id) ? list.filter(x => x !== id) : [...list, id]; drawList(); };

/* ── Dialogs ── */
function showPiece(id) {
  const p = byId[id];
  $('#pImg').src = p.img; $('#pImg').alt = p.name; $('#pName').textContent = p.name; $('#pLine').textContent = p.line;
  $('#pOcc').textContent = `Good for: ${p.occ.map(o => OCC[o].toLowerCase()).join(', ')}`;
  $('#pAdd').dataset.add = id;
  $('#pAsk').href = waLink(`Hello AmazeCloset, I would like to know more about the ${p.name}. My date is: `);
  drawList(); $('#piece').showModal();
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-show],[data-add],[data-drop],[data-close],[data-mode],dialog a[href^="#"]');
  if (e.target.matches('dialog')) { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close(); }
  if (!t) return;
  const d = t.dataset;
  if (d.show) showPiece(d.show);
  else if (d.add) toggle(d.add);
  else if (d.drop) toggle(d.drop);
  else if (d.mode) { $(`#m-${d.mode}`).checked = true; compose(); $('#enquire').scrollIntoView(); }
  if ('close' in d || t.matches('dialog a')) t.closest('dialog')?.close();
});
$('#openList').onclick = () => $('#list').showModal();
$('#openMenu').onclick = () => $('#menu').showModal();

/* ── Hero film ──
   Left alone, it plays and loops. Scrolling takes over: down runs it forward, up runs it back,
   and it carries on playing from wherever the scroll left it. */
const ACTS = [
  [0, 'The rail', 'The rail rolls in', 'Sherwanis, gowns and court coats, ready before anyone arrives.', null],
  [2.25, 'Midnight velvet', 'Midnight velvet sherwani', byId['midnight-velvet'].line, 'midnight-velvet'],
  [4, 'Crimson velvet', 'Crimson velvet sherwani', byId['crimson-velvet'].line, 'crimson-velvet'],
  [5.708, 'Ivory gown', 'Ivory embroidered gown', byId['ivory-gown'].line, 'ivory-gown'],
  [7.542, 'Black velvet', 'Black velvet sherwani', byId['black-velvet'].line, 'black-velvet'],
  [8.958, 'Everyone, once more', 'Everyone, once more', 'Four pieces, four people, one walk across the stage.', null],
];
const END = 14.45, LOOP = 13.96, RATE = .9;
const film = $('#film'), hero = $('.hero');
$('#acts').innerHTML = ACTS.map((a, i) => `<button type="button" data-act="${i}" aria-label="Show: ${a[1]}">${a[1]}<i></i></button>`).join('');
const tall = matchMedia('(max-aspect-ratio:4/5)').matches, src = tall ? 'media/film-tall.mp4' : 'media/film.mp4';
film.poster = tall ? 'img/poster-tall.webp' : 'img/poster.webp';
film.src = src;
let target = 0, scrubbing = false, held = calm, idle, lastY = scrollY, act = -1, inView = true;
film.defaultPlaybackRate = film.playbackRate = RATE;
const play = () => { if (!held && inView && !document.hidden) film.play().catch(() => {}); };
film.addEventListener('canplay', play);
/* Some hosts don't allow seeking in a streamed file. If so, load the whole film and use that. */
film.addEventListener('loadeddata', async () => {
  if (film.src.startsWith('blob:') || (film.seekable.length && film.seekable.end(0) > 1)) return;
  try { const b = await (await fetch(src)).blob(), t = film.currentTime; film.src = URL.createObjectURL(b); film.currentTime = t; play(); } catch {}
});
const wrapT = t => ((t % END) + END) % END;
const gap = () => { let d = target - film.currentTime; return Math.abs(d) > END / 2 ? d - Math.sign(d) * END : d; };
function chase() {
  if (!scrubbing) return;
  if (!film.seeking && film.readyState > 1) { const d = gap(); if (Math.abs(d) > .03) film.currentTime = wrapT(film.currentTime + d * .45); }
  requestAnimationFrame(chase);
}
function scrubTo(t) {
  target = wrapT(t);
  if (!scrubbing) { scrubbing = true; film.pause(); requestAnimationFrame(chase); }
  clearTimeout(idle); idle = setTimeout(() => { scrubbing = false; play(); }, 260);
}
$('#acts').onclick = e => { const b = e.target.closest('[data-act]'); if (b) { const i = +b.dataset.act; scrubbing = false; film.currentTime = ACTS[i][0] + (i ? .3 : 0); hero.classList.add('walk'); pinned = true; play(); } };
let pinned = false;
const setPause = () => { $('.cue').classList.toggle('off', held); $('#filmPause').setAttribute('aria-label', held ? 'Play the film' : 'Pause the film'); };
$('#filmPause').onclick = () => { held = !held; held ? film.pause() : play(); setPause(); }; setPause();
function tick() {
  const t = film.currentTime, i = t >= LOOP ? 0 : ACTS.findLastIndex(a => t >= a[0] - .02);
  const a = ACTS[Math.max(0, i)], end = ACTS[i + 1]?.[0] ?? LOOP, b = $('#acts').children;
  if (i !== act && i >= 0) {
    act = i; [...b].forEach((x, k) => x.classList.toggle('on', k === i));
    $('#actName').textContent = a[2]; $('#actLine').textContent = a[3];
    $('#actBtn').textContent = a[4] ? 'View this piece' : 'Browse the wardrobe'; $('#actBtn').dataset.piece = a[4] || '';
  }
  [...b].forEach((x, k) => x.style.setProperty('--p', k < i ? 1 : k > i ? 0 : Math.min(1, Math.max(0, (t - a[0]) / (end - a[0])))));
  if (inView) requestAnimationFrame(tick);
}
$('#actBtn').onclick = e => e.currentTarget.dataset.piece ? showPiece(e.currentTarget.dataset.piece) : $('#wardrobe').scrollIntoView();
new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) { play(); requestAnimationFrame(tick); } else film.pause(); }).observe(hero);

function onScroll() {
  const y = scrollY, h = innerHeight, room = hero.offsetHeight - h, dy = y - lastY; lastY = y;
  $('.top').classList.toggle('solid', y > room + h - 90); $('.wa').classList.toggle('show', y > room + h * .6);
  if (y < room + 2 && dy) {
    if (Math.abs(dy) < h) scrubTo((scrubbing ? target : film.currentTime) + dy / h * 4.6);   // 4.6 seconds of film per screen scrolled
    pinned = false;
  }
  if (!pinned) hero.classList.toggle('walk', y > h * .16);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
document.addEventListener('visibilitychange', () => document.hidden ? film.pause() : play());

/* ── Automatic slider: 3 seconds a slide, endless, restarts its timer after a manual move ── */
const SLIDES = [
  ['green-pair', 's-green', 'For receptions', 'Bottle green velvet', 'A trained gown and a frock coat, embroidered in silver. Hired as a pair.', '#0f2c20', '#f7f1e6', '56% 12%'],
  ['plum-kurta', 's-kurta', 'For haldi and sangeet', 'Plum kurta and stole', 'A plain body, so the embroidered yoke and stole do the talking.', '#d2a683', '#21130d', '40% 9%'],
  ['burgundy-pair', 's-burgundy', 'For weddings', 'Burgundy and silver', 'Coin trim that moves when you do, and a velvet waistcoat to match.', '#4d0d1b', '#f7f1e6', '50% 8%'],
  ['diamond-jacket', 's-jacket', 'For engagements', 'Diamond-stitch jacket', 'White thread on black, with embroidered cuffs and hem.', '#f6f1ea', '#21130d', '50% 6%'],
  ['crystal-jacket', 's-crystal', 'For cocktail evenings', 'Crystal dinner jacket', 'Worked edge to edge, with the waistcoat and bow tie to finish it.', '#120c08', '#f7f1e6', '50% 30%'],
  ['ivory-pair', 's-ivory', 'For the ceremony', 'Ivory court pair', 'Long coats, gold thread and a full embroidered skirt.', '#d5cabd', '#21130d', '50% 7%'],
  ['stone-tux', 's-tux', 'For the last dance', 'Stone-lapel tuxedo', 'Velvet, with stonework down the lapel and shirt front.', '#1c1a12', '#f7f1e6', '50% 10%'],
];
const N = SLIDES.length, box = $('#slides');
box.innerHTML = [0, 1, 2].flatMap(r => SLIDES.map((s, i) => `<article class="slide" ${r !== 1 ? 'aria-hidden="true"' : `aria-label="${i + 1} of ${N}"`} style="--c:${s[5]};--t:${s[6]};--o:${s[7]}"><img src="img/${s[1]}.webp" alt="${r === 1 ? esc(s[3]) : ''}"><div><p>${s[2]}</p><h3>${s[3]}</h3><p>${s[4]}</p><button class="btn line" type="button" data-show="${s[0]}" ${r !== 1 ? 'tabindex="-1"' : ''}>See this look</button></div></article>`)).join('');
$('#dots').innerHTML = SLIDES.map((s, i) => `<button type="button" data-dot="${i}" aria-label="Show ${esc(s[3])}"></button>`).join('');
const cards = [...box.children], step = () => cards[1].offsetLeft - cards[0].offsetLeft;
let cur = N, auto = false, timer, sHeld = calm, sSeen = false, settle;
const at = i => i * step();
const jump = i => { box.style.scrollSnapType = 'none'; box.scrollTo({ left: at(i), behavior: 'instant' }); box.offsetWidth; box.style.scrollSnapType = ''; cur = i; mark(); };
const mark = () => { cards.forEach((c, i) => c.classList.toggle('on', i === cur)); [...$('#dots').children].forEach((d, i) => { d.classList.toggle('on', i === cur % N); d.setAttribute('aria-current', i === cur % N); }); };
const go = i => { if (i < 0 || i >= 3 * N) return; cur = i; auto = true; box.scrollTo({ left: at(i), behavior: calm ? 'instant' : 'smooth' }); mark(); arm(); };
const arm = () => { clearTimeout(timer); if (!sHeld && sSeen && !document.hidden) timer = setTimeout(() => go(cur + 1), 3000); };
box.addEventListener('scroll', () => { clearTimeout(settle); settle = setTimeout(() => {
  cur = Math.round(box.scrollLeft / step()); if (cur < N || cur >= 2 * N) { cards.forEach(c => c.style.transition = 'none'); jump(N + cur % N); requestAnimationFrame(() => requestAnimationFrame(() => cards.forEach(c => c.style.transition = ''))); } else mark(); if (!auto) arm(); auto = false; }, 140); });
$('#sPrev').onclick = () => go(cur - 1); $('#sNext').onclick = () => go(cur + 1);
$('#dots').onclick = e => { const d = e.target.closest('[data-dot]'); if (d) go(N + +d.dataset.dot); };
box.onkeydown = e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } };
const sBtn = $('#sPause'), sMark = () => { sBtn.classList.toggle('off', sHeld); sBtn.setAttribute('aria-label', sHeld ? 'Play the slider' : 'Pause the slider'); };
sBtn.onclick = () => { sHeld = !sHeld; sMark(); arm(); }; sMark();
new IntersectionObserver(([e]) => { sSeen = e.isIntersecting; arm(); }, { threshold: .3 }).observe(box);
document.addEventListener('visibilitychange', arm);
jump(N);

/* ── The rail ── */
const rail = $('#rail'), state = { who: 'All', occ: '' };
const HANG = '<svg class="hang" viewBox="0 0 200 62" aria-hidden="true"><path d="M100 36V25c0-5 11-7 11-15a11 11 0 0 0-21-4" fill="none" stroke="#54340f" stroke-width="3.4" stroke-linecap="round"/><path d="M100 33C72 41 34 50 9 56c-7 3-5 6 2 6h178c7 0 9-3 2-6-25-6-63-15-91-23Z" fill="#8c5526"/><path d="M100 35C74 43 40 51 16 57" fill="none" stroke="#c98d50" stroke-width="2"/></svg>';
$('#who').innerHTML = ['All', 'Women', 'Men', 'Pairs'].map(w => `<button type="button" data-who="${w}">${w === 'All' ? 'Everything' : w}</button>`).join('');
$('#occ').innerHTML = '<option value="">Any</option>' + Object.entries(OCC).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
$('#f-occasion').innerHTML = Object.entries(OCC).filter(([k]) => !/screen/.test(k)).map(([, v]) => `<option>${v}</option>`).join('') + '<option>Something else</option>';
function drawRail() {
  const L = PIECES.filter(p => (state.who === 'All' || p.who === state.who) && (!state.occ || p.occ.includes(state.occ)));
  rail.innerHTML = L.map((p, i) => `<article class="pc" style="--k:${(.7 + (i * 37 % 10) / 14).toFixed(2)}">${HANG}<button class="ph" type="button" data-show="${p.id}" aria-label="View ${p.name}"><img src="${p.img}" alt="${p.name}" width="720" height="1200" loading="lazy" draggable="false"></button><h3>${p.name}</h3><p>${p.line}</p><button class="text" type="button" data-add="${p.id}"></button></article>`).join('')
    || '<p style="padding:60px 0">Nothing on the rail matches both of those yet. Try another occasion, or ask us.</p>';
  $$('[data-who]').forEach(b => b.setAttribute('aria-pressed', b.dataset.who === state.who)); $('#occ').value = state.occ;
  $('#count').textContent = `${L.length} ${L.length === 1 ? 'piece' : 'pieces'}${state.occ ? ` for ${OCC[state.occ].toLowerCase()}` : ' on the rail'}`;
  rail.scrollLeft = 0; drawList();
}
$('#who').onclick = e => { const b = e.target.closest('[data-who]'); if (b) { state.who = b.dataset.who; drawRail(); rollIn(); } };
$('#occ').onchange = e => { state.occ = e.target.value; drawRail(); rollIn(); };
$('#layout').onclick = e => { const all = $('#railbox').classList.toggle('all'); e.target.setAttribute('aria-pressed', all); e.target.textContent = all ? 'Back to the rail' : 'See all together'; };
const nudge = d => rail.scrollBy({ left: d * rail.clientWidth * .7, behavior: 'smooth' });
$('#rPrev').onclick = () => nudge(-1); $('#rNext').onclick = () => nudge(1);
/* Hangers swing with the speed of the rail. */
let sw = 0, sv = 0, rl = 0, push = 0, swinging = false;
function swing() {
  const v = rail.scrollLeft - rl + push; rl = rail.scrollLeft; push *= .9;
  const want = Math.max(-7, Math.min(7, v * .22)); sv += (want - sw) * .07; sv *= .9; sw += sv;
  rail.style.setProperty('--sw', sw.toFixed(3) + 'deg');
  if (Math.abs(sw) + Math.abs(sv) + Math.abs(v) > .02) requestAnimationFrame(swing); else { swinging = false; rail.style.setProperty('--sw', '0deg'); }
}
const kick = () => { if (!swinging && !calm) { swinging = true; rl = rail.scrollLeft; requestAnimationFrame(swing); } };
rail.addEventListener('scroll', kick, { passive: true });
/* Like the film: the rail arrives from the right. */
function rollIn() {
  if (calm || $('#railbox').classList.contains('all')) return;
  [...rail.children].slice(0, 8).forEach((c, i) => c.animate?.([{ translate: '70vw 0' }, { translate: '0 0' }], { duration: 1100 + i * 60, easing: 'cubic-bezier(.16,.8,.24,1)' }));
  push = 34; kick();
}
let dx, dl, moved = 0;
rail.onpointerdown = e => { if (e.pointerType === 'mouse' && e.button === 0 && !$('#railbox').classList.contains('all')) { dx = e.clientX; dl = rail.scrollLeft; moved = 0; } };
addEventListener('pointermove', e => { if (dx == null) return; moved = Math.max(moved, Math.abs(e.clientX - dx)); if (moved > 5) { rail.classList.add('drag'); rail.scrollLeft = dl - (e.clientX - dx); } });
addEventListener('pointerup', () => { dx = null; setTimeout(() => { rail.classList.remove('drag'); moved = 0; }); });
rail.addEventListener('click', e => { if (moved > 5) { e.stopPropagation(); e.preventDefault(); } }, true);
drawRail();
const rolled = new IntersectionObserver(([e]) => { if (e.isIntersecting) { rollIn(); rolled.disconnect(); } }, { threshold: .15 }); rolled.observe($('#railbox'));

/* ── Occasions ── */
const FACE = { wedding: 's-ivory', sangeet: 'p-plum-lehenga', haldi: 's-kurta', engagement: 'p-blush-lehenga', reception: 's-green', cocktail: 'p-sequin', screen: 'p-anarkali', stage: 's-burgundy' };
$('#occList').innerHTML = Object.entries(OCC).map(([k, v]) => { const n = PIECES.filter(p => p.occ.includes(k)).length; return `<li><button type="button" data-occ="${k}">${v} <small>${n} pieces</small></button></li>`; }).join('');
$('#occPic').innerHTML = Object.entries(FACE).map(([k, f]) => `<img src="img/${f}.webp" alt="" data-face="${k}" loading="lazy">`).join('');
function face(k) {
  const on = $('#occPic .on'); if (on?.dataset.face === k) return;
  $$('#occPic img').forEach(i => { i.classList.toggle('was', i === on); i.classList.toggle('on', i.dataset.face === k); });
  $$('#occList button').forEach(b => b.classList.toggle('on', b.dataset.occ === k));
}
face('wedding');
$$('#occList button').forEach(b => { b.onpointerenter = b.onfocus = () => face(b.dataset.occ); b.onclick = () => { state.who = 'All'; state.occ = b.dataset.occ; drawRail(); $('#wardrobe').scrollIntoView(); }; });

/* ── Enquiry: builds a WhatsApp message as you type ── */
const now = new Date(), today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
$('#f-from').min = $('#f-to').min = today;
function compose() {
  const f = new FormData(form), g = k => (f.get(k) || '').toString().trim(), prod = g('mode') === 'production';
  const rows = prod
    ? [['Name', g('name')], ['Production', g('project')], ['Type of work', g('type')], ['On set', [nice(g('from')), nice(g('to'))].filter(Boolean).join(' to ')], ['City', g('city')], ['Brief', g('note')]]
    : [['Name', g('name')], ['Occasion', g('occasion')], ['Event date', nice(g('from'))], ['City', g('city')], ['Details', g('note')]];
  const text = `Hello AmazeCloset, I have a ${prod ? 'production' : 'celebration'} hire enquiry.\n\n${rows.filter(r => r[1]).map(r => r.join(': ')).join('\n')}${list.length ? `\n\nFrom my hire list:\n${listText()}` : ''}`;
  $('#send').href = waLink(text);
  $('#sendMail').href = `mailto:${MAIL}?subject=${encodeURIComponent(prod ? 'Production costume hire' : 'Celebration costume hire')}&body=${encodeURIComponent(text)}`;
  $('#picked').textContent = list.length ? `Including ${list.length} ${list.length === 1 ? 'piece' : 'pieces'} from your hire list: ${list.map(i => byId[i].name).join(', ')}.` : '';
}
form.addEventListener('input', e => { $(`#e-${e.target.name}`)?.replaceChildren(); compose(); });
const check = e => {
  const n = $('#f-name'), d = $('#f-from'), bad = [];
  if (!n.value.trim()) { $('#e-name').textContent = 'Please add your name.'; bad.push(n); }
  if (!d.value) { $('#e-from').textContent = 'Please pick a date, even a rough one.'; bad.push(d); }
  else if (d.value < today) { $('#e-from').textContent = 'That date has passed. Please pick a later one.'; bad.push(d); }
  if (bad[0]) { e.preventDefault(); bad[0].focus(); }
};
$('#send').onclick = $('#sendMail').onclick = check;
form.onsubmit = e => { e.preventDefault(); $('#send').click(); };
drawList();
}
