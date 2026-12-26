(function () {
  "use strict";

  var t = function (key, vars) { return window.I18N ? window.I18N.t(key, vars) : key; };
  var lang = function () { return window.I18N ? window.I18N.lang : "en"; };
  var loc = function (value) {
    return value && typeof value === "object" ? (value[lang()] || value.en || "") : value;
  };
  var TYPE_LABELS = { invoice: "r.typeInvoice", "vat-invoice": "r.typeVatInvoice", waybill: "r.typeWaybill", act: "r.typeAct", upd: "r.typeUpd" };
  var typeLabel = function (type) { return TYPE_LABELS[type] ? t(TYPE_LABELS[type]) : type; };
  var moneyFormat = function () {
    return new Intl.NumberFormat(lang() === "ru" ? "ru-RU" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  var documents = [
    {
      id: "sf-284", status: "review", manualChecked: false,
      fileName: { en: "SF-284_Mayak.pdf", ru: "СФ-284_Маяк.pdf" },
      data: { type: "vat-invoice", number: { en: "SF-284", ru: "СФ-284" }, date: "2026-12-02", supplier: { en: "Mayak Snab LLC", ru: "ООО «Маяк Снаб»" }, inn: "7712345678", kpp: "771201001", base: "17200.00", rate: "22", vat: "3200.00", total: "20400.00" },
      source: { type: "vat-invoice", number: { en: "SF-284", ru: "СФ-284" }, date: "2026-12-02", supplier: { en: "Mayak Snab LLC", ru: "ООО «Маяк Снаб»" }, inn: "7712345678", kpp: "771201001", base: 17200, rate: 22, vat: 3200, total: 20400 },
      items: [
        { name: { en: "Storage services", ru: "Услуги хранения" }, unit: { en: "mo.", ru: "мес." }, quantity: 10, price: 1400 },
        { name: { en: "Delivery", ru: "Доставка" }, unit: { en: "service", ru: "усл." }, quantity: 1, price: 3200 }
      ]
    },
    {
      id: "act-109", status: "review", manualChecked: false,
      fileName: { en: "Act-109_Vector.pdf", ru: "Акт-109_Вектор.pdf" },
      data: { type: "act", number: { en: "ACT-109", ru: "АКТ-109" }, date: "2026-12-01", supplier: { en: "Vector LLC", ru: "ООО «Вектор»" }, inn: "7708123456", kpp: "770801001", base: "38000.00", rate: "22", vat: "8360.00", total: "46360.00" },
      source: { type: "act", number: { en: "ACT-109", ru: "АКТ-109" }, date: "2026-12-01", supplier: { en: "Vector LLC", ru: "ООО «Вектор»" }, inn: "7708123456", kpp: "770801001", base: 38000, rate: 22, vat: 8360, total: 46360 },
      items: [{ name: { en: "Accounting support", ru: "Бухгалтерское сопровождение" }, unit: { en: "mo.", ru: "мес." }, quantity: 1, price: 38000 }]
    },
    {
      id: "upd-842", status: "approved", manualChecked: true,
      fileName: { en: "UTD-842_Sever.pdf", ru: "УПД-842_Север.pdf" },
      data: { type: "upd", number: "19/842", date: "2026-11-30", supplier: { en: "Sever LLC", ru: "ООО «Север»" }, inn: "7805123456", kpp: "780501001", base: "24800.00", rate: "22", vat: "5456.00", total: "30256.00" },
      source: { type: "upd", number: "19/842", date: "2026-11-30", supplier: { en: "Sever LLC", ru: "ООО «Север»" }, inn: "7805123456", kpp: "780501001", base: 24800, rate: 22, vat: 5456, total: 30256 },
      items: [{ name: { en: "Components", ru: "Комплектующие" }, unit: { en: "set", ru: "компл." }, quantity: 4, price: 6200 }]
    },
    {
      id: "waybill-771", status: "approved", manualChecked: true,
      fileName: { en: "WB-771_Logistika.pdf", ru: "ТН-771_Логистика.pdf" },
      data: { type: "waybill", number: { en: "WB-771", ru: "ТН-771" }, date: "2026-11-28", supplier: { en: "Logistika Plus LLC", ru: "ООО «Логистика Плюс»" }, inn: "7725123456", kpp: "772501001", base: "12500.00", rate: "22", vat: "2750.00", total: "15250.00" },
      source: { type: "waybill", number: { en: "WB-771", ru: "ТН-771" }, date: "2026-11-28", supplier: { en: "Logistika Plus LLC", ru: "ООО «Логистика Плюс»" }, inn: "7725123456", kpp: "772501001", base: 12500, rate: 22, vat: 2750, total: 15250 },
      items: [{ name: { en: "Picking and delivery", ru: "Комплектация и доставка" }, unit: { en: "service", ru: "усл." }, quantity: 1, price: 12500 }]
    },
    {
      id: "invoice-399", status: "review", manualChecked: false,
      fileName: { en: "Invoice-399_Volna.pdf", ru: "Счёт-399_Волна.pdf" },
      data: { type: "invoice", number: "399", date: "2026-11-27", supplier: { en: "Volna LLC", ru: "ООО «Волна»" }, inn: "", kpp: "770401001", base: "9800.00", rate: "22", vat: "2156.00", total: "11956.00" },
      source: { type: "invoice", number: "399", date: "2026-11-27", supplier: { en: "Volna LLC", ru: "ООО «Волна»" }, inn: "", kpp: "770401001", base: 9800, rate: 22, vat: 2156, total: 11956 },
      items: [{ name: { en: "Office supplies", ru: "Офисные материалы" }, unit: { en: "set", ru: "компл." }, quantity: 1, price: 9800 }]
    },
    {
      id: "act-056", status: "approved", manualChecked: true,
      fileName: { en: "Act-56_Mayak.pdf", ru: "Акт-56_Маяк.pdf" },
      data: { type: "act", number: { en: "ACT-56", ru: "АКТ-56" }, date: "2026-11-26", supplier: { en: "Mayak Snab LLC", ru: "ООО «Маяк Снаб»" }, inn: "7712345678", kpp: "771201001", base: "35000.00", rate: "22", vat: "7700.00", total: "42700.00" },
      source: { type: "act", number: { en: "ACT-56", ru: "АКТ-56" }, date: "2026-11-26", supplier: { en: "Mayak Snab LLC", ru: "ООО «Маяк Снаб»" }, inn: "7712345678", kpp: "771201001", base: 35000, rate: 22, vat: 7700, total: 42700 },
      items: [{ name: { en: "Maintenance", ru: "Техническое обслуживание" }, unit: { en: "mo.", ru: "мес." }, quantity: 1, price: 35000 }]
    }
  ];
  /* Editable fields hold plain strings; localized defaults are resolved for the
     current language and re-resolved on switch unless the user edited them. */
  documents.forEach(function (doc) {
    ["number", "supplier"].forEach(function (field) {
      if (doc.data[field] && typeof doc.data[field] === "object") {
        doc.data[field + "Default"] = doc.data[field];
        doc.data[field] = loc(doc.data[field]);
      }
    });
  });

  var selectedId = documents[0].id;
  var activeFilter = "all";
  var uploadSequence = 0;
  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
  var escapeHtml = function (value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  };
  var numberValue = function (value) {
    if (value === "" || value == null) return NaN;
    return Number(String(value).replace(/\s/g, "").replace(",", "."));
  };
  var money = function (value) {
    return Number.isFinite(Number(value)) ? moneyFormat().format(Number(value)) : "—";
  };
  var moneyDifference = function (value, expected) {
    return Math.round((value - expected) * 100) / 100;
  };
  var dateText = function (value) {
    if (!value) return "—";
    var parts = value.split("-");
    return parts.length === 3 ? parts[2] + "." + parts[1] + "." + parts[0] : value;
  };
  var selectedDocument = function () {
    return documents.find(function (item) { return item.id === selectedId; }) || documents[0];
  };
  var toastTimer;
  window.toast = function (message) {
    var toast = $(".toast");
    if (!toast) return;
    $("[data-toast-msg]", toast).textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("is-visible"); }, 2800);
  };

  function getReviewState(doc) {
    var data = doc.data;
    var base = numberValue(data.base);
    var vat = numberValue(data.vat);
    var total = numberValue(data.total);
    var rate = numberValue(data.rate);
    var amountsPresent = [base, vat, total, rate].every(Number.isFinite) && base >= 0 && vat >= 0 && total >= 0;
    var expectedVat = amountsPresent ? Math.round(base * rate) / 100 : NaN;
    var sumDifference = amountsPresent ? moneyDifference(base + vat, total) : NaN;
    var vatDifference = amountsPresent ? moneyDifference(vat, expectedVat) : NaN;
    var innDigits = String(data.inn || "").trim();
    var innValid = /^\d{10}(?:\d{2})?$/.test(innDigits);
    var requiredValid = Boolean(data.type && data.number.trim() && data.date && data.supplier.trim());
    var sumValid = amountsPresent && Math.abs(sumDifference) < 0.01;
    var vatValid = amountsPresent && Math.abs(vatDifference) < 0.01;
    var valid = requiredValid && innValid && sumValid && vatValid && doc.manualChecked;
    return {
      valid: valid,
      amountsPresent: amountsPresent,
      expectedVat: expectedVat,
      sumDifference: sumDifference,
      vatDifference: vatDifference,
      requiredValid: requiredValid,
      innValid: innValid,
      sumValid: sumValid,
      vatValid: vatValid
    };
  }

  function statusMarkup(doc) {
    if (doc.status === "approved") {
      return '<span class="doc-status is-approved"><svg class="icon" aria-hidden="true"><use href="#i-check-circle"></use></svg>' + t("d.statusApproved") + '</span>';
    }
    return '<span class="doc-status is-review"><svg class="icon" aria-hidden="true"><use href="#i-alert"></use></svg>' + (doc.localFile ? t("d.statusFill") : t("d.statusReview")) + '</span>';
  }

  function updateCounts() {
    var reviewCount = documents.filter(function (doc) { return doc.status !== "approved"; }).length;
    var approvedCount = documents.filter(function (doc) { return doc.status === "approved"; }).length;
    $("#queue-meta").textContent = t("d.queueMeta", { total: documents.length, review: reviewCount });
    $("#nav-review-count").textContent = String(reviewCount);
    $("#nav-export-count").textContent = String(approvedCount);
    $("#ready-count").textContent = String(approvedCount);
    $("#filter-all-count").textContent = String(documents.length);
    $("#filter-review-count").textContent = String(reviewCount);
    $("#filter-approved-count").textContent = String(approvedCount);
    $("#export-count").textContent = t(approvedCount === 1 ? "d.exportCountOne" : approvedCount > 1 && approvedCount < 5 ? "d.exportCountFew" : "d.exportCountMany", { n: approvedCount });
    $("#export-top").disabled = approvedCount === 0;
    $("#export-bottom").disabled = approvedCount === 0;
  }

  function renderQueue() {
    var list = $("#queue-list");
    var visible = documents.filter(function (doc) {
      return activeFilter === "all" || (activeFilter === "review" && doc.status !== "approved") || (activeFilter === "approved" && doc.status === "approved");
    });
    if (!visible.length) {
      list.innerHTML = '<li class="queue-empty">' + t("d.queueEmpty") + '</li>';
      return;
    }
    list.innerHTML = visible.map(function (doc) {
      var isSelected = doc.id === selectedId;
      var label = doc.data.type ? (doc.data.type === "upd" && lang() === "en" ? "UTD" : typeLabel(doc.data.type)) : t("d.newDoc");
      var number = doc.data.number ? t("d.numberPrefix") + doc.data.number : t("d.noNumber");
      var date = doc.data.date ? dateText(doc.data.date) : t("d.noDate");
      var amount = doc.data.total ? money(numberValue(doc.data.total)) + " ₽" : "—";
      return '<li><button class="doc-row" type="button" data-doc-id="' + escapeHtml(doc.id) + '" aria-current="' + String(isSelected) + '">' +
        '<span class="doc-row-top"><span class="doc-kind">' + escapeHtml(label) + '</span>' + statusMarkup(doc) + '</span>' +
        '<strong class="doc-vendor">' + escapeHtml(doc.data.supplier || loc(doc.fileName) || t("d.newDoc")) + '</strong>' +
        '<span class="doc-row-bottom"><span class="doc-meta">' + escapeHtml(number) + ' · ' + escapeHtml(date) + '</span><span class="doc-total">' + escapeHtml(amount) + '</span></span>' +
        '</button></li>';
    }).join("");
  }

  function renderPreview(doc) {
    var stage = $("#document-preview");
    $("#source-caption").textContent = loc(doc.fileName) + " · " + (doc.localFile ? t("d.localFile") : t("d.trainingSample"));
    $("#source-tag").textContent = doc.localFile ? t("d.tagLocal") : t("d.tagSample");
    if (doc.localFile && doc.localUrl) {
      var fileView = document.createElement("div");
      fileView.className = "uploaded-file";
      if (doc.localFile.type === "application/pdf") {
        var frame = document.createElement("iframe");
        frame.src = doc.localUrl;
        frame.title = t("d.frameTitle") + doc.fileName;
        fileView.appendChild(frame);
      } else if (doc.localFile.type.indexOf("image/") === 0) {
        var image = document.createElement("img");
        image.src = doc.localUrl;
        image.alt = t("d.imgAlt") + doc.fileName;
        fileView.appendChild(image);
      } else {
        var fileIcon = document.createElement("span");
        fileIcon.className = "file-icon";
        fileIcon.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg>';
        fileView.appendChild(fileIcon);
      }
      var note = document.createElement("p");
      note.textContent = t("d.localNote");
      fileView.appendChild(note);
      stage.replaceChildren(fileView);
      return;
    }

    var source = doc.source;
    var rows = (doc.items || []).map(function (item, index) {
      var amount = item.quantity * item.price;
      return "<tr><td>" + (index + 1) + "</td><td>" + escapeHtml(loc(item.name)) + "</td><td>" + escapeHtml(loc(item.unit)) +
        "</td><td>" + escapeHtml(item.quantity) + "</td><td>" + money(item.price) + "</td><td>" + money(amount) + "</td></tr>";
    }).join("");
    if (!rows) rows = '<tr><td colspan="6">' + t("d.noItems") + '</td></tr>';
    stage.innerHTML = '<article class="invoice-paper" aria-label="' + t("d.paperAria") + '">' +
      '<div class="paper-top"><strong class="paper-brand">' + t("d.paperBrand") + '</strong><span class="paper-stamp">' + t("d.paperStamp") + '</span></div>' +
      '<h3 class="paper-title">' + escapeHtml(typeLabel(source.type)) + ' ' + t("d.numberPrefix") + escapeHtml(loc(source.number) || "—") + '</h3>' +
      '<p class="paper-subtitle">' + t("d.paperFrom") + escapeHtml(dateText(source.date)) + '</p>' +
      '<div class="paper-party"><div><span>' + t("d.paperSupplier") + '</span><strong>' + escapeHtml(loc(source.supplier) || t("d.paperNotSet")) + '</strong></div>' +
      '<div><span>' + t("d.paperInnKpp") + '</span><strong>' + escapeHtml(source.inn || "—") + ' / ' + escapeHtml(source.kpp || "—") + '</strong></div>' +
      '<div><span>' + t("d.paperBuyer") + '</span><strong>' + t("d.paperBuyerName") + '</strong></div><div><span>' + t("d.paperCurrency") + '</span><strong>' + t("d.paperCurrencyName") + '</strong></div></div>' +
      '<table class="paper-table"><thead><tr><th>' + t("d.numberPrefix").trim() + '</th><th>' + t("d.colName") + '</th><th>' + t("d.colUnit") + '</th><th>' + t("d.colQty") + '</th><th>' + t("d.colPrice") + '</th><th>' + t("d.colAmount") + '</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="paper-totals"><div class="paper-total-row"><span>' + t("d.paperBase") + '</span><strong>' + money(source.base) + ' ₽</strong></div>' +
      '<div class="paper-total-row"><span>' + t("d.paperVat") + ' ' + escapeHtml(source.rate) + '%</span><strong>' + money(source.vat) + ' ₽</strong></div>' +
      '<div class="paper-total-row paper-total-final"><span>' + t("d.paperTotal") + '</span><strong>' + money(source.total) + ' ₽</strong></div></div>' +
      '<div class="paper-signature"><span>' + t("d.paperDirector") + '</span><span>' + t("d.paperAccountant") + '</span></div>' +
      '<p class="paper-foot">' + t("d.paperFoot") + '</p></article>';
  }

  function setFieldError(id, invalid) {
    var field = $("#" + id);
    if (!field) return;
    field.setAttribute("aria-invalid", String(Boolean(invalid)));
  }

  function renderChecks() {
    var doc = selectedDocument();
    var state = getReviewState(doc);
    var base = numberValue(doc.data.base);
    var rate = numberValue(doc.data.rate);
    var rows = [
      { ok: state.requiredValid, text: t(state.requiredValid ? "d.checkRequiredOk" : "d.checkRequiredBad") },
      { ok: state.innValid, text: state.innValid ? t("d.checkInnOk", { n: String(doc.data.inn).trim().length }) : t("d.checkInnBad") },
      { ok: state.sumValid, text: state.sumValid ? t("d.checkSumOk") : state.amountsPresent ? t("d.checkSumBad", { diff: money(Math.abs(state.sumDifference)) }) : t("d.checkSumEmpty") },
      { ok: state.vatValid, text: state.vatValid ? t("d.checkVatOk", { rate: rate }) : state.amountsPresent ? t("d.checkVatBad", { rate: rate, expected: money(state.expectedVat), actual: money(numberValue(doc.data.vat)) }) : t("d.checkVatEmpty") },
      { ok: doc.manualChecked, text: t(doc.manualChecked ? "d.checkManualOk" : "d.checkManualBad") }
    ];
    $("#checks-list").innerHTML = rows.map(function (row) {
      var icon = row.ok ? "i-check-circle" : "i-alert";
      return '<li class="validation-item ' + (row.ok ? "is-ok" : "is-warning") + '"><svg class="icon" aria-hidden="true"><use href="#' + icon + '"></use></svg><span>' + escapeHtml(row.text) + '</span></li>';
    }).join("");

    setFieldError("field-number", !doc.data.number.trim());
    setFieldError("field-date", !doc.data.date);
    setFieldError("field-supplier", !doc.data.supplier.trim());
    setFieldError("field-inn", !state.innValid);
    setFieldError("field-base", !Number.isFinite(base) || base < 0);
    setFieldError("field-vat", !Number.isFinite(numberValue(doc.data.vat)) || numberValue(doc.data.vat) < 0 || !state.vatValid);
    setFieldError("field-total", !Number.isFinite(numberValue(doc.data.total)) || numberValue(doc.data.total) < 0 || !state.sumValid);

    var issueCount = rows.filter(function (row) { return !row.ok; }).length;
    $("#check-summary").textContent = doc.status === "approved" ? t("d.summaryApproved") : issueCount ? t("d.summaryIssues", { n: issueCount }) : t("d.summaryReady");
    $("#approve-button").disabled = !state.valid || doc.status === "approved";
    $("#manual-check").checked = doc.manualChecked;
    $("#approval-hint").textContent = doc.status === "approved"
      ? t("d.hintApproved")
      : state.valid ? t("d.hintValid") : t("d.hintInvalid");
  }

  function renderForm() {
    var doc = selectedDocument();
    var fields = ["type", "number", "date", "supplier", "inn", "kpp", "base", "rate", "vat", "total"];
    fields.forEach(function (name) {
      var field = $('[data-field="' + name + '"]');
      if (field) field.value = doc.data[name] == null ? "" : doc.data[name];
    });
    renderChecks();
  }

  function renderAll() {
    renderQueue();
    renderPreview(selectedDocument());
    renderForm();
    updateCounts();
  }

  function selectDocument(id) {
    if (!documents.some(function (doc) { return doc.id === id; })) return;
    selectedId = id;
    renderAll();
  }

  function nextPending() {
    var pending = documents.filter(function (doc) { return doc.status !== "approved"; });
    if (!pending.length) {
      window.toast(t("d.toastAllDone"));
      return;
    }
    var index = pending.findIndex(function (doc) { return doc.id === selectedId; });
    var next = pending[(index + 1 + pending.length) % pending.length];
    selectDocument(next.id);
  }

  function csvCell(value) {
    return '"' + String(value == null ? "" : value).replace(/"/g, '""') + '"';
  }
  function csvMoney(value) {
    var numeric = numberValue(value);
    return Number.isFinite(numeric) ? numeric.toFixed(2).replace(".", ",") : "";
  }
  function exportCsv() {
    var approved = documents.filter(function (doc) { return doc.status === "approved"; });
    if (!approved.length) {
      window.toast(t("d.toastExportEmpty"));
      return;
    }
    var rows = [[
      t("d.csvType"), t("d.csvNumber"), t("d.csvDate"), t("d.csvSupplier"), t("d.csvInn"), t("d.csvKpp"),
      t("d.csvBase"), t("d.csvRate"), t("d.csvVat"), t("d.csvTotal"), t("d.csvCurrency")
    ]];
    approved.forEach(function (doc) {
      var item = doc.data;
      rows.push([typeLabel(item.type), item.number, dateText(item.date), item.supplier, item.inn, item.kpp,
        csvMoney(item.base), item.rate, csvMoney(item.vat), csvMoney(item.total), "RUB"]);
    });
    var csv = "\uFEFF" + rows.map(function (row) { return row.map(csvCell).join(";"); }).join("\r\n");
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "adil-pervichka-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    window.toast(t("d.toastExported", { n: approved.length }));
  }

  function addLocalFiles(fileList) {
    Array.prototype.slice.call(fileList).forEach(function (file) {
      uploadSequence += 1;
      var id = "local-" + Date.now() + "-" + uploadSequence;
      documents.unshift({
        id: id,
        status: "review",
        manualChecked: false,
        localFile: file,
        localUrl: URL.createObjectURL(file),
        fileName: file.name,
        data: { type: "invoice", number: "", date: "", supplier: "", inn: "", kpp: "", base: "", rate: "22", vat: "", total: "" },
        source: null,
        items: []
      });
      selectedId = id;
    });
    activeFilter = "all";
    $$(".filter-chip").forEach(function (button) { button.setAttribute("aria-pressed", String(button.dataset.filter === "all")); });
    renderAll();
    window.toast(t("d.toastLocal"));
  }

  document.addEventListener("click", function (event) {
    var row = event.target.closest("[data-doc-id]");
    if (row) {
      selectDocument(row.getAttribute("data-doc-id"));
      return;
    }
    var filter = event.target.closest("[data-filter]");
    if (filter) {
      activeFilter = filter.dataset.filter;
      $$(".filter-chip").forEach(function (button) { button.setAttribute("aria-pressed", String(button === filter)); });
      renderQueue();
      return;
    }
    var nav = event.target.closest(".nav-item");
    if (nav) {
      $$(".nav-item").forEach(function (item) { item.removeAttribute("aria-current"); });
      nav.setAttribute("aria-current", "page");
      $("#sidebar").classList.remove("is-open");
      $(".backdrop").classList.remove("is-open");
      $(".menu-btn").setAttribute("aria-expanded", "false");
      return;
    }
    if (event.target.closest(".menu-btn")) {
      var open = !$("#sidebar").classList.contains("is-open");
      $("#sidebar").classList.toggle("is-open", open);
      $(".backdrop").classList.toggle("is-open", open);
      $(".menu-btn").setAttribute("aria-expanded", String(open));
      return;
    }
    if (event.target.closest(".backdrop")) {
      $("#sidebar").classList.remove("is-open");
      $(".backdrop").classList.remove("is-open");
      $(".menu-btn").setAttribute("aria-expanded", "false");
      return;
    }
    if (event.target.closest("#next-review, #next-button")) {
      nextPending();
      return;
    }
    if (event.target.closest("#approve-button")) {
      var doc = selectedDocument();
      var state = getReviewState(doc);
      if (!state.valid || doc.status === "approved") return;
      doc.status = "approved";
      activeFilter = "all";
      $$(".filter-chip").forEach(function (button) { button.setAttribute("aria-pressed", String(button.dataset.filter === "all")); });
      renderAll();
      var pending = documents.find(function (item) { return item.status !== "approved"; });
      if (pending) selectDocument(pending.id);
      else window.toast(t("d.toastAllReady"));
      return;
    }
    if (event.target.closest("#export-top, #export-bottom")) {
      exportCsv();
      return;
    }
    if (event.target.closest("#upload-button")) {
      $("#file-input").click();
    }
  });

  document.addEventListener("input", function (event) {
    var field = event.target.closest("[data-field]");
    if (!field) return;
    var doc = selectedDocument();
    doc.data[field.dataset.field] = field.value;
    if (doc.status === "approved") doc.status = "review";
    doc.manualChecked = false;
    $("#manual-check").checked = false;
    renderChecks();
    renderQueue();
    updateCounts();
  });
  document.addEventListener("change", function (event) {
    if (event.target.id === "manual-check") {
      var doc = selectedDocument();
      doc.manualChecked = event.target.checked;
      if (!event.target.checked && doc.status === "approved") doc.status = "review";
      renderChecks();
      renderQueue();
      updateCounts();
      return;
    }
    if (event.target.id === "file-input" && event.target.files.length) {
      addLocalFiles(event.target.files);
      event.target.value = "";
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      $("#sidebar").classList.remove("is-open");
      $(".backdrop").classList.remove("is-open");
      $(".menu-btn").setAttribute("aria-expanded", "false");
    }
  });
  window.addEventListener("beforeunload", function () {
    documents.forEach(function (doc) { if (doc.localUrl) URL.revokeObjectURL(doc.localUrl); });
  });

  document.addEventListener("langchange", function () {
    documents.forEach(function (doc) {
      ["number", "supplier"].forEach(function (field) {
        var def = doc.data[field + "Default"];
        if (def && (doc.data[field] === def.en || doc.data[field] === def.ru)) {
          doc.data[field] = loc(def);
        }
      });
    });
    renderAll();
  });

  renderAll();
}());
