/* Northstar Pathways — shared scripts */
(function () {
  var WA = '2348167890123';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function img(id, w, h) { return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=' + w + '&h=' + h + '&fit=crop'; }
  function wa(text) { window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- NAV ---------- */
  var toggle = $('.nav-toggle'), links = $('.nav-links');
  if (toggle && links) toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  });

  /* ---------- REVEAL ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    $$('.rv').forEach(function (el) { io.observe(el); });
  } else { $$('.rv').forEach(function (el) { el.classList.add('vis'); }); }

  /* ---------- BOARDING PASS ---------- */
  var pass = $('.pass');
  if (pass && !reduce) {
    var routes = [['LHR', 'London'], ['YYZ', 'Toronto'], ['JFK', 'New York'], ['BER', 'Berlin'], ['SYD', 'Sydney'], ['LIS', 'Lisbon']];
    var ri = 0, sw = $$('.swap', pass);
    setInterval(function () {
      ri = (ri + 1) % routes.length;
      sw.forEach(function (el) { el.classList.add('fade'); });
      setTimeout(function () {
        $('#pass-code').textContent = routes[ri][0];
        $('#pass-city').textContent = routes[ri][1];
        sw.forEach(function (el) { el.classList.remove('fade'); });
      }, 350);
    }, 2600);
  }

  /* ---------- QUIZ ---------- */
  var DEST = {
    uk: { name: 'United Kingdom', photo: 460672, cost: 3, work: 2, speed: 3, family: 1, why: { cost: 'One-year master\u2019s degrees mean one year of fees and living costs.', work: 'The Graduate Route lets you stay and work after your degree.', speed: 'September and January intakes, with fast visa processing.', family: 'Strong universities, but dependant rules are strict for most students.' } },
    ca: { name: 'Canada', photo: 374870, cost: 3, work: 3, speed: 1, family: 2, why: { cost: 'College diplomas are a lower-cost route into Canada.', work: 'Eligible graduates can apply for a post-graduation work permit.', speed: 'Study permit caps mean you should apply early.', family: 'Spouses of some students may qualify for open work permits.' } },
    us: { name: 'United States', photo: 3586966, cost: 4, work: 2, speed: 1, family: 2, why: { cost: 'Scholarships and assistantships can cut costs, especially for PhDs.', work: 'OPT gives you a work period after graduation, longer for STEM.', speed: 'Plan around visa interview wait times in Lagos and Abuja.', family: 'Dependants can join on F-2 visas.' } },
    de: { name: 'Germany', photo: 2570063, cost: 1, work: 2, speed: 1, family: 2, why: { cost: 'Most public universities charge little or no tuition.', work: 'Graduates get time to find a job after their studies.', speed: 'Admissions and visa appointments take planning, so start 9 to 12 months ahead.', family: 'Family reunion is possible once you meet the requirements.' } },
    au: { name: 'Australia', photo: 1878293, cost: 4, work: 3, speed: 2, family: 2, why: { cost: 'Higher costs, but strong part-time work rules during studies.', work: 'The Temporary Graduate visa supports work after you finish.', speed: 'February and July intakes give you two chances a year.', family: 'Partners can often be included on your student visa.' } },
    eu: { name: 'Portugal & Europe', photo: 1534560, cost: 2, work: 1, speed: 2, family: 2, why: { cost: 'Affordable tuition and living costs compared with the UK or US.', work: 'Work options after study vary by country, and we\u2019ll explain each one.', speed: 'Several countries have flexible intakes and simpler admissions.', family: 'Family options vary by country.' } }
  };
  var quiz = $('#quiz');
  if (quiz) {
    var steps = $$('.q-step', quiz), result = $('#result'), cur = 0;
    var nextB = $('#q-next'), backB = $('#q-back'), bar = $('#q-progress'), label = $('#q-label');
    function val(name) { var c = $('input[name="' + name + '"]:checked', quiz); return c ? c.value : ''; }
    function path() { return (val('goal') === 'study' || !val('goal')) ? steps : steps.filter(function (s) { return s.dataset.all === 'yes'; }); }
    function show() {
      var p = path();
      steps.forEach(function (s) { s.classList.remove('on'); });
      p[cur].classList.add('on');
      result.classList.remove('on');
      $('.q-nav').style.display = 'flex';
      bar.style.width = ((cur) / p.length * 100) + '%';
      label.textContent = 'Question ' + (cur + 1) + ' of ' + p.length;
      backB.disabled = cur === 0;
      nextB.textContent = cur === p.length - 1 ? 'See my results' : 'Next';
      nextB.disabled = !val(p[cur].dataset.q);
      var first = $('input', p[cur]); if (first && document.activeElement !== document.body) first.focus({ preventScroll: true });
    }
    $$('input', quiz).forEach(function (i) { i.addEventListener('change', function () { nextB.disabled = false; var p = path(); label.textContent = 'Question ' + (cur + 1) + ' of ' + p.length; nextB.textContent = cur === p.length - 1 ? 'See my results' : 'Next'; }); });
    nextB.addEventListener('click', function () {
      var p = path();
      if (cur < p.length - 1) { cur++; show(); } else { finish(); }
    });
    backB.addEventListener('click', function () { if (cur > 0) { cur--; show(); } });
    $('#q-restart').addEventListener('click', function () { $$('input', quiz).forEach(function (i) { i.checked = false; }); cur = 0; show(); });

    function answers() {
      return $$('.q-step', quiz).filter(function (s) { return val(s.dataset.q); }).map(function (s) {
        var c = $('input[name="' + s.dataset.q + '"]:checked', quiz);
        return s.dataset.title + ': ' + $('label[for="' + c.id + '"] b', quiz).textContent;
      });
    }
    function finish() {
      steps.forEach(function (s) { s.classList.remove('on'); });
      $('.q-nav').style.display = 'none';
      bar.style.width = '100%';
      label.textContent = 'Your results';
      var goal = val('goal'), box = $('#matches');
      if (goal !== 'study') {
        var msg = {
          visit: ['Visitor visa support', 'We prepare UK, US, Canada and Schengen visitor applications, with a document review and interview preparation.'],
          work: ['Skilled work routes', 'Work visas depend on your job offer, skills and experience. In a consultation we\u2019ll check honestly which routes you qualify for.'],
          family: ['Family and dependant visas', 'We support spouse, dependant and family visit applications, starting with a document check.']
        }[goal];
        $('#result-title').textContent = msg[0];
        $('#result-sub').textContent = msg[1];
        box.innerHTML = '';
      } else {
        var b = Number(val('budget')), pr = val('priority'), lv = val('level'), tl = val('timeline');
        var scored = Object.keys(DEST).map(function (k) {
          var d = DEST[k], s = 50;
          if (d.cost > b) s -= (d.cost - b) * 22;
          if (pr === 'cost') s += (5 - d.cost) * 8;
          if (pr === 'work') s += d.work * 10;
          if (pr === 'speed') s += d.speed * 10;
          if (pr === 'family') s += d.family * 10;
          if (lv === 'masters' && k === 'uk') s += 12;
          if (lv === 'phd' && (k === 'us' || k === 'de')) s += 12;
          if (lv === 'undergrad' && (k === 'ca' || k === 'us')) s += 6;
          if (lv === 'diploma' && k === 'ca') s += 12;
          if (tl === 'soon') s += d.speed * 6;
          if (tl === 'flex' && k === 'de') s += 6;
          return { k: k, d: d, s: s };
        }).sort(function (a, c) { return c.s - a.s; }).slice(0, 3);
        var top = scored[0].s;
        $('#result-title').textContent = 'Your best routes';
        $('#result-sub').textContent = 'Based on your answers, these destinations fit you best. A counsellor will confirm the details with you.';
        box.innerHTML = scored.map(function (x, i) {
          var pct = Math.max(58, Math.min(96, Math.round(96 - (top - x.s) * 0.9 - i * 4)));
          return '<div class="match"><img src="' + img(x.d.photo, 200, 160) + '" alt=""><div><h3>' + x.d.name + '</h3><p>' + (x.d.why[pr] || x.d.why.cost) + '</p></div><div class="pct">' + pct + '%<small>match</small></div></div>';
        }).join('');
        result.dataset.top = scored.map(function (x) { return x.d.name; }).join(', ');
      }
      result.classList.add('on');
      result.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
    $('#q-send').addEventListener('click', function () {
      var lines = ['Hello Northstar Pathways, I took the "Find my route" quiz and would like a free consultation.', ''].concat(answers());
      if (val('goal') === 'study' && result.dataset.top) lines.push('', 'Suggested destinations: ' + result.dataset.top);
      wa(lines.join('\n'));
    });
    show();
  }

  /* ---------- DOCUMENT CHECKLIST ---------- */
  $$('.doc-card').forEach(function (card) {
    var boxes = $$('input', card), out = $('.doc-count', card);
    function upd() { var n = boxes.filter(function (b) { return b.checked; }).length; out.textContent = n + ' of ' + boxes.length + ' ready'; }
    boxes.forEach(function (b) { b.addEventListener('change', upd); });
    upd();
  });

  /* ---------- WHATSAPP FORMS ---------- */
  var dest = new URLSearchParams(location.search).get('dest');
  if (dest && $('#c-dest')) $$('#c-dest option').forEach(function (o) { if (o.textContent.toLowerCase().indexOf(dest.toLowerCase()) === 0) $('#c-dest').value = o.value; });
  $$('form[data-wa]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [f.dataset.wa, ''];
      $$('[data-label]', f).forEach(function (el) { var v = el.value.trim(); if (v) lines.push(el.dataset.label + ': ' + v); });
      wa(lines.join('\n'));
    });
  });

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
