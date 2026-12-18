(function () {
  'use strict';
  var W = window;
  var EM = [
    ['🐶','🐱','🐰','🦁','🐼','🐸','🦄','🐵','🐯','🐨','🐥','🐙','🦊','🐷','🐮','🐢','🐧','🦉','🐬','🐞'],
    ['🍎','🍌','🍇','🍓','🍉','🍍','🥭','🍒','🍑','🍋','🥝','🍐','🍊','🥥','🍅','🥕','🌽','🍔','🍕','🍩'],
    ['🚗','🚕','🚌','🚒','🚑','🚜','🚲','🛴','🚁','🚀','🚂','⛵','🛵','🚢','🎈','🧸','⚽','🎨','🎸','🥁'],
    ['⭐','🌙','🌈','🔥','🌸','🌻','🍀','🌵','🌲','🍄','🐚','🦋','🌊','🌍','🪐','💎','🍁','🌴','🎃','🔔']
  ];
  var ICON = ['🐶', '🍎', '🚗', '⭐'];
  var LANGS = ['hi', 'en', 'hg'], LNAME = ['हिंदी', 'English', 'Hinglish'];
  var REW = [5, 10, 15, 20, 25, 30, 50];
  var MT = { matches: [[15,10],[25,15],[40,25]], levels: [[2,10],[3,15],[5,25]], stars: [[5,10],[8,15],[12,25]], combo: [[3,10],[4,15],[5,20]] };
  var CT = [['sunset','#ffa99f','#7b2ff7'],['ocean','#6fb7ff','#0077b6'],['forest','#8fd19e','#2d6a4f'],
            ['candy','#d6c2ff','#e91e8c'],['night','#0a0618','#5b2bd6'],['gold','#ffd166','#c77d00']];

  // har text: [Hindi, English, Hinglish]
  var D = {
    play:['▶ खेलो','▶ Play','▶ Khelo'], daily:['🎁 रोज़ का इनाम','🎁 Daily Reward','🎁 Roz ka inaam'],
    claim:['इनाम लो','Claim','Inaam lo'], claimed:['आज का इनाम मिल गया ✓','Claimed today ✓','Aaj ka inaam mil gaya ✓'],
    day:['दिन','Day','Din'], missions:['🎯 आज के मिशन','🎯 Daily Missions','🎯 Aaj ke missions'],
    start:['शुरू करो','Start','Shuru karo'], claimM:['🪙{r} लो','Claim 🪙{r}','🪙{r} lo'], done:['पूरा ✓','Done ✓','Poora ✓'],
    m_matches:['{n} मैच बनाओ','Make {n} matches','{n} match banao'], m_levels:['{n} लेवल जीतो','Win {n} levels','{n} level jeeto'],
    m_stars:['{n} स्टार कमाओ','Earn {n} stars','{n} star kamao'], m_combo:['कॉम्बो ×{n} बनाओ','Reach combo ×{n}','Combo ×{n} banao'],
    brk:['स्पॉन्सर ब्रेक {i}/{n}','Sponsor break {i}/{n}','Sponsor break {i}/{n}'],
    wait:['रुकिए… {s} सेकंड','Please wait… {s}s','Ruko… {s} second'], cont:['आगे बढ़ो','Continue','Aage badho'], cancel:['रद्द करो','Cancel','Cancel'],
    earlier:['⬇ पिछले लेवल','⬇ Earlier levels','⬇ Pichle levels'], level:['लेवल','Level','Level'], moves:['चाल','Moves','Chaal'],
    matchN:['{n} एक जैसे कार्ड मिलाओ! ×{n}','Match {n} identical cards! ×{n}','{n} same cards milao! ×{n}'],
    win:['शाबाश! 🎉','Well done! 🎉','Shabaash! 🎉'], info:['आपने {m} चाल में पूरा किया','You finished in {m} moves','Aapne {m} chaal mein poora kiya'],
    next:['अगला ▶','Next ▶','Agla ▶'], again:['फिर से ↻','Again ↻','Phir se ↻'], tolevels:['लेवल ☰','Levels ☰','Levels ☰'],
    adbtn:['💖 हमें सपोर्ट करें (विज्ञापन)','💖 Support us (Ad)','💖 Humein support karo (Ad)'], adtitle:['विज्ञापन','Advertisement','Vigyapan (Ad)'],
    adtext:['यह एक स्पॉन्सर लिंक है जो नए टैब में खुलेगा। बच्चे बड़ों से पूछकर ही खोलें।','This is a sponsor link that opens in a new tab. Kids, please ask a grown-up first.','Ye ek sponsor ka link hai jo naye tab mein khulega. Bacche bade ki ijazat se hi kholen.'],
    adgo:['खोलो ↗','Open ↗','Kholo ↗'], adno:['नहीं','No','Nahi'],
    settings:['⚙️ सेटिंग्स','⚙️ Settings','⚙️ Settings'], lang:['भाषा','Language','Bhasha'], theme:['थीम','Theme','Theme'],
    sound:['आवाज़','Sound','Awaaz'], close:['बंद करो','Close','Band karo'],
    th_sunset:['सूर्यास्त','Sunset','Sunset'], th_ocean:['समुद्र','Ocean','Ocean'], th_forest:['जंगल','Forest','Forest'],
    th_candy:['कैंडी','Candy','Candy'], th_night:['रात','Night','Night'], th_gold:['सोना','Gold','Gold']
  };

  var S = { unlocked: 1, stars: [], lang: 'hg', sound: true, coins: 10, theme: 'sunset', dl: { last: '', streak: 0 }, mis: null };
  try { var raw = localStorage.getItem('mmm-save2'); if (raw) { var o = JSON.parse(raw); for (var k in o) S[k] = o[k]; } } catch (e) {}
  if (!S.v) { if (S.lang === 'hi') S.lang = 'hg'; S.v = 4; }        // purana 'hi' = Hinglish tha
  var lastDone = -1;
  for (var q = 0; q < S.stars.length; q++) if (S.stars[q]) lastDone = q;
  S.unlocked = Math.max(S.unlocked, lastDone + 2);                    // purani progress bachi rahe
  function save() { try { localStorage.setItem('mmm-save2', JSON.stringify(S)); } catch (e) {} }

  function $(id) { return document.getElementById(id); }
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function tr(k, o) {
    var s = D[k][LANGS.indexOf(S.lang)];
    if (o) for (var x in o) s = s.replace(new RegExp('\\{' + x + '\\}', 'g'), o[x]);
    return s;
  }
  function ymd(off) { var d = new Date(Date.now() + (off || 0) * 864e5); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var ADS = W.ADS_ENABLED === true && /^https:\/\//.test(W.SMARTLINK_URL || '');
  var board = $('board'), sel = [], lock = false, moves = 0, matched = 0, cur = 0, runId = 0, combo = 0, rows = 1, curCols = 2, scr = 'home', railFrom = null, brkTimer = null, brkNext = null;

  // ---- sound ----
  var ac = null;
  function beep(f, d) {
    if (!S.sound) return;
    try {
      ac = ac || new (W.AudioContext || W.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = f; g.gain.value = 0.08;
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + d);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
    } catch (e) {}
  }
  function confetti() {
    var sy = ['🎉', '⭐', '🎈', '✨', '💖'];
    for (var i = 0; i < 24; i++) {
      var s = el('span', 'conf'); s.textContent = sy[i % sy.length];
      s.style.left = Math.random() * 100 + 'vw'; s.style.animationDelay = Math.random() * 0.8 + 's';
      document.body.appendChild(s);
      (function (x) { setTimeout(function () { if (x.parentNode) x.parentNode.removeChild(x); }, 3600); })(s);
    }
  }

  // ---- screens / language / theme ----
  function show(n) {
    scr = n;
    ['home', 'rail', 'game'].forEach(function (s) { $(s).hidden = s !== n; });
    if (n === 'home') renderHome();
    if (n === 'rail') { railFrom = null; renderRail(); }
  }
  function applyTheme() { document.documentElement.setAttribute('data-theme', S.theme); }
  function updateCoins() { $('coins').textContent = '🪙 ' + S.coins; }
  function refresh() {
    var els = document.querySelectorAll('[data-i]');
    for (var i = 0; i < els.length; i++) els[i].textContent = tr(els[i].getAttribute('data-i'));
    document.documentElement.lang = S.lang === 'en' ? 'en' : 'hi';
    updateCoins(); renderSet(); updateBar();
    if (scr === 'home') renderHome();
    if (scr === 'rail') renderRail();
  }
  function renderSet() {
    var a = $('setLang'); a.innerHTML = '';
    LANGS.forEach(function (l, i) {
      var b = el('button', S.lang === l ? 'on' : ''); b.textContent = LNAME[i];
      b.addEventListener('click', function () { S.lang = l; save(); refresh(); }); a.appendChild(b);
    });
    var c = $('setTheme'); c.innerHTML = '';
    CT.forEach(function (t) {
      var b = el('button', 'sw' + (S.theme === t[0] ? ' on' : '')); b.textContent = tr('th_' + t[0]);
      b.style.background = 'linear-gradient(135deg,' + t[1] + ',' + t[2] + ')';
      b.addEventListener('click', function () { S.theme = t[0]; save(); applyTheme(); renderSet(); }); c.appendChild(b);
    });
    $('btnSnd').textContent = S.sound ? '🔊 ON' : '🔇 OFF';
  }

  // ---- daily reward ----
  function renderDaily() {
    var t = ymd(0), dl = S.dl, claimed = dl.last === t;
    var idx = (claimed ? dl.streak - 1 : (dl.last === ymd(-1) ? dl.streak : 0)) % 7;
    var h = '<b>' + tr('daily') + '</b><div class="days">';
    REW.forEach(function (r, i) {
      h += '<div class="dday' + (i === idx ? ' on' : '') + (i < idx || (i === idx && claimed) ? ' done' : '') + '">' + tr('day') + ' ' + (i + 1) + '<br>🪙' + r + '</div>';
    });
    var box = $('daily'); box.innerHTML = h + '</div>';
    var b = el('button'); b.textContent = claimed ? tr('claimed') : tr('claim'); b.disabled = claimed;
    b.addEventListener('click', function () {
      if (S.dl.last === ymd(0)) return;
      var streak = S.dl.last === ymd(-1) ? S.dl.streak + 1 : 1;
      S.coins += REW[(streak - 1) % 7]; S.dl = { last: ymd(0), streak: streak };
      save(); updateCoins(); renderDaily(); beep(880, .25); confetti();
    });
    box.appendChild(b);
  }

  // ---- missions ----
  function genMissions() {
    var d = ymd(0); if (S.mis && S.mis.d === d) return;
    var h = 0; for (var i = 0; i < d.length; i++) h = (h * 31 + d.charCodeAt(i)) >>> 0;
    var types = Object.keys(MT), r = h % 4, list = [];
    types = types.slice(r).concat(types.slice(0, r)).slice(0, 3);
    types.forEach(function (t, j) { var m = MT[t][(h + j) % 3]; list.push({ t: t, n: m[0], r: m[1], st: 0, p: 0, c: 0 }); });
    S.mis = { d: d, list: list }; save();
  }
  function mp(t, v, isMax) {
    if (!S.mis) return;
    S.mis.list.forEach(function (m) { if (m.t === t && m.st && !m.c) m.p = isMax ? Math.max(m.p, v) : m.p + v; });
  }
  function renderMissions() {
    genMissions();
    var box = $('mlist'); box.innerHTML = '';
    S.mis.list.forEach(function (m) {
      var row = el('div', 'mrow'), pc = Math.min(100, Math.round(m.p / m.n * 100));
      row.innerHTML = '<div class="mtx"><b>' + tr('m_' + m.t, { n: m.n }) + '</b><div class="bar2"><i style="width:' + (m.st ? pc : 0) + '%"></i></div><small>' +
        (m.st ? Math.min(m.p, m.n) + '/' + m.n + ' · ' : '') + '🪙 ' + m.r + '</small></div>';
      var b = el('button');
      if (m.c) { b.textContent = tr('done'); b.disabled = true; }
      else if (m.st && m.p >= m.n) {
        b.textContent = tr('claimM', { r: m.r });
        b.addEventListener('click', function () { m.c = 1; S.coins += m.r; save(); updateCoins(); renderMissions(); beep(880, .2); confetti(); });
      } else if (m.st) { b.textContent = '▶'; b.addEventListener('click', function () { show('rail'); }); }
      else { b.textContent = tr('start'); b.addEventListener('click', function () { startMission(m); }); }
      row.appendChild(b); box.appendChild(row);
    });
  }
  function startMission(m) {
    var n = ADS ? rnd(W.AD_BREAKS_MIN || 1, W.AD_BREAKS_MAX || 3) : 0;   // 1 se 3 sponsor break
    runBreaks(1, n, function () { m.st = 1; save(); renderMissions(); beep(660, .15); });
  }
  function runBreaks(i, n, done) {
    if (i > n) { done(); return; }
    var s = W.AD_BREAK_SECONDS || 5;
    $('brk').hidden = false; $('brkT').textContent = tr('brk', { i: i, n: n });
    function tick() { $('brkW').textContent = s > 0 ? tr('wait', { s: s }) : ''; $('brkGo').disabled = s > 0; }
    tick(); clearInterval(brkTimer);
    brkTimer = setInterval(function () { if (s > 0) { s--; tick(); } if (s <= 0) clearInterval(brkTimer); }, 1000);
    brkNext = function () { $('brk').hidden = true; runBreaks(i + 1, n, done); };
  }
  function renderHome() { renderDaily(); renderMissions(); }

  // ---- level rail (infinite) ----
  function renderRail() {
    var u = S.unlocked; if (railFrom === null) railFrom = Math.max(1, u - 7);
    var box = $('railbox'); box.innerHTML = '';
    for (var n = u + 4; n >= railFrom; n--) {
      (function (n) {
        var locked = n > u, st = S.stars[n - 1] || 0;
        var b = el('button', 'node' + (locked ? ' locked' : '') + (n === u ? ' cur' : '') + (n % 10 === 0 ? ' boss' : ''));
        b.innerHTML = (locked ? '🔒' : n) + '<small>' + (locked ? '' : '⭐'.repeat(st) + '☆'.repeat(3 - st)) + '</small>';
        b.style.transform = 'translateX(' + Math.round(Math.sin(n * 0.9) * 70) + 'px)';
        b.addEventListener('click', function () { if (!locked) startLevel(n - 1); else beep(200, .1); });
        box.appendChild(b);
      })(n);
    }
    if (railFrom > 1) {
      var m = el('button'); m.textContent = tr('earlier');
      m.addEventListener('click', function () { railFrom = Math.max(1, railFrom - 10); renderRail(); });
      box.appendChild(m);
    }
  }

  // ---- game ----
  function updateBar() {
    var L = W.getLevel(cur), g = L.group;
    $('lvl').textContent = tr('level') + ' ' + (cur + 1) + ' ' + ICON[L.theme] + (g > 2 ? ' ×' + g : '');
    $('moves').textContent = tr('moves') + ': ' + moves;
    $('combo').textContent = combo > 1 ? '🔥 x' + combo : '';
    updateCoins();
  }
  function fitBoard() {
    var w = Math.max(220, (W.innerHeight - 210) * curCols / rows);
    board.style.maxWidth = Math.min(curCols * 140, w) + 'px';
  }
  W.addEventListener('resize', fitBoard);

  function startLevel(i) {
    cur = i; moves = 0; matched = 0; lock = false; combo = 0; sel = [];
    var id = ++runId, L = W.getLevel(i), g = L.group;
    $('modal').hidden = true;
    var pool = shuffle(EM[L.theme].slice()).slice(0, L.pairs), deck = [];
    pool.forEach(function (e) { for (var c = 0; c < g; c++) deck.push(e); });
    shuffle(deck);
    $('note').textContent = g > 2 ? tr('matchN', { n: g }) : '';
    board.style.gridTemplateColumns = 'repeat(' + L.cols + ',1fr)';
    board.style.gap = L.cols >= 6 ? '6px' : '10px';
    rows = Math.ceil(deck.length / L.cols); curCols = L.cols; fitBoard();
    board.innerHTML = '';
    deck.forEach(function (e) {
      var b = el('button', 'card'); b.setAttribute('data-e', e);
      b.innerHTML = '<div class="inner"><div class="face front">❓</div><div class="face back">' + e + '</div></div>';
      b.addEventListener('click', function () { onCard(b); });
      board.appendChild(b);
    });
    show('game'); updateBar();
    if (L.preview > 0) {
      lock = true;
      var cards = board.children, n;
      for (n = 0; n < cards.length; n++) cards[n].classList.add('flipped');
      setTimeout(function () {
        if (id !== runId) return;
        for (var m = 0; m < cards.length; m++) cards[m].classList.remove('flipped');
        lock = false;
      }, L.preview + 400);
    }
  }

  function onCard(b) {
    if (lock || b.classList.contains('flipped') || b.classList.contains('matched')) return;
    var g = W.getLevel(cur).group;
    b.classList.add('flipped'); beep(520, .08); sel.push(b);
    if (sel.length < g) return;
    moves++; updateBar();
    var e = sel[0].getAttribute('data-e');
    if (sel.every(function (c) { return c.getAttribute('data-e') === e; })) {
      sel.forEach(function (c) { c.classList.add('matched'); });
      sel = []; matched++; combo++;
      S.coins += Math.min(5, combo); mp('matches', 1); mp('combo', combo, true); save();
      beep(800 + combo * 60, .15); updateBar();
      if (matched === W.getLevel(cur).pairs) setTimeout(win, 650);
    } else {
      lock = true; combo = 0; updateBar();
      var cards = sel, id = runId; sel = [];
      setTimeout(function () {
        if (id !== runId) return;
        cards.forEach(function (c) { c.classList.remove('flipped'); });
        lock = false;
      }, 750);
    }
  }

  function win() {
    var p = W.getLevel(cur).pairs, g3 = W.getLevel(cur).group > 2;
    var f3 = g3 ? 2.2 : (p <= 6 ? 1.5 : 1.9), f2 = g3 ? 3.4 : (p <= 6 ? 2.3 : 3);
    var st = moves <= Math.ceil(p * f3) ? 3 : (moves <= p * f2 ? 2 : 1);
    if (!S.stars[cur] || st > S.stars[cur]) S.stars[cur] = st;
    S.unlocked = Math.max(S.unlocked, cur + 2);                       // levels kabhi khatam nahi hote
    S.coins += st * 3; mp('levels', 1); mp('stars', st); save(); updateBar();
    $('stars').textContent = '⭐'.repeat(st) + '☆'.repeat(3 - st);
    $('winInfo').textContent = tr('info', { m: moves }) + '  🪙 +' + (st * 3);
    $('modal').hidden = false;
    beep(660, .15); setTimeout(function () { beep(880, .2); }, 160); setTimeout(function () { beep(1100, .3); }, 340);
    confetti();
  }

  // ---- sponsor link (sirf user ke tap par, confirm ke baad) ----
  function adAsk() { $('adbox').hidden = false; }
  if (ADS) { $('btnAd').hidden = false; $('btnAd2').hidden = false; } else { $('brkAd').hidden = true; }
  ['btnAd', 'btnAd2', 'brkAd'].forEach(function (id) { $(id).addEventListener('click', adAsk); });
  $('adNo').addEventListener('click', function () { $('adbox').hidden = true; });
  $('adGo').addEventListener('click', function () { $('adbox').hidden = true; W.open(W.SMARTLINK_URL, '_blank', 'noopener,noreferrer'); });
  $('brkGo').addEventListener('click', function () { if (!$('brkGo').disabled && brkNext) brkNext(); });
  $('brkNo').addEventListener('click', function () { clearInterval(brkTimer); $('brk').hidden = true; });

  // ---- power-ups ----
  function spend(c) { if (S.coins < c) { beep(180, .15); return false; } S.coins -= c; save(); updateBar(); return true; }
  $('btnHint').addEventListener('click', function () {
    if (lock || $('game').hidden) return;
    var g = W.getLevel(cur).group;
    var cards = [].slice.call(board.children).filter(function (c) { return !c.classList.contains('matched'); });
    var target = null, grp = {}, k;
    if (sel.length) {
      var e = sel[0].getAttribute('data-e');
      target = cards.filter(function (c) { return c.getAttribute('data-e') === e && sel.indexOf(c) < 0; });
    } else {
      cards.forEach(function (c) { k = c.getAttribute('data-e'); (grp[k] = grp[k] || []).push(c); });
      for (k in grp) if (grp[k].length >= g) { target = grp[k]; break; }
    }
    if (!target || !target.length || !spend(5)) return;
    target.forEach(function (c) { c.classList.add('glow'); }); beep(700, .1);
    setTimeout(function () { target.forEach(function (c) { c.classList.remove('glow'); }); }, 1800);
  });
  $('btnPeek').addEventListener('click', function () {
    if (lock || $('game').hidden) return;
    var cards = [].slice.call(board.children).filter(function (c) { return !c.classList.contains('matched') && !c.classList.contains('flipped'); });
    if (!cards.length || !spend(10)) return;
    var id = runId; lock = true; beep(500, .1);
    cards.forEach(function (c) { c.classList.add('flipped'); });
    setTimeout(function () { if (id !== runId) return; cards.forEach(function (c) { c.classList.remove('flipped'); }); lock = false; }, 1300);
  });

  // ---- buttons ----
  $('btnHome').addEventListener('click', function () { runId++; $('modal').hidden = true; show('home'); });
  $('btnPlay').addEventListener('click', function () { show('rail'); });
  $('btnBack').addEventListener('click', function () { runId++; show('rail'); });
  $('btnLv').addEventListener('click', function () { $('modal').hidden = true; show('rail'); });
  $('btnAgain').addEventListener('click', function () { startLevel(cur); });
  $('btnNext').addEventListener('click', function () { startLevel(cur + 1); });
  $('btnSet').addEventListener('click', function () { renderSet(); $('setbox').hidden = false; });
  $('setX').addEventListener('click', function () { $('setbox').hidden = true; });
  $('btnSnd').addEventListener('click', function () { S.sound = !S.sound; save(); renderSet(); });

  // ---- shuru: splash -> home ----
  var started = false;
  function endSplash() { if (started) return; started = true; $('splash').hidden = true; $('app').hidden = false; show('home'); }
  applyTheme(); genMissions(); refresh();
  $('splash').addEventListener('click', endSplash);
  setTimeout(endSplash, 2200);
})();
