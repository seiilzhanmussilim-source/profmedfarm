/* ProfMedFarm V3.1 · меню, прайс-виджет, режим работы, формы заявок (API). Без библиотек. */
(function () {
  var d = document, h = d.documentElement, C = window.PMF_CONFIG || {}, KK = h.lang === 'kk', R = KK ? '../' : '';
  var WA = 'https://wa.me/' + (C.whatsapp || '77003430002');
  function all(s, fn) { d.querySelectorAll(s).forEach(fn); }
  h.classList.add('js');

  /* Меню */
  var b = d.querySelector('.burger'), nav = d.getElementById('site-nav');
  function setNav(o) {
    b.setAttribute('aria-expanded', o ? 'true' : 'false');
    b.setAttribute('aria-label', o ? b.dataset.close : b.dataset.open);
    h.classList.toggle('nav-open', o);
  }
  if (b && nav) {
    b.addEventListener('click', function () { setNav(b.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && h.classList.contains('nav-open')) { setNav(false); b.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024) setNav(false); });
  }

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    all('.reveal', function (el) { io.observe(el); });
  } else all('.reveal', function (el) { el.classList.add('in'); });

  /* Закреплённая кнопка WhatsApp (телефон): показываем, когда первый экран ушёл из вида */
  var bar = d.querySelector('.wa-bar'), first = d.querySelector('[data-first-screen]') || d.querySelector('main > section');
  if (bar) {
    if (first && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { h.classList.toggle('bar-on', !es[0].isIntersecting); }).observe(first);
    } else h.classList.add('bar-on');
  }

  /* Аналитика: window.PMF_TRACK(goal) — цели price-download, cta-whatsapp-*, form-submit */
  function track(n) { if (typeof window.PMF_TRACK === 'function') window.PMF_TRACK(n); }
  d.addEventListener('click', function (e) { var t = e.target.closest('[data-track]'); if (t) track(t.getAttribute('data-track')); });

  /* Прайс: price/price-status.js (backend) */
  var S = window.PMF_PRICE_STATUS || {};
  var T = KK ? {
    k: 'Прайс-парақ', dl: 'Excel жүктеу', req: 'Сұрау бойынша', ask: 'WhatsApp арқылы прайс сұрау',
    msg: 'Сәлеметсіз бе! ProfMedFarm компаниясының өзекті көтерме прайсын жіберуіңізді сұраймын',
    note: 'Фармацевтикалық және медициналық ұйымдарға арналған. Жария оферта болып табылмайды.',
    date: function (x) { return '<strong>' + x + '</strong> күйіне өзекті'; },
    rows: function (n) { return n.toLocaleString('ru-RU') + ' позиция'; }
  } : {
    k: 'Прайс-лист', dl: 'Скачать Excel', req: 'По запросу', ask: 'Запросить прайс в WhatsApp',
    msg: 'Здравствуйте! Пришлите, пожалуйста, актуальный оптовый прайс ProfMedFarm',
    note: 'Для фармацевтических и медицинских организаций. Не является публичной офертой.',
    date: function (x) { return 'Актуален на <strong>' + x + '</strong>'; },
    rows: function (n) {
      var a = n % 10, c = n % 100;
      return n.toLocaleString('ru-RU') + (a === 1 && c !== 11 ? ' позиция' : a > 1 && a < 5 && (c < 10 || c > 20) ? ' позиции' : ' позиций');
    }
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function priceHtml() {
    var k = '<p class="pw-k">' + T.k + '</p>';
    if (!S.available || !S.updated_at_display) {
      return k + '<p class="pw-date"><strong>' + T.req + '</strong></p><a class="btn btn-primary" href="' + WA + '?text=' +
        encodeURIComponent(T.msg) + '" target="_blank" rel="noopener" data-track="cta-whatsapp-price">' + T.ask + '</a>';
    }
    /* last_attempt_ok=false: отдаём файл и дату последнего успеха */
    var f = /^price\/[\w.-]+\.xlsx$/.test(S.file || '') ? S.file : 'price/ProfMedFarm_price.xlsx';
    var day = ((S.updated_at || '').slice(0, 10) || String(S.updated_at_display).split(' ')[0]).replace(/[^\d.-]/g, '');
    var n = parseInt(S.rows, 10), sz = parseInt(S.size_kb, 10);
    return k + '<p class="pw-date">' + T.date(esc(S.updated_at_display)) + '</p>' +
      (n > 0 ? '<p class="pw-rows">' + T.rows(n) + '</p>' : '') +
      '<a class="btn btn-primary" href="' + R + f + '" download="ProfMedFarm_price_' + day + '.xlsx" data-track="price-download">' + T.dl + '</a>' +
      '<span class="pw-meta">Excel' + (sz > 0 ? ', ' + sz + ' КБ' : '') + '</span><p class="pw-note">' + T.note + '</p>';
  }
  all('[data-price-widget]', function (w) { w.innerHTML = priceHtml(); });

  /* hours: строка или { ru, kk } */
  var hv = C.hours && (typeof C.hours === 'string' ? C.hours : C.hours[h.lang] || C.hours.ru);
  if (hv) all('[data-hours]', function (el) { el.textContent = hv; });

  /* GDP по флагу: [data-gdp] показываем только при gdpCertified === true, тогда скрываем [data-gdp-alt] */
  var G = C.gdpCertified === true;
  if (G) { all('[data-gdp]', function (el) { el.hidden = false; }); all('[data-gdp-alt]', function (el) { el.hidden = true; }); }

  /* Документы: кнопки PDF — только при published && file (docs/*.pdf), иначе остаётся «Запросить копию» */
  (C.documents || []).forEach(function (o) {
    if (o.id === 'gdp' && !G) return;
    all('[data-doc="' + o.id + '"]', function (c) {
      var t = c.querySelector('[data-doc-title]'), box = c.querySelector('[data-doc-actions]');
      if (t && o[h.lang]) t.textContent = o[h.lang];
      if (!box || !o.published || !/^docs\/[\w.-]+\.pdf$/.test(o.file || '')) return;
      var u = R + o.file, v = mk('a', 'btn btn-primary', KK ? 'PDF қарау' : 'Смотреть PDF'), s = mk('a', 'btn btn-outline', KK ? 'PDF жүктеу' : 'Скачать PDF');
      v.href = s.href = u; v.target = '_blank'; v.rel = 'noopener'; s.setAttribute('download', '');
      v.setAttribute('data-track', 'doc-view-' + o.id); s.setAttribute('data-track', 'doc-download-' + o.id);
      box.textContent = ''; box.append(v, s);
    });
  });

  function digits(v) {
    var x = v.replace(/\D/g, '');
    /* код страны снимаем только при «+7…» или 11 цифрах (8/7…); 10 цифр «700…» — это уже номер */
    if (/^\s*\+7/.test(v) || (x.length === 11 && /^[78]/.test(x))) x = x.slice(1);
    return x.slice(0, 10);
  }
  function fmt(s) {
    return '+7' + (s.length ? ' (' + s.slice(0, 3) : '') + (s.length >= 3 ? ')' : '') + (s.length > 3 ? ' ' + s.slice(3, 6) : '') +
      (s.length > 6 ? '-' + s.slice(6, 8) : '') + (s.length > 8 ? '-' + s.slice(8, 10) : '');
  }

  /* Сообщение с подстановкой ссылок: {tel} {wa} {mail} */
  var EM = C.email || 'pmp.office@mail.ru';
  var LK = { tel: ['tel:' + (C.phone || '+77003430002'), '+7 700 343 00 02'], wa: [WA, 'WhatsApp'], mail: ['mailto:' + EM, EM] };
  function rich(el, s) {
    el.textContent = '';
    String(s || '').split(/\{(\w+)\}/).forEach(function (p, i) {
      if (!(i % 2)) { if (p) el.append(p); return; }
      var L = LK[p]; if (!L) return;
      var a = d.createElement('a'); a.href = L[0]; a.textContent = L[1];
      if (p === 'wa') { a.target = '_blank'; a.rel = 'noopener'; }
      el.append(a);
    });
  }
  function mk(t, c, x) { var e = d.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }

  /* Заявки: POST JSON на leadEndpoint (BRIEF_V3 «API заявок»). Успех — только при ответе 201. */
  var REQ = { partner: ['org', 'name', 'phone', 'city', 'org_type', 'consent'], callback: ['name', 'phone', 'consent'] };
  all('form[data-form]', function (f) {
    var D = f.dataset, kind = D.form, E = f.elements, tel = E.phone, btn = f.querySelector('[type="submit"]'), st = f.querySelector('.form-status');
    /* Сайт без сервера заявок (бесплатный хостинг): форм нет совсем — раздел [data-form-section] скрываем целиком,
       иначе скрываем карточку формы (рядом уже есть WhatsApp и телефон). Замена текстом — только если карточки нет. */
    if (!C.leadEndpoint) {
      var fs = f.closest('[data-form-section]'), fc = f.closest('.form-card');
      if (fs) { fs.hidden = true; return; }
      if (fc) { fc.hidden = true; return; }
      var off = mk('div', 'form-off'), rn0 = f.parentNode.querySelector('.req-note');
      if (rn0) rn0.hidden = true;
      rich(off, h.lang === 'kk'
        ? 'Серіктес болу немесе кері қоңырау тапсырыс беру үшін {tel} нөміріне қоңырау шалыңыз, {wa} арқылы немесе {mail} поштасына жазыңыз.'
        : 'Чтобы стать партнёром или заказать обратный звонок, позвоните {tel}, напишите в {wa} или на {mail}. Ответим в рабочее время.');
      f.parentNode.replaceChild(off, f);
      return;
    }
    var t1 = 0, busy = false, label = btn.textContent;
    var list = (REQ[kind] || []).concat(E.email ? ['email'] : []);
    function start() { if (!t1) t1 = Date.now(); }
    f.addEventListener('focusin', start); f.addEventListener('input', start);
    if (tel) {
      tel.addEventListener('focus', function () { if (!tel.value) tel.value = '+7 '; });
      tel.addEventListener('blur', function () { if (!digits(tel.value).length) tel.value = ''; });
      tel.addEventListener('input', function (e) { if (!(e.inputType && e.inputType.indexOf('delete') === 0)) tel.value = fmt(digits(tel.value)); });
    }
    function ctl(n) { var c = E[n]; return c && !c.tagName ? f.querySelector('[data-group="' + n + '"]') : c; }
    function val(n) { var c = E[n]; return !c ? '' : c.type === 'checkbox' ? c.checked : String(c.value || '').trim(); }
    function focusN(n) { var c = E[n]; if (c) (c.tagName ? c : c[0]).focus(); }
    function setErr(n, msg) {
      var c = ctl(n), box = d.getElementById(f.id + '-' + n + '-err');
      if (c) c.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (box) box.textContent = msg || '';
      return !msg;
    }
    function rule(n) {
      var v = val(n);
      if (n === 'consent') return v ? '' : D.consent;
      if (n === 'org_type') return v ? '' : D.type;
      if (n === 'email') return !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : D.email;
      if (n === 'phone') { var k = digits(v).length; return k === 10 ? '' : k ? D.phone : D.req; }
      return v ? '' : D.req;
    }
    function srv(n, c) {
      if (c === 'required' && n !== 'consent' && n !== 'org_type') return D.req;
      return { phone: D.phone, email: D.email, consent: D.consent, org_type: D.type }[n] || D.bad;
    }
    list.forEach(function (n) {
      var c = ctl(n), ch = n === 'consent' || n === 'org_type';
      if (c) c.addEventListener(ch ? 'change' : 'blur', function () { if (ch || c.hasAttribute('aria-invalid')) setErr(n, rule(n)); });
    });
    function say(msg, err) { st.hidden = false; st.className = 'form-status' + (err ? ' err' : ''); rich(st, msg); }
    function lock(on) {
      busy = on; btn.disabled = on; btn.textContent = on ? D.sending : label;
      f.setAttribute('aria-busy', on ? 'true' : 'false');
    }
    function done(id) {
      var box = mk('div', 'form-done'), num = mk('p', 'form-done-n', D.num + ' ');
      box.setAttribute('role', 'status'); box.tabIndex = -1;
      num.append(mk('strong', '', id));
      box.append(mk('p', 'form-done-h', D.done), mk('p', '', D.done2), num);
      var card = f.parentNode, rn = card.querySelector('.req-note');
      if (rn) rn.hidden = true;
      card.replaceChild(box, f); box.focus();
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var bad = null;
      list.forEach(function (n) { if (!setErr(n, rule(n)) && !bad) bad = n; });
      if (bad) { focusN(bad); return; }
      var ms = t1 ? Date.now() - t1 : 0;
      if (ms < 3000) { say(D.slow, true); return; }
      if (location.protocol === 'file:' || !C.leadEndpoint) { say(D.off, true); return; }
      var x = {
        kind: kind, org: val('org'), name: val('name'), phone: '+7' + digits(val('phone')), city: val('city'),
        org_type: val('org_type'), email: val('email'), comment: val('comment'), consent: true, lang: h.lang,
        page: location.pathname, website: E.website ? E.website.value : '', elapsed_ms: ms
      };
      lock(true); st.hidden = true;
      var ac = window.AbortController ? new AbortController() : null, tm = ac && setTimeout(function () { ac.abort(); }, 20000);
      fetch(C.leadEndpoint, {
        method: 'POST', credentials: 'same-origin', signal: ac ? ac.signal : undefined,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(x)
      })
        .then(function (r) { return r.json().then(function (j) { return [r.status, j || {}]; }, function () { return [r.status, {}]; }); })
        .then(function (a) {
          var s = a[0], j = a[1], first = null;
          if (s === 201 && j.ok && /^[\w-]{1,40}$/.test(j.id || '')) { track('form-submit-' + kind); done(j.id); return; }
          if (s === 400 && j.errors) {
            Object.keys(j.errors).forEach(function (n) {
              if (ctl(n) && d.getElementById(f.id + '-' + n + '-err')) { setErr(n, srv(n, j.errors[n])); if (!first) first = n; }
            });
            if (first) { say(D.fix, true); focusN(first); return; }
          }
          say(s === 429 ? D.many : D.fail, true);
        }, function () { say(D.fail, true); })
        .then(function () { clearTimeout(tm); lock(false); });
    });
  });
})();
