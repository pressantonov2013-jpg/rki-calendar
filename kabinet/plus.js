/* FREE / PLUS для кабинета Календаря РКИ. Подключение: <script src="plus.js?v=1"></script> после kabinet.js */
(function () {
  var PLUS_URL = 'https://lingvapolka.ru/';
  var CERT_IMG = 'assets/plus-cert.jpg';

  var css = '' +
    '@keyframes kpPulse{0%,100%{box-shadow:0 0 0 3px rgba(245,197,66,.45),0 0 14px rgba(245,197,66,.55)}50%{box-shadow:0 0 0 6px rgba(245,197,66,.25),0 0 26px rgba(245,197,66,.85)}}' +
    '.kp-plus{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(135deg,#ffe08a,#f5c542 55%,#e0a91c);color:#4a3200!important;font-weight:700;font-size:13px;padding:7px 14px;border-radius:999px;text-decoration:none!important;animation:kpPulse 1.8s ease-in-out infinite;white-space:nowrap}' +
    '.kp-plus:hover{filter:brightness(1.05);transform:translateY(-1px)}' +
    '.kp-plus small{font-weight:600;opacity:.85;font-size:12px}' +
    '.kp-cnt{display:flex;gap:8px;justify-content:center;margin-top:6px;flex-wrap:wrap}' +
    '.kp-tag{background:#fff;border-radius:999px;padding:3px 11px;font-size:12px;font-weight:700;line-height:1.4}' +
    '.kp-tag.f{border:2px solid #2fb37a;color:#0f6e46}.kp-tag.p{border:2px solid #d9a521;color:#7a5200}' +
    '.kp-free{outline:2px solid #2fb37a;outline-offset:3px;border-radius:12px;position:relative}' +
    '.ach-row{align-items:flex-start}' +
    '.kp-pcard{flex:0 0 150px;width:150px;outline:2px solid #d9a521;outline-offset:3px;border-radius:12px;position:relative;background:#fffaeb;text-decoration:none!important;color:inherit!important;display:flex;flex-direction:column;gap:6px}' +
    '.kp-badge{position:absolute;top:6px;left:6px;z-index:3;font-size:11px;font-weight:800;padding:2px 9px;border-radius:999px;letter-spacing:.04em}' +
    '.kp-badge.f{background:#dff5ea;color:#0f6e46}.kp-badge.p{background:#f5c542;color:#4a3200}' +
    '.kp-pcard img{width:100%;border-radius:8px;display:block;aspect-ratio:1055/1491;object-fit:cover;background:#1fb3b8}' +
    '.kp-pcard .kp-n{font-size:13px;font-weight:700;line-height:1.25}' +
    '.kp-pcard .kp-s{font-size:12px;color:#7a5200}' +
    '.kp-pcard .kp-b{background:#f5c542;color:#4a3200;border-radius:999px;padding:7px 10px;font-size:12px;font-weight:700;text-align:center}' +
    '.kp-note{margin-top:14px;background:#fff6dc;border:1px solid #efd27a;border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-size:13px;color:#5a3e00}' +
    '.kp-note a{background:#1d1b4a;color:#fff!important;border-radius:999px;padding:7px 14px;font-size:12px;font-weight:700;text-decoration:none!important;white-space:nowrap}' +
    '@media(max-width:600px){.kp-plus small{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function leaf(text) {
    var all = document.querySelectorAll('#app *');
    for (var i = 0; i < all.length; i++) if (all[i].children.length === 0 && all[i].textContent.trim() === text) return all[i];
    return null;
  }

  function header() {
    var r = document.querySelector('.top-r');
    if (!r || r.querySelector('.kp-plus')) return;
    var a = document.createElement('a');
    a.className = 'kp-plus'; a.href = PLUS_URL; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '★ PLUS <small>· повышение квалификации</small>';
    r.insertBefore(a, r.firstChild);
  }

  function counters() {
    var s = document.querySelector('.ach-s');
    if (!s) return;
    var m = s.textContent.match(/(\d+)\s*из\s*(\d+)/);
    var free = m ? m[1] + ' из ' + m[2] : '';
    var box = s.parentNode.querySelector('.kp-cnt');
    if (!box) { box = document.createElement('span'); box.className = 'kp-cnt'; s.parentNode.insertBefore(box, s.nextSibling); }
    var html = '<span class="kp-tag f">FREE · ' + free + '</span><span class="kp-tag p">PLUS · 0 из 1</span>';
    if (box.innerHTML !== html) box.innerHTML = html;
  }

  function certs() {
    var h = leaf('Мои сертификаты');
    if (!h) return;
    var box = h;
    while (box && box.querySelectorAll('img').length < 2) box = box.parentElement;
    if (!box) return;
    var grid = null, best = 0;
    box.querySelectorAll('*').forEach(function (el) {
      var n = 0;
      for (var i = 0; i < el.children.length; i++) if (el.children[i].querySelector('img')) n++;
      if (n > best) { best = n; grid = el; }
    });
    if (!grid || best < 2) return;
    Array.prototype.forEach.call(grid.children, function (c) {
      if (c.classList.contains('kp-pcard') || !c.querySelector('img') || c.querySelector('.kp-badge')) return;
      c.classList.add('kp-free');
      var b = document.createElement('span'); b.className = 'kp-badge f'; b.textContent = 'FREE';
      c.appendChild(b);
    });
    if (!grid.querySelector('.kp-pcard')) {
      var p = document.createElement('a');
      p.className = 'kp-pcard'; p.href = PLUS_URL; p.target = '_blank'; p.rel = 'noopener';
      p.innerHTML = '<span class="kp-badge p">PLUS</span>' +
        '<img src="' + CERT_IMG + '" alt="Сертификат «Эффективное обучение билингвов»" loading="lazy">' +
        '<span class="kp-n">Эффективное обучение билингвов</span>' +
        '<span class="kp-s">Повышение квалификации · 36 ак. ч.</span>' +
        '<span class="kp-b">Перейти на LingvaPolka →</span>';
      grid.appendChild(p);
    }
    if (!grid.parentNode.querySelector('.kp-note')) {
      var n = document.createElement('div');
      n.className = 'kp-note';
      n.innerHTML = '<span><b>FREE</b> — сертификаты за участие в проектах Календаря РКИ. <b>PLUS</b> — курсы повышения квалификации с удостоверением.</span>' +
        '<a href="' + PLUS_URL + '" target="_blank" rel="noopener">Смотреть курсы</a>';
      grid.parentNode.insertBefore(n, grid.nextSibling);
    }
  }

  var APROB_URL = 'https://aprobaciya.rki.center/';
  function stepOf(el) { while (el && !(el.classList && el.classList.contains('step'))) el = el.parentElement; return el; }
  function trial() {
    var titles = document.querySelectorAll('#app .s-title');
    for (var i = 0; i < titles.length; i++) {
      var tt = titles[i], txt = tt.textContent.trim(), step = stepOf(tt);
      Array.prototype.forEach.call(tt.children, function (c) { if (!c.className && c.textContent.trim() === 'Опрос для учеников') c.textContent = 'Опрос для учеников и учителей'; });
      if (/Опрос для учеников/.test(txt) && step && !step.querySelector('.kp-aprob')) {
        var box = document.createElement('div');
        box.className = 'kp-aprob m-actions';
        box.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-top:8px';
        box.innerHTML = '<a class="btn btn-primary btn-sm" href="' + APROB_URL + '" target="_blank" rel="noopener">Опрос для учеников →</a>' +
          '<a class="btn btn-quiet btn-sm" href="' + APROB_URL + '" target="_blank" rel="noopener">Опрос для учителей →</a>' +
          '<a class="btn btn-quiet btn-sm" href="' + APROB_URL + '" target="_blank" rel="noopener">Посмотреть апробацию</a>';
        (step.querySelector('.s-card') || step).appendChild(box);
      }
      if (/Сертификат участника апробации/.test(txt) && step) {
        step.querySelectorAll('button, a.btn').forEach(function (b) {
          if (b.textContent.trim() === 'Получить сертификат') b.textContent = 'Запросить сертификат апробации';
        });
        var h = step.querySelector('.s-hint');
        if (h && !h.querySelector('.kp-req')) {
          var r = document.createElement('div');
          r.className = 'kp-req';
          r.style.cssText = 'margin-top:4px;font-size:12px;opacity:.85';
          r.textContent = 'Сертификат пришлём на вашу почту после проверки заявки.';
          h.appendChild(r);
        }
      }
    }
  }

  var t;
  function run() { clearTimeout(t); t = setTimeout(function () { try { header(); counters(); certs(); trial(); } catch (e) {} }, 60); }
  var app = document.getElementById('app') || document.body;
  new MutationObserver(run).observe(app, { childList: true, subtree: true, characterData: true });
  run();
})();
