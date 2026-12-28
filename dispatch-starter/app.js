(function () {
  "use strict";
  var WA = "2348189012345";
  function waUrl(msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg); }
  function naira(n) { return "\u20A6" + Math.round(n).toLocaleString("en-NG"); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* Zones and areas */
  var ZONES = {
    A: { name: "Mainland Central", areas: ["Yaba", "Surulere", "Ebute Metta", "Mushin", "Shomolu", "Gbagada"] },
    B: { name: "Ikeja Axis", areas: ["Ikeja", "Maryland", "Ogba", "Ojodu", "Magodo", "Oshodi"] },
    C: { name: "Island", areas: ["Victoria Island", "Ikoyi", "Lagos Island", "Obalende"] },
    D: { name: "Lekki & Ajah", areas: ["Lekki Phase 1", "Ikate", "Chevron", "Sangotedo", "Ajah"] },
    E: { name: "Outer Lagos", areas: ["Ikorodu", "Festac", "Ojo", "Alimosho", "Badagry", "Epe"] }
  };
  // Standard same-day bike price between zones
  var BASE = {
    AA: 2500, AB: 3500, AC: 4000, AD: 5500, AE: 6500,
    BB: 2500, BC: 5000, BD: 6500, BE: 6000,
    CC: 2500, CD: 4000, CE: 7500,
    DD: 3000, DE: 8000,
    EE: 4500
  };
  var SIZES = {
    small: { name: "Small parcel", add: 0 },
    medium: { name: "Medium parcel", add: 1000 },
    large: { name: "Large parcel", add: 2500 }
  };
  var SPEEDS = {
    standard: { name: "Same-day standard", mult: 1 },
    express: { name: "Express (within 2 hours)", mult: 1.6 },
    nextday: { name: "Scheduled next day", mult: 0.9 }
  };
  function zoneOf(area) {
    for (var z in ZONES) if (ZONES[z].areas.indexOf(area) > -1) return z;
    return null;
  }
  function basePrice(a, b) {
    var za = zoneOf(a), zb = zoneOf(b);
    if (!za || !zb) return null;
    var key = [za, zb].sort().join("");
    return BASE[key];
  }
  function fillAreas(sel, chosen) {
    if (!sel) return;
    sel.innerHTML = '<option value="">Choose area</option>';
    Object.keys(ZONES).forEach(function (z) {
      var g = document.createElement("optgroup");
      g.label = ZONES[z].name;
      ZONES[z].areas.forEach(function (a) {
        var o = document.createElement("option");
        o.value = a; o.textContent = a;
        if (a === chosen) o.selected = true;
        g.appendChild(o);
      });
      sel.appendChild(g);
    });
  }

  /* Nav + WhatsApp links */
  var btn = $("#menuBtn"), nav = $("#mainNav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  $$(".wa-link").forEach(function (a) {
    a.href = waUrl(a.getAttribute("data-msg") || "Hello Sendwell Dispatch, I'd like to book a delivery.");
    a.target = "_blank"; a.rel = "noopener";
  });
  var yr = $("#yr"); if (yr) yr.textContent = new Date().getFullYear();

  /* Quick quote (home) */
  var qf = $("#quickForm");
  if (qf) {
    fillAreas($("#qFrom"), "Yaba");
    fillAreas($("#qTo"), "Lekki Phase 1");
    var qOut = $("#qOut");
    function qUpdate() {
      var p = basePrice($("#qFrom").value, $("#qTo").value);
      qOut.textContent = p ? "From " + naira(p) : "Pick both areas";
    }
    qf.addEventListener("change", qUpdate);
    qUpdate();
    qf.addEventListener("submit", function (e) {
      e.preventDefault();
      location.href = "book.html?from=" + encodeURIComponent($("#qFrom").value) + "&to=" + encodeURIComponent($("#qTo").value);
    });
  }

  /* Price table (services) */
  var pt = $("#priceTable");
  if (pt) {
    var zs = Object.keys(ZONES);
    var h = "<thead><tr><th>From / To</th>" + zs.map(function (z) { return "<th>" + ZONES[z].name + "</th>"; }).join("") + "</tr></thead><tbody>";
    zs.forEach(function (a) {
      h += "<tr><th>" + ZONES[a].name + "</th>";
      zs.forEach(function (b) { h += "<td>" + naira(BASE[[a, b].sort().join("")]) + "</td>"; });
      h += "</tr>";
    });
    pt.innerHTML = h + "</tbody>";
    var zl = $("#zoneList");
    if (zl) zl.innerHTML = zs.map(function (z) { return '<div class="zone"><b>' + ZONES[z].name + "</b><span>" + ZONES[z].areas.join(", ") + "</span></div>"; }).join("");
  }

  /* Booking calculator */
  var bf = $("#bookForm");
  if (bf) {
    var qs = new URLSearchParams(location.search);
    fillAreas($("#bFrom"), qs.get("from") || "");
    fillAreas($("#bTo"), qs.get("to") || "");
    var dateEl = $("#bDate");
    var today = new Date(); dateEl.min = today.toISOString().slice(0, 10); dateEl.value = dateEl.min;
    var codBox = $("#codBox"), codVal = $("#codValue");

    function calc() {
      var from = $("#bFrom").value, to = $("#bTo").value;
      var size = $("input[name=size]:checked", bf).value;
      var speed = $("input[name=speed]:checked", bf).value;
      var cod = $("#cod").checked;
      codBox.style.display = cod ? "block" : "none";
      $("#sFrom").textContent = from || "Pickup area";
      $("#sTo").textContent = to || "Drop-off area";
      $("#sFromZ").textContent = from ? ZONES[zoneOf(from)].name : "Not chosen yet";
      $("#sToZ").textContent = to ? ZONES[zoneOf(to)].name : "Not chosen yet";
      var lines = [], total = 0;
      var base = basePrice(from, to);
      if (base) {
        var trip = Math.round((base * SPEEDS[speed].mult) / 100) * 100;
        lines.push([SPEEDS[speed].name, trip]);
        if (SIZES[size].add) lines.push([SIZES[size].name + " surcharge", SIZES[size].add]);
        if (cod) {
          var v = Math.max(0, +codVal.value || 0);
          lines.push(["Cash collection fee", 500 + Math.round(v * 0.01)]);
        }
      }
      var ul = $("#sumLines"); ul.innerHTML = "";
      lines.forEach(function (l) {
        total += l[1];
        var li = document.createElement("li"), s = document.createElement("span"), b = document.createElement("b");
        s.textContent = l[0]; b.textContent = naira(l[1]);
        li.appendChild(s); li.appendChild(b); ul.appendChild(li);
      });
      if (!base) { var li = document.createElement("li"); li.textContent = "Choose pickup and drop-off areas to see your price."; ul.appendChild(li); }
      $("#sumTotal").textContent = base ? naira(total) : "\u20A6 --";
      return { from: from, to: to, size: size, speed: speed, cod: cod, lines: lines, total: total, ok: !!base };
    }
    bf.addEventListener("input", calc);
    bf.addEventListener("change", calc);
    calc();

    bf.addEventListener("submit", function (e) {
      e.preventDefault();
      var r = calc(), err = $("#bErr");
      var need = [["#bFrom", "pickup area"], ["#bTo", "drop-off area"], ["#sName", "sender name"], ["#sPhone", "sender phone"], ["#rName", "receiver name"], ["#rPhone", "receiver phone"]];
      var miss = need.filter(function (n) { return !$(n[0]).value.trim(); }).map(function (n) { return n[1]; });
      if (miss.length) { err.textContent = "Please add: " + miss.join(", ") + "."; err.style.display = "block"; return; }
      err.style.display = "none";
      var d = new Date(dateEl.value + "T12:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
      var msg = "Hello Sendwell Dispatch, I'd like to book a delivery.\n\n" +
        "PICKUP: " + r.from + "\n" + $("#sAddr").value + "\nSender: " + $("#sName").value + ", " + $("#sPhone").value + "\n\n" +
        "DROP-OFF: " + r.to + "\n" + $("#rAddr").value + "\nReceiver: " + $("#rName").value + ", " + $("#rPhone").value + "\n\n" +
        "Parcel: " + SIZES[r.size].name + ($("#bItem").value ? " (" + $("#bItem").value + ")" : "") + "\n" +
        "Service: " + SPEEDS[r.speed].name + "\nDate: " + d + ", " + $("#bTime").value + "\n" +
        (r.cod ? "Collect cash from receiver: " + naira(+codVal.value || 0) + "\n" : "") +
        "\nPrice shown on website: " + naira(r.total) + "\nPlease confirm my booking.";
      window.open(waUrl(msg), "_blank", "noopener");
    });
  }

  /* Tracking (demo) */
  var tf = $("#trackForm");
  if (tf) {
    var DEMO = {
      "SW-10234": { status: "Delivered", cls: "done", from: "Yaba", to: "Lekki Phase 1", rider: "Tunde A.", eta: "Delivered 2:41pm",
        steps: [["Booking confirmed", "9:05am", 1], ["Rider assigned: Tunde A.", "9:12am", 1], ["Picked up in Yaba", "9:48am", 1], ["On the way", "10:02am", 1], ["Delivered and signed for", "2:41pm", 1]] },
      "SW-20481": { status: "Out for delivery", cls: "moving", from: "Ikeja", to: "Victoria Island", rider: "Musa K.", eta: "Arriving by 4:30pm",
        steps: [["Booking confirmed", "11:20am", 1], ["Rider assigned: Musa K.", "11:26am", 1], ["Picked up in Ikeja", "12:10pm", 1], ["On the way, crossing Third Mainland Bridge", "Now", 2], ["Delivered", "Expected by 4:30pm", 0]] },
      "SW-30977": { status: "Booked", cls: "new", from: "Surulere", to: "Ikorodu", rider: "Assigning", eta: "Pickup tomorrow, 9am to 11am",
        steps: [["Booking confirmed", "Today, 5:12pm", 2], ["Rider assigned", "Tomorrow morning", 0], ["Picked up", "Tomorrow, 9am to 11am", 0], ["Delivered", "Tomorrow", 0]] }
    };
    var out = $("#trackResult");
    function show(code) {
      code = code.trim().toUpperCase();
      $("#trackCode").value = code;
      var t = DEMO[code];
      if (!t) {
        out.innerHTML = '<div class="res-card"><h2 style="font-size:1.3rem">We could not find ' + code.replace(/[<>&"]/g, "") + '</h2><p style="color:var(--muted);margin:8px 0 18px">Check the code on your booking message. You can also ask us on WhatsApp and we will tell you where your parcel is.</p><a class="btn btn-navy" target="_blank" rel="noopener" href="' + waUrl("Hello Sendwell Dispatch, please where is my parcel? My tracking code is " + code + ".") + '">Ask on WhatsApp</a></div>';
        return;
      }
      var tl = t.steps.map(function (s) { return '<li class="' + (s[2] === 1 ? "done" : s[2] === 2 ? "now" : "todo") + '"><span class="pt"></span><b>' + s[0] + "</b><span>" + s[1] + "</span></li>"; }).join("");
      out.innerHTML = '<div class="res-card"><div class="res-top"><div><small style="color:var(--muted);font-weight:800">Tracking code</small><h2>' + code + '</h2></div><span class="status ' + t.cls + '">' + t.status + "</span></div>" +
        '<div class="meta"><div><small>From</small><b>' + t.from + '</b></div><div><small>To</small><b>' + t.to + '</b></div><div><small>Rider</small><b>' + t.rider + "</b></div></div>" +
        '<p style="font-weight:800;margin-bottom:18px">' + t.eta + '</p><ol class="timeline">' + tl + "</ol>" +
        '<a class="btn btn-outline" style="margin-top:6px" target="_blank" rel="noopener" href="' + waUrl("Hello Sendwell Dispatch, I have a question about parcel " + code + ".") + '">Ask about this parcel</a></div>';
    }
    tf.addEventListener("submit", function (e) { e.preventDefault(); if ($("#trackCode").value.trim()) show($("#trackCode").value); });
    $$(".demo-codes button").forEach(function (b) { b.addEventListener("click", function () { show(b.textContent); }); });
    var c = new URLSearchParams(location.search).get("code");
    if (c) show(c);
  }

  /* Generic WhatsApp forms */
  $$("form[data-wa]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var lines = [f.getAttribute("data-wa"), ""];
      $$("[data-label]", f).forEach(function (el) {
        if (el.value && el.value.trim()) lines.push(el.getAttribute("data-label") + ": " + el.value.trim());
      });
      window.open(waUrl(lines.join("\n")), "_blank", "noopener");
    });
  });
})();
