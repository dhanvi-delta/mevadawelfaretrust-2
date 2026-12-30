/* ==================================================================
   Mevada Welfare Trust — online payment flow (pay-online.html)
   Plain JavaScript, no libraries, so it drops into the ASP.NET CRM as is.

   1. Find record → 2. Check details → 3. Amount due → 4. Pay online → 5. Receipt

   Everything the page asks the CRM for goes through the `crm` object
   below. It answers with SAMPLE data so the page can be tried without a
   server. The CRM team replaces each function body marked "CRM:" with a
   call to the real system; the screens do not need to change.
   ================================================================== */
(function () {
  "use strict";

  /* ----------------------------------------------------------------
     Sample data (from the Trust's June 2022 notice). CRM: delete.
  ----------------------------------------------------------------- */
  var SAMPLE_NOTICE = {
    period: "January – June 2022",
    periodGu: "જાન્યુઆરી – જૂન ૨૦૨૨",
    deceasedCount: 25,
    url: "https://mevadawelfaretrust.com/notices/death-aid-contribution-june-2022",
    slabs: [
      { from: 1, to: 7153, amount: 1250 },
      { from: 7154, to: 7157, amount: 1000 },
      { from: 7158, to: 7167, amount: 750 },
      { from: 7168, to: 7171, amount: 500 },
      { from: 7172, to: 7185, amount: 350 },
      { from: 7186, to: 7187, amount: 300 }
    ]
  };
  var LAST_MEMBER_NO = 7187;

  var SAMPLE_MEMBERS = [
    { memberNo: 425, name: "નમૂના સભાસદ (અ)", nameEn: "Sample member A", village: "પાલનપુર", villageEn: "Palanpur",
      address: "૧૨, ગુરૂનાનક ચોક, રામલીલા મેદાન રોડ, પાલનપુર", mobile: "9876543210", email: "member@example.com" },
    { memberNo: 1876, name: "નમૂના સભાસદ (બ)", nameEn: "Sample member B", village: "ડીસા", villageEn: "Deesa",
      address: "૪, સ્ટેશન રોડ, ડીસા", mobile: "9876543211", email: "" },
    { memberNo: 7160, name: "નમૂના સભાસદ (ક)", nameEn: "Sample member C", village: "અમદાવાદ", villageEn: "Ahmedabad",
      address: "૨૧, મણિનગર, અમદાવાદ", mobile: "9876543212", email: "" }
  ];
  var SAMPLE_VILLAGES = [["પાલનપુર", "Palanpur"], ["ડીસા", "Deesa"], ["અમદાવાદ", "Ahmedabad"], ["મહેસાણા", "Mehsana"], ["સિદ્ધપુર", "Sidhpur"]];

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }
  function copy(o) {
    return JSON.parse(JSON.stringify(o));
  }

  /* ----------------------------------------------------------------
     The CRM connection. Each function returns a Promise.
  ----------------------------------------------------------------- */
  var crm = {
    /**
     * Step 1. Search by member number or name.
     * Resolves to a list of { memberNo, name, village, address, mobile, email }.
     * CRM: return fetch("/api/members/search?q=" + encodeURIComponent(query)).then(r => r.json());
     */
    searchMembers: function (query) {
      return wait(450).then(function () {
        if (/^\d+$/.test(query)) {
          var no = parseInt(query, 10);
          if (no < 1 || no > LAST_MEMBER_NO) return [];
          var known = SAMPLE_MEMBERS.filter(function (m) { return m.memberNo === no; })[0];
          if (known) return [copy(known)];
          var v = SAMPLE_VILLAGES[no % SAMPLE_VILLAGES.length];
          return [{ memberNo: no, name: "નમૂના સભાસદ", nameEn: "Sample member", village: v[0], villageEn: v[1],
            address: "સભાસદનું સરનામું, " + v[0], mobile: "9876543210", email: "" }];
        }
        var q = query.toLowerCase();
        return SAMPLE_MEMBERS.filter(function (m) {
          return [m.name, m.nameEn, m.village, m.villageEn].join(" ").toLowerCase().indexOf(q) !== -1;
        }).map(copy);
      });
    },

    /**
     * Step 1. The villages for the "Search by village" list.
     * Resolves to a list of { village, villageEn }.
     * CRM: return fetch("/api/villages").then(r => r.json());
     */
    listVillages: function () {
      return Promise.resolve(SAMPLE_VILLAGES.map(function (v) { return { village: v[0], villageEn: v[1] }; }));
    },

    /**
     * Step 1. The members of one village. The page is open without a login, so
     * return ONLY { memberNo, name, village }: never addresses or mobile numbers.
     * CRM: return fetch("/api/members?village=" + encodeURIComponent(village)).then(r => r.json());
     */
    searchByVillage: function (village) {
      return wait(450).then(function () {
        var index = SAMPLE_VILLAGES.map(function (v) { return v[0]; }).indexOf(village);
        var list = SAMPLE_MEMBERS.filter(function (m) { return m.village === village; })
          .map(function (m) { return { memberNo: m.memberNo, name: m.name, village: m.village }; });
        for (var i = 1; index !== -1 && i <= 6; i++) {
          list.push({ memberNo: 100 * i + index, name: "નમૂના સભાસદ", village: village });
        }
        return list.sort(function (a, b) { return a.memberNo - b.memberNo; });
      });
    },

    /**
     * Step 2. Save corrected contact details. Resolves to the updated member.
     * CRM: POST { address, mobile, email } to /api/members/{memberNo}/contact
     */
    saveDetails: function (member, details) {
      return wait(500).then(function () {
        var updated = copy(member);
        updated.address = details.address;
        updated.mobile = details.mobile;
        updated.email = details.email;
        return updated;
      });
    },

    /**
     * Step 3. What this member has to pay now.
     * Resolves to { amount, lateFee, total, notice: { period, periodGu, deceasedCount, url }, slab: { from, to } }.
     * CRM: return fetch("/api/members/" + memberNo + "/due").then(r => r.json());
     */
    getAmountDue: function (memberNo) {
      return wait(400).then(function () {
        var slab = SAMPLE_NOTICE.slabs.filter(function (s) { return memberNo >= s.from && memberNo <= s.to; })[0];
        var amount = slab ? slab.amount : 0;
        return {
          amount: amount,
          lateFee: 0,
          total: amount,
          notice: { period: SAMPLE_NOTICE.period, periodGu: SAMPLE_NOTICE.periodGu, deceasedCount: SAMPLE_NOTICE.deceasedCount, url: SAMPLE_NOTICE.url },
          slab: slab ? { from: slab.from, to: slab.to } : null
        };
      });
    },

    /**
     * Step 4. Take the payment.
     * Resolves to the receipt { receiptNo, paidAt (ISO date), method, txnId, amount }.
     * CRM: create the order with the payment gateway and send the member to the
     * bank's page. The gateway's return URL should open this page as
     * pay-online.html?receipt=<receiptNo>#step-5; see crm.getReceipt below.
     */
    startPayment: function (order) {
      return wait(2600).then(function () {
        var stamp = Date.now().toString().slice(-8);
        return {
          receiptNo: "MWT-DEMO-" + String(order.memberNo).padStart(4, "0"),
          paidAt: new Date().toISOString(),
          method: order.method,
          txnId: "DEMO" + stamp,
          amount: order.amount
        };
      });
    },

    /**
     * Step 5 after a real gateway redirect: load the receipt, member and due by receipt number.
     * Resolves to { receipt, member, due } or null.
     * CRM: return fetch("/api/receipts/" + encodeURIComponent(receiptNo)).then(r => r.json());
     */
    getReceipt: function (receiptNo) {
      return Promise.resolve(null);
    }
  };

  /* ----------------------------------------------------------------
     Words shown by the script, Gujarati first.
  ----------------------------------------------------------------- */
  var GU_DIGITS = "૦૧૨૩૪૫૬૭૮૯";
  function toGuDigits(value) {
    return String(value).replace(/\d/g, function (d) { return GU_DIGITS[d]; });
  }
  function toAsciiDigits(value) {
    return String(value).replace(/[૦-૯]/g, function (d) { return String(GU_DIGITS.indexOf(d)); });
  }
  function rupees(n) {
    return "₹" + Number(n).toLocaleString("en-IN");
  }
  function memberNoLabel(n) {
    return String(n).padStart(4, "0");
  }
  function mobileLabel(m) {
    return m && m.length === 10 ? m.slice(0, 5) + " " + m.slice(5) : m || "";
  }

  var STEP_NAMES = [
    null,
    { gu: "સભાસદ શોધો", en: "Find your record" },
    { gu: "વિગત તપાસો", en: "Check your details" },
    { gu: "રકમ જુઓ", en: "Your amount due" },
    { gu: "ઓનલાઇન ભરો", en: "Pay online" },
    { gu: "રસીદ મેળવો", en: "Your receipt" }
  ];

  var TIPS = [
    null,
    [
      ["સભાસદ નંબર યાદ ન હોય તો તમારું નામ લખીને શોધો.", "Don't know your number? Search by your name."],
      ["ગુજરાતી (૪૨૫) કે અંગ્રેજી (425) આંકડા, બંને ચાલશે.", "Gujarati or English digits both work."],
      ["નામ ન મળે તો નીચે આપેલા નંબર પર ફોન કરો.", "Can't find it? Call the number below."]
    ],
    [
      ["સાચો મોબાઇલ નંબર હશે તો ટ્રસ્ટ તમારો સંપર્ક કરી શકશે.", "With the right mobile number the Trust can reach you."],
      ["સુધારવા માટે ફક્ત ‘સુધારો’ દબાવો, લખો અને આગળ વધો.", "To change something press ‘Edit’, type, and continue."],
      ["ઇ-મેલ ન હોય તો ખાલી રાખો.", "No e-mail? Leave it empty."]
    ],
    [
      ["રકમ ટ્રસ્ટની નોટિસ પ્રમાણે તમારા સભાસદ નંબરના જૂથ મુજબ આપોઆપ ગણાય છે.", "The amount comes from the notice, by your member-number group."],
      ["છેલ્લી તારીખ પછી ભરવાથી ₹૫૦ લેટ ફી લાગે છે.", "Paying after the due date adds a ₹50 late fee."],
      ["રકમ વિશે પ્રશ્ન હોય તો ભરતાં પહેલાં ઓફિસને ફોન કરો.", "Questions about the amount? Call the office before paying."]
    ],
    [
      ["UPI માટે ફોનમાં Google Pay, PhonePe કે BHIM જેવી એપ જોઈએ.", "For UPI you need an app like Google Pay, PhonePe or BHIM."],
      ["OTP કે PIN ક્યારેય કોઈને ન જણાવો. ટ્રસ્ટ તે ક્યારેય માગતું નથી.", "Never share your OTP or PIN. The Trust never asks for it."],
      ["પૈસા કપાય પણ રસીદ ન દેખાય તો ફરી ન ભરો, ઓફિસને ફોન કરો.", "Money debited but no receipt? Don't pay again; call the office."]
    ],
    [
      ["રસીદ પ્રિન્ટ કરો અથવા PDF તરીકે સાચવી રાખો.", "Print the receipt or save it as a PDF."],
      ["રસીદ નંબર લખી રાખો, પૂછપરછમાં કામ આવશે.", "Keep the receipt number for any question later."],
      ["રસીદ તમારા સભાસદ નંબર સાથે ટ્રસ્ટમાં નોંધાઈ ગઈ છે.", "The receipt is recorded against your member number."]
    ]
  ];

  /* Practice mode: the website's practice copy (<body class="pf-practice">) ends with
     "practice complete" and a link to the real portal, never with a receipt. */
  var practice = document.body.classList.contains("pf-practice");
  if (practice) {
    STEP_NAMES[5] = { gu: "પ્રેક્ટિસ પૂરી", en: "Practice complete" };
    TIPS[5] = [
      ["સાચો ફાળો ભરવા ‘હવે સાચો ફાળો ભરો’ દબાવો.", "To pay for real, press ‘Now pay for real’."],
      ["ફરી કરવું હોય તો ‘ફરી પ્રેક્ટિસ કરો’ દબાવો.", "To try again, press ‘Practise again’."],
      ["સાચી ચુકવણી પછી રસીદ પ્રિન્ટ કે PDF તરીકે સાચવી શકાય છે.", "After a real payment the receipt can be printed or saved as a PDF."]
    ];
    var s5 = document.querySelector('.pf-panel[data-step="5"]');
    if (s5) s5.setAttribute("aria-labelledby", "s5p-title");
  }

  var METHOD_LABELS = {
    upi: "UPI",
    card: "ડેબિટ / ક્રેડિટ કાર્ડ · Card",
    netbanking: "નેટ બેંકિંગ · Net banking"
  };

  var MESSAGES = {
    searchEmpty: ["સભાસદ નંબર અથવા નામ લખો.", "Please type a member number or name."],
    searchNone: ["આ નંબર કે નામથી કોઈ સભાસદ મળ્યું નહીં. નંબર ફરી તપાસો અથવા 02742 255733 પર ફોન કરો.", "No member found. Check the number, or call 02742 255733."],
    villageEmpty: ["ગામ પસંદ કરો.", "Please choose a village."],
    villageNone: ["આ ગામમાં કોઈ સભાસદ મળ્યું નહીં.", "No member found in this village."],
    filterNone: ["આ યાદીમાં કોઈ મળ્યું નહીં.", "No one in this list matches."],
    searchFailed: ["હમણાં શોધી શકાયું નહીં. થોડી વાર પછી ફરી પ્રયત્ન કરો.", "Search didn't work just now. Please try again."],
    address: ["સરનામું લખો.", "Please type your address."],
    mobile: ["મોબાઇલ નંબર ૧૦ આંકડાનો હોવો જોઈએ.", "The mobile number needs 10 digits."],
    email: ["ઇ-મેલ બરાબર નથી લાગતો. ન હોય તો ખાલી રાખો.", "That e-mail doesn't look right. Leave it empty if you have none."],
    saveFailed: ["વિગત સાચવી શકાઈ નહીં. ફરી પ્રયત્ન કરો.", "Couldn't save your details. Please try again."],
    saved: ["તમારી નવી વિગત સચવાઈ ગઈ.", "Your new details are saved."],
    dueFailed: ["રકમ લાવી શકાઈ નહીં. પાછળ જઈ ફરી પ્રયત્ન કરો.", "Couldn't load the amount. Go back and try again."],
    payFailed: ["ચુકવણી પૂરી ન થઈ. પૈસા કપાયા હોય તો ફરી ન ભરો, ઓફિસને ફોન કરો.", "The payment didn't finish. If money was debited, don't pay again; call the office."]
  };
  function message(key) {
    var m = MESSAGES[key];
    return '<span lang="gu">' + m[0] + "</span> " + m[1];
  }

  /* ----------------------------------------------------------------
     Page helpers
  ----------------------------------------------------------------- */
  function $(selector, root) {
    return (root || document).querySelector(selector);
  }
  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }
  function bindAll(name) {
    return $all('[data-bind="' + name + '"]');
  }
  function setText(name, value) {
    bindAll(name).forEach(function (el) { el.textContent = value; });
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(name) {
    return '<svg aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }
  function showNote(el, html) {
    if (!el) return;
    el.innerHTML = html;
    el.hidden = false;
  }
  function hideNote(el) {
    if (el) el.hidden = true;
  }
  /** For .pf-hold boxes: the hidden version stays in place, invisible, so the box keeps the size of the largest. */
  function setShown(el, shown) {
    el.classList.toggle("is-off", !shown);
    if (shown) el.removeAttribute("aria-hidden");
    else el.setAttribute("aria-hidden", "true");
  }
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------
     State and step navigation (#step-1 … #step-5, so the browser's
     Back button also goes back one step)
  ----------------------------------------------------------------- */
  var state = { step: 1, member: null, due: null, receipt: null, busy: false };

  function allowedStep(n) {
    if (!(n >= 1 && n <= 5)) n = 1;
    if (state.receipt) return n === 1 ? 1 : 5;
    if (n >= 2 && !state.member) return 1;
    if (n === 5) return 4;
    if (n === 4 && !state.due) return 3;
    return n;
  }

  function stepFromHash() {
    var m = /^#step-(\d)$/.exec(location.hash);
    return m ? parseInt(m[1], 10) : 1;
  }

  function go(n) {
    n = allowedStep(n);
    if (n === 1 && state.receipt) resetFlow();
    if (location.hash !== "#step-" + n) {
      location.hash = "step-" + n; // hashchange calls show()
    } else {
      show(n, true);
    }
  }

  window.addEventListener("hashchange", function () {
    var wanted = stepFromHash();
    var n = allowedStep(wanted);
    if (n === 1 && state.receipt) resetFlow();
    if (n !== wanted) history.replaceState(null, "", "#step-" + n);
    show(n, true);
  });

  function resetFlow() {
    state.member = null;
    state.due = null;
    state.receipt = null;
    $("#q").value = "";
    bindAll("results")[0].innerHTML = "";
  }

  function show(n, moved) {
    state.step = n;

    $all(".pf-panel").forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-step") !== String(n);
    });

    $all("[data-step-dot]").forEach(function (li) {
      var s = parseInt(li.getAttribute("data-step-dot"), 10);
      li.classList.toggle("is-done", s < n);
      li.classList.toggle("is-active", s === n);
      if (s === n) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    });

    var name = STEP_NAMES[n];
    setText("stepNowGu", "પગલું " + toGuDigits(n) + " / ૫ · " + name.gu);
    setText("stepNowEn", "Step " + n + " of 5 · " + name.en);

    $all("[data-tips-step]", bindAll("tips")[0]).forEach(function (list) {
      setShown(list, list.getAttribute("data-tips-step") === String(n));
    });

    if (n === 2) renderDetails();
    if (n === 3) loadDue();
    if (n === 4) renderPay();
    if (n === 5) renderReceipt();
    renderSummary();

    setText("announce", "પગલું " + toGuDigits(n) + " / ૫: " + name.gu + ". Step " + n + " of 5: " + name.en + ".");

    if (moved) {
      // Bring the step tracker into view, then put the keyboard on the step's heading.
      // A sticky header would cover the tracker, so leave room for it.
      var stepper = $(".pf-stepper");
      var header = $(".mwt-header");
      var headerHeight = header && getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0;
      var top = stepper.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;
      window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? "auto" : "smooth" });
      var heading = $all('.pf-panel[data-step="' + n + '"] h2').filter(function (h) { return h.offsetParent !== null; })[0];
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  /* ----------------------------------------------------------------
     Step 1: search
  ----------------------------------------------------------------- */
  var searchForm = $('[data-form="search"]');
  var searchInput = $("#q");
  var searchError = $("#q-error");
  var results = bindAll("results")[0];

  function showResults(list) {
    results.innerHTML =
      '<p class="pf-results__title"><span lang="gu">' + toGuDigits(list.length) + " સભાસદ મળ્યાં — તમારું નામ દબાવો</span> <small>" +
      list.length + (list.length === 1 ? " member" : " members") + " found — tap your name</small></p>" +
      list.map(function (m, i) {
        return (
          '<button type="button" class="pf-result" data-index="' + i + '" style="animation-delay:' + Math.min(i, 8) * 70 + 'ms">' +
            '<span class="pf-result__avatar">' + icon("user") + "</span>" +
            '<span class="pf-result__body">' +
              '<span class="pf-result__name" lang="gu">' + escapeHtml(m.name) + "</span>" +
              '<span class="pf-result__meta"><span lang="gu">સભાસદ નં.</span> <strong>' + memberNoLabel(m.memberNo) + "</strong> · " +
                '<span lang="gu">' + escapeHtml(m.village) + "</span></span>" +
            "</span>" +
            '<span class="pf-result__cta"><span><span lang="gu">આ હું છું</span><small>This is me</small></span>' + icon("right") + "</span>" +
          "</button>"
        );
      }).join("");
    results._list = list;
  }

  function onSearch(e) {
    e.preventDefault();
    clearVillage();
    var query = toAsciiDigits(searchInput.value).trim().replace(/\s+/g, " ");
    hideNote(searchError);
    searchInput.removeAttribute("aria-invalid");

    if (!query) {
      searchInput.setAttribute("aria-invalid", "true");
      showNote(searchError, message("searchEmpty"));
      searchInput.focus();
      return;
    }

    var button = $("button", searchForm);
    button.disabled = true;
    results.innerHTML = '<p class="pf-results__title"><span lang="gu">શોધી રહ્યા છીએ…</span> <small>Searching…</small></p>';

    crm.searchMembers(query).then(function (list) {
      if (!list.length) {
        results.innerHTML = "";
        searchInput.setAttribute("aria-invalid", "true");
        showNote(searchError, message("searchNone"));
        return;
      }
      showResults(list);
      $(".pf-result", results).focus();
    }, function () {
      results.innerHTML = "";
      showNote(searchError, message("searchFailed"));
    }).then(function () {
      button.disabled = false;
    });
  }

  // Inside an ASP.NET <form runat="server"> the search box has to be a <div> (forms can't be nested),
  // so it also works with the button and the Enter key.
  if (searchForm.tagName === "FORM") {
    searchForm.addEventListener("submit", onSearch);
  } else {
    $("button", searchForm).addEventListener("click", onSearch);
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") onSearch(e);
    });
  }

  /* Search by village: choose a village, then pick yourself from its list. */
  var villageBox = $('[data-form="village"]');
  var villageSelect = $("#village");
  var villageError = $("#village-error");
  var villageFilter = bindAll("villageFilter")[0];
  var villageQuery = $("#village-q");
  var villageList = [];

  function clearVillage() {
    villageList = [];
    villageFilter.hidden = true;
    villageQuery.value = "";
    hideNote(villageError);
  }

  crm.listVillages().then(function (villages) {
    villages.forEach(function (v) {
      villageSelect.add(new Option(v.village + (v.villageEn ? " · " + v.villageEn : ""), v.village));
    });
  }, function () {
    showNote(villageError, message("searchFailed"));
  });

  $("button", villageBox).addEventListener("click", function () {
    var village = villageSelect.value;
    var button = this;
    clearVillage();
    hideNote(searchError);
    searchInput.removeAttribute("aria-invalid");
    results.innerHTML = "";
    results._list = null;

    if (!village) {
      showNote(villageError, message("villageEmpty"));
      villageSelect.focus();
      return;
    }

    button.disabled = true;
    results.innerHTML = '<p class="pf-results__title"><span lang="gu">શોધી રહ્યા છીએ…</span> <small>Searching…</small></p>';

    crm.searchByVillage(village).then(function (list) {
      if (!list.length) {
        results.innerHTML = "";
        showNote(villageError, message("villageNone"));
        return;
      }
      villageList = list;
      villageFilter.hidden = list.length <= 5;
      showResults(list);
      $(".pf-result", results).focus();
    }, function () {
      results.innerHTML = "";
      showNote(villageError, message("searchFailed"));
    }).then(function () {
      button.disabled = false;
    });
  });

  villageQuery.addEventListener("input", function () {
    var q = toAsciiDigits(villageQuery.value).trim().toLowerCase();
    var list = villageList.filter(function (m) {
      return (memberNoLabel(m.memberNo) + " " + m.name).toLowerCase().indexOf(q) !== -1;
    });
    hideNote(villageError);
    showResults(list);
    if (!list.length) {
      results.innerHTML = "";
      showNote(villageError, message("filterNone"));
    }
  });

  function chooseMember(member) {
    if (!state.member || state.member.memberNo !== member.memberNo) {
      state.due = null;
      $all(".pf-detail.is-changed").forEach(function (row) { row.classList.remove("is-changed"); });
    }
    state.member = member;
    go(2);
  }

  results.addEventListener("click", function (e) {
    var btn = e.target.closest(".pf-result");
    if (!btn || !results._list) return;
    var picked = results._list[parseInt(btn.getAttribute("data-index"), 10)];
    // A village list holds no contact details: load the chosen member first.
    if (picked.address !== undefined) return chooseMember(picked);
    btn.disabled = true;
    crm.searchMembers(String(picked.memberNo)).then(function (list) {
      btn.disabled = false;
      if (list.length) chooseMember(list[0]);
      else showNote(villageError, message("searchFailed"));
    }, function () {
      btn.disabled = false;
      showNote(villageError, message("searchFailed"));
    });
  });

  /* ----------------------------------------------------------------
     Step 2: check and correct details
  ----------------------------------------------------------------- */
  var detailsError = bindAll("detailsError")[0];
  var detailsSaved = bindAll("detailsSaved")[0];
  var FIELDS = ["address", "mobile", "email"];

  function fieldRow(field) {
    return $('.pf-detail[data-field="' + field + '"]');
  }

  function renderDetails() {
    var m = state.member;
    bindAll("memberCard")[0].innerHTML =
      '<span class="pf-result__avatar">' + icon("user") + "</span>" +
      "<div>" +
        '<p class="pf-member__name" lang="gu">' + escapeHtml(m.name) + "</p>" +
        '<p class="pf-member__meta"><span lang="gu">સભાસદ નં.</span> <strong>' + memberNoLabel(m.memberNo) + "</strong> · " +
          '<span lang="gu">' + escapeHtml(m.village) + "</span></p>" +
      "</div>" +
      '<span class="mwt-badge"><span lang="gu">સક્રિય</span> · Active</span>';

    FIELDS.forEach(function (field) {
      var row = fieldRow(field);
      $("[data-value]", row).textContent = field === "mobile" ? mobileLabel(m.mobile) : m[field] || "";
      stopEditing(row);
    });
    hideNote(detailsError);
    hideNote(detailsSaved);
    updateDetailsButton();
  }

  function startEditing(row) {
    var field = row.getAttribute("data-field");
    var input = $(".pf-input", row);
    input.value = state.member[field] || "";
    input.removeAttribute("aria-invalid");
    row.classList.add("is-editing");
    $(".pf-detail__edit", row).hidden = false;
    input.focus();
    updateDetailsButton();
  }

  function stopEditing(row) {
    row.classList.remove("is-editing");
    $(".pf-detail__edit", row).hidden = true;
  }

  function editingRows() {
    return $all(".pf-detail.is-editing");
  }

  // Both labels are in the button; the hidden one keeps holding its size, so the button never resizes.
  function updateDetailsButton() {
    var editing = editingRows().length > 0;
    var button = $('[data-action="details-ok"]');
    setShown($('[data-label="ok"]', button), !editing);
    setShown($('[data-label="save"]', button), editing);
  }

  $all("[data-edit]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      startEditing(btn.closest(".pf-detail"));
    });
  });

  // Enter in a one-line field saves and continues, like the main button.
  $all(".pf-details input").forEach(function (input) {
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        detailsContinue();
      }
    });
  });

  function readDetails() {
    var details = {
      address: state.member.address || "",
      mobile: state.member.mobile || "",
      email: state.member.email || ""
    };
    var problem = null;
    editingRows().forEach(function (row) {
      var field = row.getAttribute("data-field");
      var input = $(".pf-input", row);
      var value = input.value.trim();
      input.removeAttribute("aria-invalid");

      if (field === "mobile") {
        value = toAsciiDigits(value).replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
        if (!/^[6-9]\d{9}$/.test(value)) problem = problem || { input: input, key: "mobile" };
      } else if (field === "email") {
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) problem = problem || { input: input, key: "email" };
      } else if (!value) {
        problem = problem || { input: input, key: "address" };
      }
      details[field] = value;
    });
    return { details: details, problem: problem };
  }

  function detailsContinue() {
    if (state.busy) return;
    hideNote(detailsError);
    hideNote(detailsSaved);

    if (!editingRows().length) {
      go(3);
      return;
    }

    var read = readDetails();
    if (read.problem) {
      read.problem.input.setAttribute("aria-invalid", "true");
      showNote(detailsError, message(read.problem.key));
      read.problem.input.focus();
      return;
    }

    var changed = FIELDS.filter(function (f) { return (state.member[f] || "") !== read.details[f]; });
    var button = $('[data-action="details-ok"]');
    state.busy = true;
    button.disabled = true;

    crm.saveDetails(state.member, read.details).then(function (updated) {
      state.member = updated;
      FIELDS.forEach(function (field) {
        var row = fieldRow(field);
        $("[data-value]", row).textContent = field === "mobile" ? mobileLabel(updated.mobile) : updated[field] || "";
        if (changed.indexOf(field) !== -1) row.classList.add("is-changed");
        stopEditing(row);
      });
      updateDetailsButton();
      showNote(detailsSaved, message("saved"));
      return wait(1100).then(function () { go(3); });
    }, function () {
      showNote(detailsError, message("saveFailed"));
    }).then(function () {
      state.busy = false;
      button.disabled = false;
    });
  }

  /* ----------------------------------------------------------------
     Step 3: amount due
  ----------------------------------------------------------------- */
  var amountEl = bindAll("amount")[0];
  var nextToPay = $('.pf-panel[data-step="3"] [data-go="4"]');

  function loadDue() {
    setText("memberNo", memberNoLabel(state.member.memberNo));
    if (state.due) {
      renderDue(false);
      return;
    }
    amountEl.textContent = "…";
    nextToPay.disabled = true;
    var forMember = state.member.memberNo;
    crm.getAmountDue(forMember).then(function (due) {
      if (!state.member || state.member.memberNo !== forMember) return;
      state.due = due;
      if (state.step === 3) renderDue(true);
    }, function () {
      amountEl.innerHTML = '<span style="font-size:1.1rem">' + message("dueFailed") + "</span>";
    });
  }

  function renderDue(animate) {
    var due = state.due;
    nextToPay.disabled = false;
    setText("noticePeriodGu", due.notice.periodGu);
    setText("noticePeriod", due.notice.period);
    setText("deceasedCount", String(due.notice.deceasedCount));
    setText("slabRange", due.slab ? due.slab.from + " – " + due.slab.to : "—");
    setText("lateFee", rupees(due.lateFee));
    setText("amountTotal", rupees(due.total));
    bindAll("noticeLink").forEach(function (a) { a.href = due.notice.url; });
    countUp(amountEl, due.total, animate && !reducedMotion);
    renderSummary();
  }

  function countUp(el, to, animate) {
    if (!animate) {
      el.textContent = rupees(to);
      return;
    }
    var start = null;
    var duration = 900;
    function frame(t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = rupees(Math.round(to * eased));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ----------------------------------------------------------------
     Step 4: pay
  ----------------------------------------------------------------- */
  var overlay = bindAll("overlay")[0];
  var payError = null;

  function renderPay() {
    setText("memberNo", memberNoLabel(state.member.memberNo));
    setText("memberName", state.member.name);
    setText("noticePeriod", state.due.notice.period);
    setText("amountTotal", rupees(state.due.total));
    if (payError) payError.hidden = true;
  }

  function selectedMethod() {
    var checked = $('input[name="method"]:checked');
    return checked ? checked.value : "upi";
  }

  function pay() {
    if (state.busy) return;
    var button = $('[data-action="pay"]');
    state.busy = true;
    button.disabled = true;
    overlay.hidden = false;
    // The bar restarts each time the overlay opens.
    var bar = $(".pf-overlay__bar span", overlay);
    bar.style.animation = "none";
    void bar.offsetWidth;
    bar.style.animation = "";
    $(".pf-overlay__box", overlay).setAttribute("tabindex", "-1");
    $(".pf-overlay__box", overlay).focus();

    crm.startPayment({ memberNo: state.member.memberNo, amount: state.due.total, method: selectedMethod() }).then(function (receipt) {
      state.receipt = receipt;
      go(5);
    }, function () {
      if (!payError) {
        payError = document.createElement("p");
        payError.className = "mwt-note mwt-note--error pf-error";
        payError.setAttribute("role", "alert");
        $('.pf-panel[data-step="4"] .pf-actions').before(payError);
      }
      showNote(payError, message("payFailed"));
    }).then(function () {
      overlay.hidden = true;
      state.busy = false;
      button.disabled = false;
    });
  }

  // Keep keyboard focus inside the overlay while it is open.
  overlay.addEventListener("keydown", function (e) {
    if (e.key === "Tab") e.preventDefault();
  });

  /* ----------------------------------------------------------------
     Step 5: receipt
  ----------------------------------------------------------------- */
  var dateFormat;
  try {
    dateFormat = new Intl.DateTimeFormat("gu-IN", { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" });
  } catch (err) {
    dateFormat = null;
  }

  function renderReceipt() {
    var r = state.receipt;
    var paidAt = new Date(r.paidAt);
    setText("receiptNo", r.receiptNo);
    setText("receiptDate", dateFormat ? dateFormat.format(paidAt) : paidAt.toLocaleString());
    setText("memberNo", memberNoLabel(state.member.memberNo));
    setText("memberName", state.member.name);
    setText("noticePeriod", state.due.notice.period);
    setText("methodLabel", METHOD_LABELS[r.method] || r.method);
    setText("txnId", r.txnId);
    setText("amountTotal", rupees(r.amount));
  }

  /* ----------------------------------------------------------------
     "Your payment" card in the side column: every row is always there
     (with "—" until known), so the card keeps its size from step to step.
  ----------------------------------------------------------------- */
  var sumMember = bindAll("sumMember")[0];

  function renderSummary() {
    var m = state.member;
    var due = state.due;
    var r = state.receipt;
    sumMember.classList.toggle("is-empty", !m);
    sumMember.innerHTML =
      '<span class="pf-result__avatar">' + icon("user") + "</span>" +
      '<span class="pf-sum__who">' +
        (m
          ? '<span class="pf-sum__name" lang="gu">' + escapeHtml(m.name) + "</span>" +
            '<span class="pf-sum__meta"><span lang="gu">સભાસદ નં.</span> <strong>' + memberNoLabel(m.memberNo) + "</strong> · " +
            '<span lang="gu">' + escapeHtml(m.village) + "</span></span>"
          : '<span class="pf-sum__name" lang="gu">હજી પસંદ કર્યું નથી</span><span class="pf-sum__meta">Not chosen yet</span>') +
      "</span>";
    setText("sumNotice", m && due ? due.notice.period : "—");
    var method = r ? r.method : state.step >= 4 && due ? selectedMethod() : null;
    setText("sumMethod", method ? METHOD_LABELS[method] || method : "—");
    setText("sumTotal", r ? rupees(r.amount) : m && due ? rupees(due.total) : "—");
    setShown($('[data-status="due"]'), !r);
    setShown($('[data-status="paid"]'), !!r && !practice);
    setShown($('[data-status="practice"]'), !!r && practice);
  }

  $all('input[name="method"]').forEach(function (input) {
    input.addEventListener("change", renderSummary);
  });

  /* Share the receipt (WhatsApp, SMS, e-mail…) where the phone or browser offers sharing. */
  var shareBtn = $('[data-action="share"]');
  if (shareBtn && navigator.share) shareBtn.hidden = false;

  function shareReceipt() {
    var r = state.receipt;
    if (!r || !navigator.share) return;
    var text =
      "શ્રી મેવાડા સુથાર સમાજ વેલફેર ટ્રસ્ટ, પાલનપુર — ડિજિટલ રસીદ\n" +
      "રસીદ નં. " + r.receiptNo + "\n" +
      "સભાસદ નં. " + memberNoLabel(state.member.memberNo) + " · " + state.member.name + "\n" +
      "મૃત્યુ સહાય ફાળો, " + state.due.notice.period + ": " + rupees(r.amount) + " ભરાઈ ગયું (Paid)\n" +
      "Transaction: " + r.txnId;
    // CRM: once receipts can be opened by number (crm.getReceipt), add  url: "<portal>/pay-online.html?receipt=" + r.receiptNo + "#step-5"
    navigator.share({ title: "Digital receipt " + r.receiptNo, text: text }).catch(function () { /* the member closed the share sheet */ });
  }

  /* ----------------------------------------------------------------
     Buttons that move between steps, and the other actions
  ----------------------------------------------------------------- */
  document.addEventListener("click", function (e) {
    var goBtn = e.target.closest("[data-go]");
    if (goBtn) {
      if (goBtn.disabled) return;
      go(parseInt(goBtn.getAttribute("data-go"), 10));
      return;
    }
    var actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;
    var action = actionBtn.getAttribute("data-action");
    if (action === "details-ok") detailsContinue();
    else if (action === "pay") pay();
    else if (action === "print") window.print();
    else if (action === "share") shareReceipt();
  });

  /* ----------------------------------------------------------------
     Text size (A / A+ / A++), remembered on this device
  ----------------------------------------------------------------- */
  var SIZE_KEY = "mwt-pay-text-size";

  function applySize(size) {
    var root = document.documentElement;
    root.classList.toggle("pf-size-lg", size === "lg");
    root.classList.toggle("pf-size-xl", size === "xl");
    $all("[data-size]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-size") === size));
    });
  }

  $all("[data-size]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var size = btn.getAttribute("data-size");
      applySize(size);
      try { localStorage.setItem(SIZE_KEY, size); } catch (err) { /* private mode: size just isn't remembered */ }
    });
  });

  /* ----------------------------------------------------------------
     Start
  ----------------------------------------------------------------- */
  bindAll("tips")[0].innerHTML = TIPS.slice(1).map(function (list, i) {
    return '<ul class="pf-tips is-off" aria-hidden="true" data-tips-step="' + (i + 1) + '">' + list.map(function (t) {
      return '<li><span><span lang="gu">' + t[0] + "</span><small>" + t[1] + "</small></span></li>";
    }).join("") + "</ul>";
  }).join("");

  var savedSize = null;
  try { savedSize = localStorage.getItem(SIZE_KEY); } catch (err) { /* ignore */ }
  applySize(savedSize === "lg" || savedSize === "xl" ? savedSize : "md");

  // After a real gateway payment the CRM returns here with ?receipt=…
  var receiptNo = new URLSearchParams(location.search).get("receipt");
  var restore = receiptNo ? crm.getReceipt(receiptNo) : Promise.resolve(null);

  restore.then(function (found) {
    if (found) {
      state.member = found.member;
      state.due = found.due;
      state.receipt = found.receipt;
    }
  }, function () { /* fall through to step 1 */ }).then(function () {
    var wanted = stepFromHash();
    var n = allowedStep(wanted);
    if (location.hash && n !== wanted) history.replaceState(null, "", "#step-" + n);
    show(n, false);
  });
})();
