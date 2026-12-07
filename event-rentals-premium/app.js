/* The Ivory Room — shared scripts */
(function () {
  var WA = '2348145678901';
  var KEY = 'ivory_quote_v1';

  function store(get, val) {
    try {
      if (get) return JSON.parse(localStorage.getItem(KEY) || '{}');
      localStorage.setItem(KEY, JSON.stringify(val));
    } catch (e) { return get ? {} : undefined; }
  }
  function naira(n) { return '₦' + Math.round(n).toLocaleString('en-NG'); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* ---------- NAV ---------- */
  var toggle = $('.nav-toggle'), links = $('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });
    $$('a', links).forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('open'); toggle.classList.remove('open'); }); });
  }
  function navCount() {
    var q = store(true), n = 0;
    Object.keys(q).forEach(function (k) { n += q[k]; });
    $$('.nav-cta .count').forEach(function (el) { el.textContent = n; el.style.display = n ? '' : 'none'; });
  }
  navCount();

  /* ---------- REVEAL ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$('.rv').forEach(function (el) { io.observe(el); });
  } else { $$('.rv').forEach(function (el) { el.classList.add('vis'); }); }

  /* ---------- HERO WORD SWAP ---------- */
  var swap = $('.swap');
  if (swap) {
    var words = ['owambe', 'wedding', '50th', 'launch', 'naming', 'reunion'];
    var cols = ['#ffb31a', '#ff2e88', '#00b37a', '#b79cff', '#ff6b3d', '#ffb31a'];
    var i = 0;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(function () {
        i = (i + 1) % words.length;
        swap.textContent = words[i];
        swap.style.background = cols[i];
      }, 2200);
    }
  }

  /* ---------- REEL ---------- */
  var track = $('.reel-track');
  $$('[data-reel]').forEach(function (b) {
    b.addEventListener('click', function () {
      track.scrollBy({ left: (b.dataset.reel === 'next' ? 1 : -1) * 360, behavior: 'smooth' });
    });
  });

  /* ---------- EVENTS FILTER ---------- */
  var chips = $$('.filters .chip[data-f]');
  if (chips.length) {
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        chips.forEach(function (x) { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', x === c); });
        var f = c.dataset.f;
        $$('.ev').forEach(function (ev) { ev.classList.toggle('hide', f !== 'all' && ev.dataset.cat !== f); });
      });
    });
  }

  /* ---------- RENTALS ---------- */
  var ICONS = {
    chair: '<path d="M30 14h40M32 14c0 0-2 24 0 36M68 14c0 0 2 24 0 36M30 50h40v8H30zM33 58l-3 30M67 58l3 30M36 24h28M36 34h28"/>',
    throne: '<path d="M28 40V16c8-6 14 4 22-6 8 10 14 0 22 6v24M24 40h52v14H24zM30 54v32M70 54v32M24 46c-6 0-6-8 0-8M76 46c6 0 6-8 0-8"/><circle cx="50" cy="26" r="4"/>',
    round: '<ellipse cx="50" cy="38" rx="36" ry="12"/><path d="M14 38v6c0 6 16 12 36 12s36-6 36-12v-6M50 56v28M36 86h28"/>',
    rect: '<path d="M10 36l14-10h52l14 10H10zM10 36v6h80v-6M18 42v42M82 42v42M30 42v34M70 42v34"/>',
    cloth: '<path d="M14 30h72l-6 52H20zM14 30c10 8 20 8 36 0 16 8 26 8 36 0M30 30v52M70 30v52"/>',
    canopy: '<path d="M8 40L50 14l42 26M8 40c7 6 14 6 21 0 7 6 14 6 21 0 7 6 14 6 21 0 7 6 14 6 21 0M14 44v42M86 44v42M50 40v46"/>',
    tent: '<path d="M6 84L28 30h44l22 54M28 30L50 12l22 18M40 84V56h20v28M28 30l-4 54M72 30l4 54"/>',
    gen: '<rect x="14" y="30" width="72" height="44" rx="6"/><path d="M14 74v10M86 74v10M26 42h28v20H26zM66 44v4M62 46h8M64 60h6M30 30v-8h40v8"/>',
    speaker: '<rect x="28" y="10" width="44" height="76" rx="6"/><circle cx="50" cy="60" r="14"/><circle cx="50" cy="60" r="4"/><circle cx="50" cy="28" r="7"/>',
    fan: '<circle cx="50" cy="36" r="26"/><circle cx="50" cy="36" r="4"/><path d="M50 32c-4-10 4-18 10-12M54 38c10-2 14 8 6 12M46 38c-6 8-16 2-12-6M50 62v18M34 88h32l-4-8H38z"/>',
    balloon: '<path d="M18 80c0-30 14-58 32-58s32 28 32 58"/><circle cx="18" cy="74" r="7"/><circle cx="22" cy="54" r="7"/><circle cx="32" cy="36" r="7"/><circle cx="50" cy="28" r="7"/><circle cx="68" cy="36" r="7"/><circle cx="78" cy="54" r="7"/><circle cx="82" cy="74" r="7"/>',
    flower: '<circle cx="50" cy="28" r="9"/><circle cx="36" cy="34" r="8"/><circle cx="64" cy="34" r="8"/><circle cx="42" cy="18" r="7"/><circle cx="58" cy="18" r="7"/><path d="M50 40v40M50 56l-10-8M50 62l10-8M38 80h24l-3 8H41z"/>',
    backdrop: '<path d="M10 14h80v58H10zM10 72l-4 16M90 72l4 16M10 14c14 14 24 14 40 0 16 14 26 14 40 0"/><path d="M34 52h32M40 44h20"/>',
    lights: '<path d="M8 20c14 12 28 12 42 0 14 12 28 12 42 0M8 50c14 12 28 12 42 0 14 12 28 12 42 0"/><circle cx="18" cy="28" r="4"/><circle cx="34" cy="30" r="4"/><circle cx="58" cy="28" r="4"/><circle cx="76" cy="30" r="4"/><circle cx="18" cy="58" r="4"/><circle cx="34" cy="60" r="4"/><circle cx="58" cy="58" r="4"/><circle cx="76" cy="60" r="4"/>',
    carpet: '<path d="M36 14h28l14 72H22z"/><path d="M40 14v-4M60 14v-4M30 50h40"/><circle cx="14" cy="40" r="4"/><path d="M14 44v40M86 44v40"/><circle cx="86" cy="40" r="4"/>',
    floor: '<path d="M10 40l40-20 40 20-40 20zM10 40v10l40 20 40-20V40M30 30l40 20M50 20v0M30 50l40-20M50 60V40"/>',
    chafing: '<path d="M16 44h68M20 44c0-14 14-22 30-22s30 8 30 22M46 22v-6h8v6M18 50h64v12H18zM24 62l-4 22M76 62l4 22M38 72h24"/>',
    cake: '<path d="M26 40h48v18H26zM22 58h56v18H22zM44 40V28h12v12M50 28v-8M18 84h64M30 76v8M70 76v8"/>',
    cooler: '<rect x="14" y="34" width="72" height="48" rx="6"/><path d="M14 46h72M34 34v-8h32v8M26 58h12"/>',
    stage: '<path d="M8 58h84v24H8zM8 58l10-12h64l10 12M24 82v6M76 82v6M30 46V20M70 46V20M26 20h8M66 20h8"/>'
  };
  var BG = ['#f6f1e7', '#efe7d8', '#f3ede3', '#ebe3d3', '#f7f3ec'];
  var ITEMS = [
    ['chiavari-gold', 'Chiavari chair (gold)', 'Seating', 2500, 'per chair', 'chair', 'Includes cushion in your colour of choice.'],
    ['chiavari-silver', 'Chiavari chair (silver)', 'Seating', 2500, 'per chair', 'chair', 'Clean, classic, wedding-ready.'],
    ['cover-chair', 'Chair with cover + sash', 'Seating', 900, 'per chair', 'chair', 'Plastic chair dressed in spandex cover and satin sash.'],
    ['throne', 'Celebrant throne chair', 'Seating', 30000, 'per chair', 'throne', 'Gold carved throne for the celebrant or couple.'],
    ['round-table', '60" round table', 'Tables', 4500, 'per table', 'round', 'Seats 8 to 10 guests.'],
    ['banquet-table', 'Banquet table (6ft)', 'Tables', 5000, 'per table', 'rect', 'For buffet, high table or VIP rows.'],
    ['linen', 'Table cloth + runner', 'Tables', 2500, 'per set', 'cloth', 'Over 30 colours in stock. Pressed and delivered.'],
    ['canopy', 'Canopy (100 guests)', 'Shelter', 40000, 'per canopy', 'canopy', 'Includes side drapes and setup crew.'],
    ['marquee', 'Marquee tent (300 guests)', 'Shelter', 380000, 'per tent', 'tent', 'Air-conditioning ready. Flooring quoted separately.'],
    ['generator', '20kVA generator + diesel', 'Power & Sound', 90000, 'per day', 'gen', 'Soundproof. Operator and 10 hours of diesel included.'],
    ['pa', 'PA sound system + 2 mics', 'Power & Sound', 75000, 'per day', 'speaker', 'For MC, speeches and light music. DJ not included.'],
    ['mist-fan', 'Standing mist fan', 'Power & Sound', 18000, 'per fan', 'fan', 'Keeps outdoor guests cool in the afternoon heat.'],
    ['balloon-arch', 'Balloon arch', 'Decor', 55000, 'per arch', 'balloon', 'Organic garland in up to 3 colours.'],
    ['centerpiece', 'Floral centerpiece', 'Decor', 18000, 'per table', 'flower', 'Fresh or premium artificial. Tall or low.'],
    ['backdrop', 'Stage backdrop (10ft)', 'Decor', 90000, 'per backdrop', 'backdrop', 'Draped or printed with your names and date.'],
    ['fairy', 'Fairy light ceiling', 'Decor', 45000, 'per canopy', 'lights', 'Warm white canopy lights for evening events.'],
    ['carpet', 'Red carpet + stanchions', 'Decor', 30000, 'per 20m', 'carpet', 'Gold posts and velvet rope for the grand entrance.'],
    ['led-floor', 'LED dance floor (16x16ft)', 'Decor', 320000, 'per floor', 'floor', 'Programmable colours. The dance floor everyone films.'],
    ['stage', 'Stage platform (16x8ft)', 'Decor', 120000, 'per stage', 'stage', 'Carpeted, with steps and skirting.'],
    ['chafing', 'Chafing dish', 'Catering', 5000, 'per dish', 'chafing', 'Stainless steel with fuel. For buffet service.'],
    ['cake-stand', 'Cake stand (gold)', 'Catering', 7000, 'per stand', 'cake', 'Mirror-top and tiered options.'],
    ['cooler', 'Drinks cooler (150L)', 'Catering', 8000, 'per cooler', 'cooler', 'Ice not included. We can supply it.']
  ];
  var byId = {};
  ITEMS.forEach(function (it, i) { byId[it[0]] = { id: it[0], name: it[1], cat: it[2], price: it[3], unit: it[4], icon: it[5], desc: it[6], bg: BG[i % BG.length] }; });

  var grid = $('#items');
  if (grid) {
    var q = store(true);
    Object.keys(q).forEach(function (k) { if (!byId[k] || !(q[k] > 0)) delete q[k]; });
    var curCat = 'All', term = '';

    function svg(name) { return '<svg viewBox="0 0 100 100" fill="none" stroke="#a8844a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>'; }
    function render() {
      grid.innerHTML = '';
      var shown = 0;
      Object.keys(byId).forEach(function (id) {
        var it = byId[id];
        if (curCat !== 'All' && it.cat !== curCat) return;
        if (term && (it.name + ' ' + it.desc + ' ' + it.cat).toLowerCase().indexOf(term) < 0) return;
        shown++;
        var n = q[id] || 0;
        var card = document.createElement('article');
        card.className = 'item' + (n ? ' in' : '');
        card.innerHTML =
          '<div class="item-art" style="background:' + it.bg + '"><span class="cat">' + it.cat + '</span>' + svg(it.icon) + '</div>' +
          '<div class="item-bd"><h4>' + it.name + '</h4><p class="desc">' + it.desc + '</p>' +
          '<div class="price">' + naira(it.price) + ' <small>' + it.unit + '</small></div>' +
          (n
            ? '<div class="stepper"><button type="button" data-d="-1" aria-label="Fewer ' + it.name + '">&minus;</button><input type="number" min="0" value="' + n + '" aria-label="Quantity of ' + it.name + '"><button type="button" data-d="1" aria-label="More ' + it.name + '">+</button></div>'
            : '<button type="button" class="add-btn">Add to quote</button>') +
          '</div>';
        var add = $('.add-btn', card);
        if (add) add.addEventListener('click', function () { set(id, 1); toast(it.name + ' added to your quote'); });
        $$('.stepper button', card).forEach(function (b) { b.addEventListener('click', function () { set(id, (q[id] || 0) + Number(b.dataset.d)); }); });
        var inp = $('.stepper input', card);
        if (inp) inp.addEventListener('change', function () { set(id, parseInt(inp.value, 10) || 0); });
        grid.appendChild(card);
      });
      $('#no-results').style.display = shown ? 'none' : 'block';
    }
    function set(id, n) {
      n = Math.max(0, Math.min(9999, n));
      if (n) q[id] = n; else delete q[id];
      store(false, q); render(); renderQuote(); navCount();
    }
    function days() { return Math.max(1, parseInt($('#q-days').value, 10) || 1); }
    function renderQuote() {
      var list = $('#quote-list'), ids = Object.keys(q), sum = 0, count = 0;
      list.innerHTML = '';
      if (!ids.length) list.innerHTML = '<p class="q-empty">Your list is empty.<br>Add chairs, canopies, lights and more.</p>';
      ids.forEach(function (id) {
        var it = byId[id], line = it.price * q[id];
        sum += line; count += q[id];
        var row = document.createElement('div');
        row.className = 'q-row';
        row.innerHTML = '<div><b>' + it.name + '</b><small>' + q[id] + ' &times; ' + naira(it.price) + '</small></div><span>' + naira(line) + '</span><button class="x" type="button" aria-label="Remove ' + it.name + '">&times;</button>';
        $('.x', row).addEventListener('click', function () { set(id, 0); });
        list.appendChild(row);
      });
      var total = sum * days();
      $('#q-total').textContent = naira(total);
      $('#q-count').textContent = count + (count === 1 ? ' item' : ' items');
      $$('.fab-count').forEach(function (el) { el.textContent = count; });
      $('#q-send').disabled = !ids.length;
      $('#q-send').style.opacity = ids.length ? 1 : 0.5;
      return total;
    }
    $$('.filters .chip[data-cat]').forEach(function (c, _, all) {
      c.addEventListener('click', function () {
        all.forEach(function (x) { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', x === c); });
        curCat = c.dataset.cat; render();
      });
    });
    $('#search').addEventListener('input', function (e) { term = e.target.value.trim().toLowerCase(); render(); });
    $('#q-days').addEventListener('input', renderQuote);
    $('#q-clear').addEventListener('click', function () { q = {}; store(false, q); render(); renderQuote(); navCount(); });
    $('#q-send').addEventListener('click', function () {
      var ids = Object.keys(q);
      if (!ids.length) return;
      var total = renderQuote();
      var lines = ['Hello The Ivory Room, I would like a rental quote.', ''];
      ids.forEach(function (id) { lines.push('- ' + q[id] + ' x ' + byId[id].name + ' (' + naira(byId[id].price) + ' ' + byId[id].unit + ')'); });
      lines.push('');
      lines.push('Event date: ' + ($('#q-date').value || 'Not set yet'));
      lines.push('Number of days: ' + days());
      lines.push('Venue area: ' + $('#q-area').value);
      if ($('#q-name').value.trim()) lines.push('Name: ' + $('#q-name').value.trim());
      lines.push('Estimate on website: ' + naira(total) + ' (before delivery and setup)');
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
    var quote = $('#quote');
    $$('[data-quote-toggle]').forEach(function (b) { b.addEventListener('click', function () { quote.classList.toggle('open'); }); });
    var tEl = $('#toast'), tTimer;
    function toast(msg) {
      tEl.textContent = msg; tEl.classList.add('show');
      clearTimeout(tTimer); tTimer = setTimeout(function () { tEl.classList.remove('show'); }, 2000);
    }
    var today = new Date(); today.setDate(today.getDate() + 1);
    $('#q-date').min = today.toISOString().slice(0, 10);
    render(); renderQuote();
  }

  /* ---------- CONTACT FORM ---------- */
  var form = $('#enquiry');
  if (form) {
    var params = new URLSearchParams(location.search);
    var pk = params.get('package');
    if (pk) { var sel = $('#f-package'); $$('option', sel).forEach(function (o) { if (o.value.toLowerCase().indexOf(pk.toLowerCase()) === 0) sel.value = o.value; }); }
    var d = new Date(); d.setDate(d.getDate() + 1);
    $('#f-date').min = d.toISOString().slice(0, 10);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var services = $$('input[name="svc"]:checked', form).map(function (x) { return x.value; });
      var lines = [
        'Hello The Ivory Room, I would like to book a consultation.', '',
        'Name: ' + $('#f-name').value.trim(),
        'Phone: ' + $('#f-phone').value.trim(),
        'Event type: ' + $('#f-type').value,
        'Event date: ' + ($('#f-date').value || 'Not fixed yet'),
        'Guests: ' + ($('#f-guests').value || 'Not sure'),
        'Venue / area: ' + ($('#f-venue').value.trim() || 'Not decided'),
        'Package: ' + $('#f-package').value,
        'Budget: ' + $('#f-budget').value,
        'I need: ' + (services.length ? services.join(', ') : 'Not sure yet')
      ];
      var note = $('#f-note').value.trim();
      if (note) lines.push('', 'Notes: ' + note);
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  }

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();

/* Testimonial slider (premium) */
(function () {
  var slides = document.querySelectorAll('.testi-slide'), dots = document.querySelectorAll('.testi-dots button');
  if (!slides.length) return;
  var i = 0, timer;
  function show(n) {
    i = n;
    slides.forEach(function (s, k) { s.classList.toggle('on', k === n); });
    dots.forEach(function (d, k) { d.classList.toggle('on', k === n); d.setAttribute('aria-pressed', k === n); });
  }
  function auto() { clearInterval(timer); timer = setInterval(function () { show((i + 1) % slides.length); }, 7000); }
  dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); auto(); }); });
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) auto();
})();
