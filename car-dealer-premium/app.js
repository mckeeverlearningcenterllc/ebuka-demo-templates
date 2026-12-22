/* Gearhouse Autos — shared data and scripts */
(function () {
  var WA = '2348156789012';
  var RATE = 0.26; // demo annual interest rate for finance estimates

  function img(id, w, h) { return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=' + w + '&h=' + h + '&fit=crop'; }
  function naira(n) { return '\u20A6' + Math.round(n).toLocaleString('en-NG'); }
  function short(n) { return n >= 1e6 ? '\u20A6' + (n / 1e6).toFixed(n % 1e6 ? 1 : 0) + 'm' : naira(n); }
  function km(n) { return n === 0 ? '0 km' : Math.round(n).toLocaleString('en-NG') + ' km'; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function monthly(price, depPct, months, rate) {
    var p = price * (1 - depPct / 100), r = (rate == null ? RATE : rate) / 12;
    return r ? p * r / (1 - Math.pow(1 + r, -months)) : p / months;
  }
  function wa(text) { window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); }

  /* ---------- INVENTORY DATA ---------- */
  var CARS = [
    { id: 'evoque-2019', make: 'Land Rover', model: 'Range Rover Evoque', year: 2019, body: 'SUV', cond: 'Foreign used', price: 58500000, km: 41200, trans: 'Automatic', fuel: 'Petrol', engine: '2.0L Turbo', color: 'Fuji White', photo: 116675, hot: true, plate: 'LKK 214 GH', feats: ['Panoramic glass roof', 'Leather interior', 'Reverse camera', 'Apple CarPlay', 'Keyless entry', 'LED headlamps'] },
    { id: 'wrangler-2018', make: 'Jeep', model: 'Wrangler Unlimited', year: 2018, body: 'SUV', cond: 'Foreign used', price: 52000000, km: 56800, trans: 'Automatic', fuel: 'Petrol', engine: '3.6L V6', color: 'Firecracker Red', photo: 1638459, hot: true, plate: 'EPE 088 JW', feats: ['4x4 with low range', 'Removable hard top', 'Off-road tyres', 'Tow hitch', 'Bluetooth audio', 'Cruise control'] },
    { id: 'tacoma-2020', make: 'Toyota', model: 'Tacoma TRD Off-Road', year: 2020, body: 'Pickup', cond: 'Foreign used', price: 48000000, km: 38900, trans: 'Automatic', fuel: 'Petrol', engine: '3.5L V6', color: 'Cement Grey', photo: 1149137, hot: true, plate: 'IKJ 503 TC', feats: ['4x4', 'Lifted suspension', 'LED light bar', 'Roof rack', 'Crawl control', 'Bed liner'] },
    { id: 'pajero-2019', make: 'Mitsubishi', model: 'Pajero Sport', year: 2019, body: 'SUV', cond: 'Nigerian used', price: 29500000, km: 72400, trans: 'Automatic', fuel: 'Diesel', engine: '2.4L Diesel', color: 'Jet Black', photo: 2676096, plate: 'AGL 771 PJ', feats: ['7 seats', '4WD', 'Diesel economy', 'Reverse camera', 'Fabric seats', 'Full service history'] },
    { id: 'santafe-2021', make: 'Hyundai', model: 'Santa Fe', year: 2021, body: 'SUV', cond: 'Foreign used', price: 38000000, km: 29500, trans: 'Automatic', fuel: 'Petrol', engine: '2.5L', color: 'Midnight Black', photo: 2920064, hot: true, plate: 'LND 412 SF', feats: ['7 seats', 'Heated seats', 'Lane keep assist', 'Wireless charging', '360 camera', 'Smart cruise'] },
    { id: 'a250-2019', make: 'Mercedes-Benz', model: 'A 250', year: 2019, body: 'Hatchback', cond: 'Foreign used', price: 26000000, km: 33100, trans: 'Automatic', fuel: 'Petrol', engine: '2.0L Turbo', color: 'Brilliant Blue', photo: 810357, plate: 'VGC 260 MB', feats: ['MBUX touchscreen', 'Ambient lighting', 'Sport seats', 'Parking sensors', 'Alloy wheels', 'Keyless start'] },
    { id: 'bmw330gt-2018', make: 'BMW', model: '330i Gran Turismo', year: 2018, body: 'Sedan', cond: 'Foreign used', price: 27000000, km: 48700, trans: 'Automatic', fuel: 'Petrol', engine: '2.0L Turbo', color: 'Estoril Blue', photo: 170811, plate: 'LSD 330 BW', feats: ['M Sport package', 'Navigation', 'Power tailgate', 'Leather seats', 'Head-up display', 'Xenon lights'] },
    { id: 'bmw430-2020', make: 'BMW', model: '430i Gran Coupe', year: 2020, body: 'Coupe', cond: 'Foreign used', price: 41000000, km: 27300, trans: 'Automatic', fuel: 'Petrol', engine: '2.0L Turbo', color: 'Carbon Black', photo: 892522, hot: true, plate: 'IKY 430 GC', feats: ['M Sport brakes', 'Harman Kardon audio', 'Sunroof', 'Adaptive LED', 'Digital cockpit', 'Ventilated seats'] },
    { id: 'a5-2018', make: 'Audi', model: 'A5 Sportback', year: 2018, body: 'Coupe', cond: 'Foreign used', price: 28000000, km: 51200, trans: 'Automatic', fuel: 'Petrol', engine: '2.0L TFSI', color: 'Navarra Blue', photo: 244206, plate: 'APP 005 AS', feats: ['Virtual cockpit', 'Quattro AWD', 'Bang & Olufsen audio', 'Matrix LED', 'Leather seats', 'Sunroof'] },
    { id: 'a4-2019', make: 'Audi', model: 'A4 Premium', year: 2019, body: 'Sedan', cond: 'Nigerian used', price: 22500000, km: 64800, trans: 'Automatic', fuel: 'Petrol', engine: '2.0L TFSI', color: 'Daytona Grey', photo: 1719648, plate: 'FKJ 144 AQ', feats: ['Leather seats', 'Navigation', 'Parking sensors', 'Dual-zone AC', 'Bluetooth', 'One owner in Lagos'] },
    { id: 'g70-2020', make: 'Genesis', model: 'G70 Sport', year: 2020, body: 'Sedan', cond: 'Foreign used', price: 34000000, km: 31800, trans: 'Automatic', fuel: 'Petrol', engine: '3.3L Twin-Turbo', color: 'Black Forest', photo: 3786091, plate: 'MUS 070 GN', feats: ['Brembo brakes', 'Lexicon audio', 'Ventilated seats', 'Head-up display', 'Limited-slip diff', 'Smart cruise'] },
    { id: 'focus-2017', make: 'Ford', model: 'Focus Titanium', year: 2017, body: 'Hatchback', cond: 'Nigerian used', price: 9800000, km: 88300, trans: 'Automatic', fuel: 'Petrol', engine: '2.0L', color: 'Magnetic Grey', photo: 1007410, plate: 'KJA 517 FF', feats: ['SYNC 3 screen', 'Cruise control', 'Alloy wheels', 'Fabric seats', 'Fuel efficient', 'New tyres'] },
    { id: 'mustang-2019', make: 'Ford', model: 'Mustang GT', year: 2019, body: 'Coupe', cond: 'Foreign used', price: 45000000, km: 22600, trans: 'Automatic', fuel: 'Petrol', engine: '5.0L V8', color: 'Oxford White', photo: 3354648, plate: 'LKK 500 MG', feats: ['10-speed auto', 'Active exhaust', 'Track apps', 'Digital dash', 'Recaro seats', 'Launch control'] },
    { id: 'challenger-2019', make: 'Dodge', model: 'Challenger R/T', year: 2019, body: 'Coupe', cond: 'Foreign used', price: 39000000, km: 34900, trans: 'Automatic', fuel: 'Petrol', engine: '5.7L HEMI V8', color: 'Pitch Black', photo: 3311574, plate: 'SMK 019 DC', feats: ['HEMI V8', 'Uconnect 8.4"', 'Performance hood', 'Leather seats', 'Remote start', 'Sport mode'] },
    { id: 'supra-2021', make: 'Toyota', model: 'GR Supra 3.0', year: 2021, body: 'Coupe', cond: 'Brand new', price: 78000000, km: 0, trans: 'Automatic', fuel: 'Petrol', engine: '3.0L Turbo I6', color: 'Absolute Zero White', photo: 3874337, hot: true, plate: 'NEW 021 GR', feats: ['Full manufacturer warranty', 'Adaptive suspension', 'JBL audio', 'Active differential', 'Head-up display', 'Launch control'] },
    { id: 'amggt-2018', make: 'Mercedes-Benz', model: 'AMG GT', year: 2018, body: 'Coupe', cond: 'Foreign used', price: 135000000, km: 14200, trans: 'Automatic', fuel: 'Petrol', engine: '4.0L V8 Biturbo', color: 'Iridium Silver', photo: 112460, plate: 'IKY 001 AM', feats: ['AMG Performance exhaust', 'Carbon ceramic brakes', 'Burmester audio', 'Nappa leather', 'AMG Ride Control', 'Track pack'] }
  ];
  var byId = {}; CARS.forEach(function (c) { c.name = c.make + ' ' + c.model; byId[c.id] = c; });

  var ICON = {
    road: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20L8 4M20 20L16 4M12 6v2M12 11v2M12 16v2"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 4v16M12 4v16M18 4v8M6 12h12"/></svg>',
    fuel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a2 2 0 012-2h7a2 2 0 012 2v16M3 21h13M15 10h2a2 2 0 012 2v4a1.5 1.5 0 003 0V8l-3-3M7 8h5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>'
  };

  function badge(c) {
    var cls = c.cond === 'Brand new' ? 'new' : c.cond === 'Nigerian used' ? 'ng' : '';
    return '<span class="badge ' + cls + '">' + (c.cond === 'Foreign used' ? 'Tokunbo' : c.cond) + '</span>' + (c.hot ? '<span class="badge hot">Hot</span>' : '');
  }
  function card(c) {
    return '<a class="car rv vis" href="car.html?id=' + c.id + '">' +
      '<div class="car-ph"><img src="' + img(c.photo, 700, 440) + '" alt="' + esc(c.year + ' ' + c.name) + '" loading="lazy">' + badge(c) + '</div>' +
      '<div class="car-bd"><div class="car-top"><div><h3>' + esc(c.name) + '</h3><p class="yr">' + c.year + ' &middot; ' + esc(c.color) + '</p></div><span class="plate"><small>LAGOS</small><b>' + c.plate + '</b></span></div>' +
      '<div class="specs"><span>' + ICON.road + km(c.km) + '</span><span>' + ICON.gear + c.trans + '</span><span>' + ICON.fuel + c.fuel + '</span></div>' +
      '<div class="car-foot"><div><div class="car-price">' + naira(c.price) + '</div><div class="car-mo">or ' + short(monthly(c.price, 30, 24)) + '/month</div></div><span class="car-go">View &rarr;</span></div></div></a>';
  }

  /* ---------- NAV ---------- */
  var toggle = $('.nav-toggle'), links = $('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });
  }

  /* ---------- REVEAL ---------- */
  function reveal() {
    if (!('IntersectionObserver' in window)) { $$('.rv').forEach(function (el) { el.classList.add('vis'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    $$('.rv:not(.vis)').forEach(function (el) { io.observe(el); });
  }

  /* ---------- HOME ---------- */
  var featured = $('#featured');
  if (featured) featured.innerHTML = CARS.filter(function (c) { return c.hot; }).slice(0, 6).map(card).join('');
  var makeSel = $$('select[data-makes]');
  makeSel.forEach(function (s) {
    var makes = CARS.map(function (c) { return c.make; }).filter(function (m, i, a) { return a.indexOf(m) === i; }).sort();
    makes.forEach(function (m) { var o = document.createElement('option'); o.textContent = m; s.appendChild(o); });
  });
  var hs = $('#home-search');
  if (hs) hs.addEventListener('submit', function (e) {
    e.preventDefault();
    var p = new URLSearchParams();
    ['make', 'body', 'cond', 'max'].forEach(function (k) { var v = hs.elements[k].value; if (v) p.set(k, v); });
    location.href = 'inventory.html' + (p.toString() ? '?' + p : '');
  });
  var mini = $('#mini-calc');
  if (mini) {
    var mc = byId['santafe-2021'];
    $('#mini-car').textContent = mc.year + ' ' + mc.name;
    $('#mini-price').textContent = naira(mc.price);
    $('#mini-dep').textContent = naira(mc.price * 0.3);
    $('#mini-mo').textContent = naira(monthly(mc.price, 30, 24));
  }

  /* ---------- INVENTORY ---------- */
  var grid = $('#inv-grid');
  if (grid) {
    var params = new URLSearchParams(location.search);
    function uniq(k) { return CARS.map(function (c) { return c[k]; }).filter(function (m, i, a) { return a.indexOf(m) === i; }).sort(); }
    function checks(box, name, vals) {
      box.innerHTML = vals.map(function (v, i) {
        var id = name + i;
        return '<input type="checkbox" id="' + id + '" name="' + name + '" value="' + esc(v) + '"><label for="' + id + '">' + esc(v === 'Foreign used' ? 'Tokunbo' : v) + '</label>';
      }).join('');
    }
    checks($('#f-make'), 'make', uniq('make'));
    checks($('#f-body'), 'body', uniq('body'));
    checks($('#f-cond'), 'cond', ['Brand new', 'Foreign used', 'Nigerian used']);
    var maxR = $('#f-max'), yearS = $('#f-year'), sortS = $('#f-sort');
    ['make', 'body', 'cond'].forEach(function (k) {
      var v = params.get(k);
      if (v) $$('input[name="' + k + '"]').forEach(function (i) { if (i.value === v) i.checked = true; });
    });
    if (params.get('max')) maxR.value = params.get('max');

    function apply() {
      var sel = {};
      ['make', 'body', 'cond'].forEach(function (k) { sel[k] = $$('input[name="' + k + '"]:checked').map(function (i) { return i.value; }); });
      var max = Number(maxR.value), minY = Number(yearS.value);
      $('#max-out').textContent = max >= 140000000 ? 'Any price' : 'Up to ' + short(max);
      var list = CARS.filter(function (c) {
        return (!sel.make.length || sel.make.indexOf(c.make) > -1) &&
          (!sel.body.length || sel.body.indexOf(c.body) > -1) &&
          (!sel.cond.length || sel.cond.indexOf(c.cond) > -1) &&
          (max >= 140000000 || c.price <= max) && c.year >= minY;
      });
      var s = sortS.value;
      list.sort(function (a, b) {
        return s === 'low' ? a.price - b.price : s === 'high' ? b.price - a.price : s === 'km' ? a.km - b.km : b.year - a.year || b.price - a.price;
      });
      $('#inv-count').textContent = list.length;
      grid.innerHTML = list.length ? list.map(card).join('') : '';
      $('#inv-empty').style.display = list.length ? 'none' : 'block';
    }
    $$('.filters input, .filters select, #f-sort').forEach(function (el) { el.addEventListener('input', apply); el.addEventListener('change', apply); });
    $('#f-reset').addEventListener('click', function () {
      $$('.filters input[type=checkbox]').forEach(function (i) { i.checked = false; });
      maxR.value = maxR.max; yearS.value = '0'; apply();
    });
    $$('[data-filter-toggle]').forEach(function (b) { b.addEventListener('click', function () { $('.filters').classList.toggle('open'); }); });
    apply();
  }

  /* ---------- CAR DETAIL ---------- */
  var det = $('#detail');
  if (det) {
    var c = byId[new URLSearchParams(location.search).get('id')] || CARS[0];
    document.title = c.year + ' ' + c.name + ' | Gearhouse Autos, Lagos';
    $('#d-crumb').textContent = c.year + ' ' + c.name;
    $('#d-img').src = img(c.photo, 1300, 812);
    $('#d-img').alt = c.year + ' ' + c.name + ' in ' + c.color;
    $('#d-name').textContent = c.year + ' ' + c.name;
    $('#d-plate').innerHTML = '<small>STOCK NO.</small><b>' + c.plate + '</b>';
    $('#d-sub').textContent = c.color + ' \u00B7 ' + (c.cond === 'Foreign used' ? 'Tokunbo (foreign used)' : c.cond) + ' \u00B7 Lekki showroom';
    $('#d-price').textContent = naira(c.price);
    $('#d-mo').innerHTML = 'From <b>' + naira(monthly(c.price, 30, 24)) + '/month</b> with 30% down over 24 months';
    var sp = [['Year', c.year], ['Mileage', km(c.km)], ['Transmission', c.trans], ['Fuel', c.fuel], ['Engine', c.engine], ['Body', c.body], ['Colour', c.color], ['Condition', c.cond === 'Foreign used' ? 'Tokunbo' : c.cond]];
    $('#d-specs').innerHTML = sp.map(function (s) { return '<div><small>' + s[0] + '</small><b>' + esc(s[1]) + '</b></div>'; }).join('');
    $('#d-feats').innerHTML = c.feats.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
    $('#d-desc').textContent = (c.cond === 'Brand new'
      ? 'Brand new and delivered with full manufacturer warranty. '
      : c.cond === 'Foreign used'
        ? 'Cleared and duty-paid, with genuine customs papers you can verify before payment. '
        : 'Locally used with service records available. ') +
      'Our technicians have completed a 150-point inspection on this ' + c.name + ', covering engine, gearbox, suspension, electrics and bodywork. The full report is shared with you before you commit.';
    $('#d-ask').addEventListener('click', function () {
      wa('Hello Gearhouse Autos, I am interested in the ' + c.year + ' ' + c.name + ' (' + c.color + ', stock ' + c.plate + ') listed at ' + naira(c.price) + '. Is it still available?');
    });
    $('#d-fin').href = 'financing.html?price=' + c.price;
    var tdDate = $('#td-date'), t = new Date(); t.setDate(t.getDate() + 1); tdDate.min = t.toISOString().slice(0, 10);
    $('#td-form').addEventListener('submit', function (e) {
      e.preventDefault();
      wa('Hello Gearhouse Autos, I would like to book a test drive.\n\nCar: ' + c.year + ' ' + c.name + ' (stock ' + c.plate + ')\nName: ' + $('#td-name').value.trim() + '\nPhone: ' + $('#td-phone').value.trim() + '\nPreferred date: ' + (tdDate.value || 'Flexible') + '\nTime: ' + $('#td-time').value);
    });
    var sim = CARS.filter(function (x) { return x.id !== c.id && x.body === c.body; });
    if (sim.length < 3) sim = sim.concat(CARS.filter(function (x) { return x.id !== c.id && sim.indexOf(x) < 0; }));
    $('#similar').innerHTML = sim.slice(0, 3).map(card).join('');
  }

  /* ---------- FINANCE CALCULATOR ---------- */
  var calc = $('#calc');
  if (calc) {
    var pr = $('#c-price'), dp = $('#c-dep'), tn = $('#c-ten');
    var qp = Number(new URLSearchParams(location.search).get('price'));
    if (qp) pr.value = Math.min(Number(pr.max), Math.max(Number(pr.min), qp));
    function run() {
      var price = Number(pr.value), dep = Number(dp.value), ten = Number(tn.value);
      var mo = monthly(price, dep, ten), loan = price * (1 - dep / 100), total = mo * ten;
      $('#o-price').textContent = naira(price);
      $('#o-dep').textContent = dep + '% \u00B7 ' + naira(price * dep / 100);
      $('#o-ten').textContent = ten + ' months';
      $('#r-mo').textContent = naira(mo);
      $('#r-loan').textContent = naira(loan);
      $('#r-int').textContent = naira(total - loan);
      $('#r-total').textContent = naira(total + price * dep / 100);
      return { price: price, dep: dep, ten: ten, mo: mo };
    }
    [pr, dp, tn].forEach(function (el) { el.addEventListener('input', run); });
    run();
    $('#c-apply').addEventListener('click', function () {
      var r = run();
      wa('Hello Gearhouse Autos, I would like to apply for car financing.\n\nCar budget: ' + naira(r.price) + '\nDeposit: ' + r.dep + '% (' + naira(r.price * r.dep / 100) + ')\nTenure: ' + r.ten + ' months\nEstimated monthly payment: ' + naira(r.mo) + '\n\nPlease tell me the next steps.');
    });
  }

  /* ---------- GENERIC WHATSAPP FORMS ---------- */
  $$('form[data-wa]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [f.dataset.wa, ''];
      $$('[data-label]', f).forEach(function (el) {
        var v = el.type === 'checkbox' ? (el.checked ? 'Yes' : '') : el.value.trim();
        if (v) lines.push(el.dataset.label + ': ' + v);
      });
      wa(lines.join('\n'));
    });
  });

  reveal();
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
