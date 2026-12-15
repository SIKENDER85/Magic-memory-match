(function () {
  'use strict';
  var LEVELS = window.LEVELS;
  var THEMES = [
    ['🐶','🐱','🐰','🦁','🐼','🐸','🦄','🐵','🐯','🐨','🐥','🐙','🦊','🐷','🐮','🐢','🐧','🦉','🐬','🐞'],
    ['🍎','🍌','🍇','🍓','🍉','🍍','🥭','🍒','🍑','🍋','🥝','🍐','🍊','🥥','🍅','🥕','🌽','🍔','🍕','🍩'],
    ['🚗','🚕','🚌','🚒','🚑','🚜','🚲','🛴','🚁','🚀','🚂','⛵','🛵','🚢','🎈','🧸','⚽','🎨','🎸','🥁'],
    ['⭐','🌙','🌈','🔥','🌸','🌻','🍀','🌵','🌲','🍄','🐚','🦋','🌊','🌍','🪐','💎','🍁','🌴','🎃','🔔']
  ];
  var ICON = ['🐶', '🍎', '🚗', '⭐'];

  var T = {
    hi: { title:'Magic Memory Match', choose:'Level chuno (50 level)', level:'Level', moves:'Chaal',
          win:'Shabaash! 🎉', info:'Aapne {m} chaal mein poora kiya', next:'Agla ▶', again:'Phir se ↻', menu:'Menu ☰',
          done:'Saare 50 level poore! 🏆' },
    en: { title:'Magic Memory Match', choose:'Choose a level (50 levels)', level:'Level', moves:'Moves',
          win:'Well done! 🎉', info:'You finished in {m} moves', next:'Next ▶', again:'Again ↻', menu:'Menu ☰',
          done:'All 50 levels complete! 🏆' }
  };

  var S = { unlocked: 1, stars: [], lang: 'hi', sound: true };
  try { var raw = localStorage.getItem('mmm-save2'); if (raw) { var o = JSON.parse(raw); for (var k in o) S[k] = o[k]; } } catch (e) {}
  function save() { try { localStorage.setItem('mmm-save2', JSON.stringify(S)); } catch (e) {} }

  function $(id) { return document.getElementById(id); }
  function tr(k) { return T[S.lang][k]; }

  var board = $('board'), first = null, lock = false, moves = 0, matched = 0, cur = 0, runId = 0;

  // ---- sound ----
  var ac = null;
  function beep(f, d) {
    if (!S.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = f; g.gain.value = 0.08;
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + d);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
    } catch (e) {}
  }

  // ---- helpers ----
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function show(which) {
    $('menu').hidden = which !== 'menu';
    $('game').hidden = which !== 'game';
  }

  // ---- language / texts ----
  function applyLang() {
    var els = document.querySelectorAll('[data-i]');
    for (var i = 0; i < els.length; i++) els[i].textContent = tr(els[i].getAttribute('data-i'));
    $('btnLang').textContent = S.lang === 'hi' ? 'EN' : 'हिं';
    $('btnSound').textContent = S.sound ? '🔊' : '🔇';
    $('btnNext').textContent = tr('next');
    $('btnAgain').textContent = tr('again');
    $('btnMenu').textContent = tr('menu');
    document.documentElement.lang = S.lang === 'hi' ? 'hi' : 'en';
    renderMenu(); updateBar();
  }

  // ---- menu ----
  function renderMenu() {
    var box = $('levels'); box.innerHTML = '';
    LEVELS.forEach(function (lv, i) {
      var b = document.createElement('button');
      var locked = i + 1 > S.unlocked;
      var st = S.stars[i] || 0;
      b.innerHTML = (locked ? '🔒' : (i + 1)) + '<small>' + (locked ? '' : '⭐'.repeat(st) + '☆'.repeat(3 - st)) + '</small>';
      if (locked) b.className = 'locked';
      b.addEventListener('click', function () { if (!locked) startLevel(i); else beep(200, .1); });
      box.appendChild(b);
    });
    if (S.unlocked > 10) {
      var target = box.children[Math.min(S.unlocked, LEVELS.length) - 1];
      if (target && target.scrollIntoView) { try { target.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
    }
  }

  // ---- game ----
  function updateBar() {
    $('lvl').textContent = tr('level') + ' ' + (cur + 1) + '/' + LEVELS.length + ' ' + ICON[LEVELS[cur].theme];
    $('moves').textContent = tr('moves') + ': ' + moves;
  }

  function startLevel(i) {
    cur = i; moves = 0; matched = 0; first = null; lock = false;
    var id = ++runId, L = LEVELS[i];
    $('modal').hidden = true;
    var pool = shuffle(THEMES[L.theme].slice()).slice(0, L.pairs);
    var deck = shuffle(pool.concat(pool));
    board.style.gridTemplateColumns = 'repeat(' + L.cols + ',1fr)';
    board.style.gap = L.cols >= 6 ? '6px' : '10px';
    board.style.maxWidth = (L.cols * 110) + 'px';
    board.innerHTML = '';
    deck.forEach(function (e) {
      var b = document.createElement('button');
      b.className = 'card';
      b.setAttribute('data-e', e);
      b.innerHTML = '<div class="inner"><div class="face front">❓</div><div class="face back">' + e + '</div></div>';
      b.addEventListener('click', function () { onCard(b); });
      board.appendChild(b);
    });
    show('game'); updateBar();
    if (L.preview > 0) {          // shuru mein sab cards thodi der dikhao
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
    b.classList.add('flipped'); beep(520, .08);
    if (!first) { first = b; return; }
    moves++; updateBar();
    if (first.getAttribute('data-e') === b.getAttribute('data-e')) {
      first.classList.add('matched'); b.classList.add('matched');
      first = null; matched++; beep(800, .15);
      if (matched === LEVELS[cur].pairs) setTimeout(win, 650);
    } else {
      lock = true;
      var a = first; first = null;
      setTimeout(function () { a.classList.remove('flipped'); b.classList.remove('flipped'); lock = false; }, 750);
    }
  }

  function win() {
    var p = LEVELS[cur].pairs;
    var f3 = p <= 6 ? 1.5 : 1.9, f2 = p <= 6 ? 2.3 : 3;
    var st = moves <= Math.ceil(p * f3) ? 3 : (moves <= p * f2 ? 2 : 1);
    if (!S.stars[cur] || st > S.stars[cur]) S.stars[cur] = st;
    if (cur + 2 > S.unlocked && cur + 1 < LEVELS.length) S.unlocked = cur + 2;
    save();
    var last = cur === LEVELS.length - 1;
    $('stars').textContent = '⭐'.repeat(st) + '☆'.repeat(3 - st);
    $('winInfo').textContent = last ? tr('done') : tr('info').replace('{m}', moves);
    $('btnNext').hidden = last;
    $('modal').hidden = false;
    beep(660, .15); setTimeout(function () { beep(880, .2); }, 160); setTimeout(function () { beep(1100, .3); }, 340);
    confetti();
    renderMenu();
  }

  function confetti() {
    var sy = ['🎉', '⭐', '🎈', '✨', '💖'];
    for (var i = 0; i < 24; i++) {
      var s = document.createElement('span');
      s.className = 'conf'; s.textContent = sy[i % sy.length];
      s.style.left = Math.random() * 100 + 'vw';
      s.style.animationDelay = Math.random() * 0.8 + 's';
      document.body.appendChild(s);
      (function (el) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3600); })(s);
    }
  }

  // ---- buttons ----
  $('btnSound').addEventListener('click', function () { S.sound = !S.sound; save(); applyLang(); });
  $('btnLang').addEventListener('click', function () { S.lang = S.lang === 'hi' ? 'en' : 'hi'; save(); applyLang(); });
  $('btnBack').addEventListener('click', function () { runId++; show('menu'); renderMenu(); });
  $('btnMenu').addEventListener('click', function () { $('modal').hidden = true; show('menu'); renderMenu(); });
  $('btnAgain').addEventListener('click', function () { startLevel(cur); });
  $('btnNext').addEventListener('click', function () { startLevel(cur + 1); });

  applyLang(); show('menu');
})();
