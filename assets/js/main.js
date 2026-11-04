/* Glory Group Home Inc. — site behavior
   Reads all availability and contact details from assets/js/site-config.js */
(function () {
  "use strict";

  var C = window.GLORY_SITE;
  if (!C) return;
  var doc = document.documentElement;
  doc.classList.add("js");

  /* ---------------- Shared text helpers ---------------- */
  var WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  var n = Math.max(0, parseInt(C.vacancies, 10) || 0);
  var open = n > 0;
  var word = WORDS[n] || String(n);
  var plural = n === 1 ? "" : "s";
  var a = C.address;
  var cityLine = a.city + ", " + a.state + " " + a.zip;
  var fullAddress = a.street + ", " + cityLine;
  var digits = C.phone.replace(/\D/g, "");

  var vacancyText = {
    number: open ? String(n) : "",
    unit: open ? "Opening" + plural : "No Current Openings",
    label: open ? n + " Opening" + plural : "No Current Openings",
    headline: open ? n + " Opening" + plural + " Available" : "No Current Openings",
    placements: open ? n + " available placement" + plural : "No current openings — inquiries welcome for future availability",
    "openings-sentence": open
      ? C.businessName + " is currently accepting inquiries for " + word + " Adult 24-Hour Residential placement" + plural + " in our Northeast Portland home."
      : C.businessName + " does not have a current opening in our Northeast Portland Adult 24-Hour Residential home. We are glad to hear from case managers and support teams about future availability.",
    "cm-sentence": open
      ? C.businessName + " currently has " + word + " residential opening" + plural + " in our Northeast Portland Adult 24-Hour Residential home."
      : C.businessName + " does not have a current opening in our Northeast Portland Adult 24-Hour Residential home, but we welcome conversations about future availability."
  };
  var referralText = C.acceptingReferrals ? "Accepting Referrals" : "Not Currently Accepting Referrals";

  var bindText = {
    phone: C.phone,
    email: C.email,
    business: C.businessName,
    service: C.service,
    street: a.street,
    cityline: cityLine,
    address: fullAddress,
    zip: a.zip,
    capacity: String(C.residentCapacity)
  };
  var mapsQuery = encodeURIComponent(fullAddress);
  var hrefs = {
    tel: "tel:" + digits,
    mailto: "mailto:" + C.email,
    maps: "https://www.google.com/maps/search/?api=1&query=" + mapsQuery
  };

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  /* ---------------- Apply config to the page ---------------- */
  each("[data-vacancy]", function (el) {
    var key = el.getAttribute("data-vacancy");
    if (!(key in vacancyText)) return;
    el.textContent = vacancyText[key];
    if (key === "number") el.hidden = !open;
  });
  each("[data-referral]", function (el) { el.textContent = referralText; });
  each("[data-bind]", function (el) {
    var key = el.getAttribute("data-bind");
    if (key in bindText) el.textContent = bindText[key];
  });
  each("[data-href]", function (el) {
    var key = el.getAttribute("data-href");
    if (key in hrefs) el.setAttribute("href", hrefs[key]);
  });
  each("[data-map]", function (el) {
    el.src = "https://www.google.com/maps?q=" + mapsQuery + "&z=14&output=embed";
  });
  each("[data-year]", function (el) { el.textContent = new Date().getFullYear(); });
  if (!open) doc.classList.add("is-full");
  if (!C.acceptingReferrals) doc.classList.add("not-accepting");

  var meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.setAttribute("content",
      C.businessName + " provides Adult 24-Hour Residential services in Northeast Portland, Oregon. " +
      (C.acceptingReferrals ? "Currently accepting referrals" : "Not currently accepting referrals") +
      (open ? " with " + n + " residential opening" + plural + ". " : ". ") +
      "Transportation available. Call " + C.phone + ".");
  }

  /* Expose for the information sheet page */
  window.GLORY_TEXT = { vacancy: vacancyText, referral: referralText, cityLine: cityLine, fullAddress: fullAddress, hrefs: hrefs };

  /* ---------------- Gallery ---------------- */
  var grid = document.getElementById("gallery-grid");
  var lightbox = document.getElementById("lightbox");

  function placeholder(item) {
    return '<div class="gallery__placeholder">' +
      '<svg class="icon" aria-hidden="true"><use href="assets/img/icons.svg#i-camera"/></svg>' +
      "<strong>" + item.label + "</strong><span>Photo coming soon</span></div>";
  }

  if (grid && Array.isArray(C.gallery)) {
    var html = "";
    C.gallery.forEach(function (item, i) {
      if (!item.src && !C.showEmptyGallerySlots) return;
      var cls = "gallery__item" + (i === 0 ? " gallery__item--lead" : "") + (i > 0 && i === C.gallery.length - 1 ? " gallery__item--wide" : "");
      if (item.src) {
        html += '<li class="' + cls + '" data-slot="' + item.id + '">' +
          '<button class="gallery__btn" type="button" data-full="' + item.src + '" data-caption="' + item.label + '">' +
          '<img src="' + item.src + '" alt="' + item.alt.replace(/"/g, "&quot;") + '" loading="lazy" decoding="async" width="800" height="600">' +
          '<span class="gallery__label">' + item.label + "</span>" +
          (i === 0 ? '<span class="gallery__real">Actual home</span>' : "") +
          '<span class="visually-hidden">, open larger photo</span></button></li>';
      } else {
        html += '<li class="' + cls + '" data-slot="' + item.id + '">' + placeholder(item) + "</li>";
      }
    });
    grid.innerHTML = html;

    /* A configured photo that has not been uploaded yet falls back to a placeholder */
    each("#gallery-grid img", function (img) {
      img.addEventListener("error", function () {
        var li = img.closest("li");
        var item = C.gallery.filter(function (g) { return g.id === li.getAttribute("data-slot"); })[0];
        li.innerHTML = placeholder(item);
      });
    });

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest(".gallery__btn");
      if (!btn || !lightbox || typeof lightbox.showModal !== "function") return;
      var img = lightbox.querySelector(".lightbox__img");
      img.src = btn.getAttribute("data-full");
      img.alt = btn.querySelector("img").alt;
      lightbox.querySelector(".lightbox__caption").textContent = btn.getAttribute("data-caption");
      lightbox.showModal();
    });
  }
  if (lightbox) {
    lightbox.querySelector(".lightbox__close").addEventListener("click", function () { lightbox.close(); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.close(); });
  }

  /* ---------------- Section photo placeholders ---------------- */
  each("[data-photo-slot]", function (fig) {
    var cfg = (C.sectionPhotos || {})[fig.getAttribute("data-photo-slot")];
    var frame = fig.querySelector(".photo-slot__frame");
    if (!cfg || !cfg.src || !frame) return;
    var img = document.createElement("img");
    img.className = "photo-slot__img";
    img.alt = cfg.alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 1600;
    img.height = 1000;
    var cap = null;
    if (cfg.caption) {
      cap = document.createElement("figcaption");
      cap.className = "photo-slot__caption";
      cap.textContent = cfg.caption;
    }
    /* If the file is missing, put the "Photo coming soon" space back */
    img.addEventListener("error", function () {
      img.replaceWith(frame);
      if (cap) cap.remove();
    });
    img.src = cfg.src;
    frame.replaceWith(img);
    if (cap) fig.appendChild(cap);
  });

  /* ---------------- Navigation ---------------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");

  function setMenu(openMenu) {
    toggle.setAttribute("aria-expanded", String(openMenu));
    menu.classList.toggle("is-open", openMenu);
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
    });
  }

  function syncHeaderHeight() {
    if (header) doc.style.setProperty("--header-h", header.offsetHeight + "px");
  }
  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight);
  window.addEventListener("scroll", function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }, { passive: true });

  /* Highlight the nav link for the section in view */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  if ("IntersectionObserver" in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (l) { byId[l.getAttribute("href").slice(1)] = l; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (l) { l.removeAttribute("aria-current"); });
        var link = byId[entry.target.id];
        if (link) link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) {
      var s = document.getElementById(id);
      if (s && id !== "top") spy.observe(s);
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add("is-visible"); });
  }

  /* ---------------- Referral inquiry form ---------------- */
  var form = document.getElementById("referral-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var success = document.getElementById("form-success");
  var successNote = document.getElementById("form-success-note");

  var rules = [
    { id: "f-name", msg: "Please enter your name." },
    { id: "f-agency", msg: "Please enter your agency or organization." },
    { id: "f-phone", msg: "Please enter a phone number.", test: function (v) { return v.replace(/\D/g, "").length >= 10; }, bad: "Please enter a 10-digit phone number." },
    { id: "f-email", msg: "Please enter an email address.", test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, bad: "Please enter a valid email address." },
    { id: "f-ack", msg: "Please confirm you understand this form is for initial inquiries only.", check: true }
  ];

  function setError(input, message) {
    var err = document.getElementById(input.id + "-err");
    if (message) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    if (err) err.textContent = message || "";
  }

  function validate() {
    var firstBad = null;
    rules.forEach(function (r) {
      var input = document.getElementById(r.id);
      var value = r.check ? input.checked : input.value.trim();
      var message = "";
      if (!value) message = r.msg;
      else if (r.test && !r.test(value)) message = r.bad;
      setError(input, message);
      if (message && !firstBad) firstBad = input;
    });
    return firstBad;
  }

  rules.forEach(function (r) {
    var input = document.getElementById(r.id);
    input.addEventListener(r.check ? "change" : "blur", function () {
      if (input.getAttribute("aria-invalid") === "true") validate();
    });
  });

  function collect() {
    var fd = new FormData(form);
    return {
      "Case Manager / Referral Contact Name": fd.get("contactName"),
      "Agency / Organization": fd.get("agency"),
      "Phone": fd.get("phone"),
      "Email": fd.get("email"),
      "Individual's Age": fd.get("individualAge"),
      "Preferred Contact Method": fd.get("preferredContact"),
      "Anticipated / Desired Move-In Timeframe": fd.get("timeframe"),
      "General Reason for Inquiry": fd.get("reason"),
      "Message / Questions": fd.get("message"),
      "Acknowledged initial-inquiry notice": "Yes"
    };
  }

  function showSuccess(note) {
    form.hidden = true;
    successNote.textContent = note || "";
    success.hidden = false;
    success.focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";
    var bad = validate();
    if (bad) {
      status.textContent = "Please review the highlighted fields.";
      bad.focus();
      return;
    }
    if (form.website && form.website.value) { showSuccess(); return; } // spam trap

    var data = collect();
    var btn = form.querySelector('button[type="submit"]');

    if (C.formEndpoint) {
      btn.disabled = true;
      fetch(C.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(Object.assign({ _subject: "Referral inquiry — " + data["Agency / Organization"] }, data))
      }).then(function (res) {
        if (!res.ok) throw new Error("Request failed");
        form.reset();
        showSuccess();
      }).catch(function () {
        status.textContent = "Sorry, the inquiry could not be sent. Please call " + C.phone + " or email " + C.email + ".";
      }).then(function () { btn.disabled = false; });
      return;
    }

    /* No form service configured: open a pre-filled email instead */
    var body = Object.keys(data).map(function (k) { return k + ": " + (data[k] || "—"); }).join("\n");
    var href = "mailto:" + C.email +
      "?subject=" + encodeURIComponent("Referral inquiry — " + data["Agency / Organization"]) +
      "&body=" + encodeURIComponent("Initial referral inquiry submitted from the " + C.businessName + " website.\n\n" + body);
    window.location.href = href;
    showSuccess("Your email app should open with the inquiry filled in — please press Send to deliver it. If nothing opened, email us directly at " + C.email + ".");
  });
})();
