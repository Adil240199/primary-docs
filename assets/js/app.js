(function () {
  "use strict";

  var moneyFormat = new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var documents = [
    {
      id: "sf-284", status: "review", manualChecked: false, fileName: "СФ-284_Маяк.pdf",
      data: { type: "Счёт-фактура", number: "СФ-284", date: "2026-12-02", supplier: "ООО «Маяк Снаб»", inn: "7712345678", kpp: "771201001", base: "17200.00", rate: "22", vat: "3200.00", total: "20400.00" },
      source: { type: "Счёт-фактура", number: "СФ-284", date: "2026-12-02", supplier: "ООО «Маяк Снаб»", inn: "7712345678", kpp: "771201001", base: 17200, rate: 22, vat: 3200, total: 20400 },
      items: [{ name: "Услуги хранения", unit: "мес.", quantity: 10, price: 1400 }, { name: "Доставка", unit: "усл.", quantity: 1, price: 3200 }]
    },
    {
      id: "act-109", status: "review", manualChecked: false, fileName: "Акт-109_Вектор.pdf",
      data: { type: "Акт", number: "АКТ-109", date: "2026-12-01", supplier: "ООО «Вектор»", inn: "7708123456", kpp: "770801001", base: "38000.00", rate: "22", vat: "8360.00", total: "46360.00" },
      source: { type: "Акт", number: "АКТ-109", date: "2026-12-01", supplier: "ООО «Вектор»", inn: "7708123456", kpp: "770801001", base: 38000, rate: 22, vat: 8360, total: 46360 },
      items: [{ name: "Бухгалтерское сопровождение", unit: "мес.", quantity: 1, price: 38000 }]
    },
    {
      id: "upd-842", status: "approved", manualChecked: true, fileName: "УПД-842_Север.pdf",
      data: { type: "УПД", number: "19/842", date: "2026-11-30", supplier: "ООО «Север»", inn: "7805123456", kpp: "780501001", base: "24800.00", rate: "22", vat: "5456.00", total: "30256.00" },
      source: { type: "УПД", number: "19/842", date: "2026-11-30", supplier: "ООО «Север»", inn: "7805123456", kpp: "780501001", base: 24800, rate: 22, vat: 5456, total: 30256 },
      items: [{ name: "Комплектующие", unit: "компл.", quantity: 4, price: 6200 }]
    },
    {
      id: "waybill-771", status: "approved", manualChecked: true, fileName: "ТН-771_Логистика.pdf",
      data: { type: "Накладная", number: "ТН-771", date: "2026-11-28", supplier: "ООО «Логистика Плюс»", inn: "7725123456", kpp: "772501001", base: "12500.00", rate: "22", vat: "2750.00", total: "15250.00" },
      source: { type: "Накладная", number: "ТН-771", date: "2026-11-28", supplier: "ООО «Логистика Плюс»", inn: "7725123456", kpp: "772501001", base: 12500, rate: 22, vat: 2750, total: 15250 },
      items: [{ name: "Комплектация и доставка", unit: "усл.", quantity: 1, price: 12500 }]
    },
    {
      id: "invoice-399", status: "review", manualChecked: false, fileName: "Счёт-399_Волна.pdf",
      data: { type: "Счёт", number: "399", date: "2026-11-27", supplier: "ООО «Волна»", inn: "", kpp: "770401001", base: "9800.00", rate: "22", vat: "2156.00", total: "11956.00" },
      source: { type: "Счёт", number: "399", date: "2026-11-27", supplier: "ООО «Волна»", inn: "", kpp: "770401001", base: 9800, rate: 22, vat: 2156, total: 11956 },
      items: [{ name: "Офисные материалы", unit: "компл.", quantity: 1, price: 9800 }]
    },
    {
      id: "act-056", status: "approved", manualChecked: true, fileName: "Акт-56_Маяк.pdf",
      data: { type: "Акт", number: "АКТ-56", date: "2026-11-26", supplier: "ООО «Маяк Снаб»", inn: "7712345678", kpp: "771201001", base: "35000.00", rate: "22", vat: "7700.00", total: "42700.00" },
      source: { type: "Акт", number: "АКТ-56", date: "2026-11-26", supplier: "ООО «Маяк Снаб»", inn: "7712345678", kpp: "771201001", base: 35000, rate: 22, vat: 7700, total: 42700 },
      items: [{ name: "Техническое обслуживание", unit: "мес.", quantity: 1, price: 35000 }]
    }
  ];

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
    return Number.isFinite(Number(value)) ? moneyFormat.format(Number(value)) : "—";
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
      return '<span class="doc-status is-approved"><svg class="icon" aria-hidden="true"><use href="#i-check-circle"></use></svg>Подтверждён</span>';
    }
    return '<span class="doc-status is-review"><svg class="icon" aria-hidden="true"><use href="#i-alert"></use></svg>' + (doc.localFile ? "Заполнить" : "Проверить") + '</span>';
  }

  function updateCounts() {
    var reviewCount = documents.filter(function (doc) { return doc.status !== "approved"; }).length;
    var approvedCount = documents.filter(function (doc) { return doc.status === "approved"; }).length;
    $("#queue-meta").textContent = documents.length + " документов · " + reviewCount + " требуют проверки";
    $("#nav-review-count").textContent = String(reviewCount);
    $("#nav-export-count").textContent = String(approvedCount);
    $("#ready-count").textContent = String(approvedCount);
    $("#filter-all-count").textContent = String(documents.length);
    $("#filter-review-count").textContent = String(reviewCount);
    $("#filter-approved-count").textContent = String(approvedCount);
    $("#export-count").textContent = approvedCount + (approvedCount === 1 ? " документ" : approvedCount > 1 && approvedCount < 5 ? " документа" : " документов");
    $("#export-top").disabled = approvedCount === 0;
    $("#export-bottom").disabled = approvedCount === 0;
  }

  function renderQueue() {
    var list = $("#queue-list");
    var visible = documents.filter(function (doc) {
      return activeFilter === "all" || (activeFilter === "review" && doc.status !== "approved") || (activeFilter === "approved" && doc.status === "approved");
    });
    if (!visible.length) {
      list.innerHTML = '<li class="queue-empty">В этой очереди пока нет документов.</li>';
      return;
    }
    list.innerHTML = visible.map(function (doc) {
      var isSelected = doc.id === selectedId;
      var label = doc.data.type || "Новый документ";
      var number = doc.data.number ? "№ " + doc.data.number : "Номер не указан";
      var date = doc.data.date ? dateText(doc.data.date) : "Дата не указана";
      var amount = doc.data.total ? money(numberValue(doc.data.total)) + " ₽" : "—";
      return '<li><button class="doc-row" type="button" data-doc-id="' + escapeHtml(doc.id) + '" aria-current="' + String(isSelected) + '">' +
        '<span class="doc-row-top"><span class="doc-kind">' + escapeHtml(label) + '</span>' + statusMarkup(doc) + '</span>' +
        '<strong class="doc-vendor">' + escapeHtml(doc.data.supplier || doc.fileName || "Новый документ") + '</strong>' +
        '<span class="doc-row-bottom"><span class="doc-meta">' + escapeHtml(number) + ' · ' + escapeHtml(date) + '</span><span class="doc-total">' + escapeHtml(amount) + '</span></span>' +
        '</button></li>';
    }).join("");
  }

  function renderPreview(doc) {
    var stage = $("#document-preview");
    $("#source-caption").textContent = doc.localFile ? doc.fileName + " · локальный файл" : doc.fileName + " · учебный образец";
    $("#source-tag").textContent = doc.localFile ? "ЛОКАЛЬНЫЙ ФАЙЛ" : "ОБРАЗЕЦ";
    if (doc.localFile && doc.localUrl) {
      var fileView = document.createElement("div");
      fileView.className = "uploaded-file";
      if (doc.localFile.type === "application/pdf") {
        var frame = document.createElement("iframe");
        frame.src = doc.localUrl;
        frame.title = "Локальный просмотр " + doc.fileName;
        fileView.appendChild(frame);
      } else if (doc.localFile.type.indexOf("image/") === 0) {
        var image = document.createElement("img");
        image.src = doc.localUrl;
        image.alt = "Загруженное изображение " + doc.fileName;
        fileView.appendChild(image);
      } else {
        var fileIcon = document.createElement("span");
        fileIcon.className = "file-icon";
        fileIcon.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg>';
        fileView.appendChild(fileIcon);
      }
      var note = document.createElement("p");
      note.textContent = "Файл открыт только в этой вкладке. OCR не подключён, заполните поля вручную.";
      fileView.appendChild(note);
      stage.replaceChildren(fileView);
      return;
    }

    var source = doc.source;
    var rows = (doc.items || []).map(function (item, index) {
      var amount = item.quantity * item.price;
      return "<tr><td>" + (index + 1) + "</td><td>" + escapeHtml(item.name) + "</td><td>" + escapeHtml(item.unit) +
        "</td><td>" + escapeHtml(item.quantity) + "</td><td>" + money(item.price) + "</td><td>" + money(amount) + "</td></tr>";
    }).join("");
    if (!rows) rows = '<tr><td colspan="6">Позиции не распознаны</td></tr>';
    stage.innerHTML = '<article class="invoice-paper" aria-label="Учебный оригинал документа">' +
      '<div class="paper-top"><strong class="paper-brand">ADIL · УЧЕБНЫЙ ОБРАЗЕЦ</strong><span class="paper-stamp">ДЕМО</span></div>' +
      '<h3 class="paper-title">' + escapeHtml(source.type) + ' № ' + escapeHtml(source.number || "—") + '</h3>' +
      '<p class="paper-subtitle">от ' + escapeHtml(dateText(source.date)) + '</p>' +
      '<div class="paper-party"><div><span>Поставщик</span><strong>' + escapeHtml(source.supplier || "Не указан") + '</strong></div>' +
      '<div><span>ИНН / КПП</span><strong>' + escapeHtml(source.inn || "—") + ' / ' + escapeHtml(source.kpp || "—") + '</strong></div>' +
      '<div><span>Покупатель</span><strong>ООО «Бюро Пример»</strong></div><div><span>Валюта</span><strong>Российский рубль</strong></div></div>' +
      '<table class="paper-table"><thead><tr><th>№</th><th>Наименование</th><th>Ед.</th><th>Кол.</th><th>Цена</th><th>Сумма</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="paper-totals"><div class="paper-total-row"><span>Без НДС</span><strong>' + money(source.base) + ' ₽</strong></div>' +
      '<div class="paper-total-row"><span>НДС ' + escapeHtml(source.rate) + '%</span><strong>' + money(source.vat) + ' ₽</strong></div>' +
      '<div class="paper-total-row paper-total-final"><span>Итого</span><strong>' + money(source.total) + ' ₽</strong></div></div>' +
      '<div class="paper-signature"><span>Руководитель</span><span>Бухгалтер</span></div>' +
      '<p class="paper-foot">Учебные реквизиты. Макет не является первичным документом.</p></article>';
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
      { ok: state.requiredValid, text: state.requiredValid ? "Вид, номер, дата и контрагент заполнены" : "Заполните вид, номер, дату и контрагента" },
      { ok: state.innValid, text: state.innValid ? "ИНН: формат " + String(doc.data.inn).trim().length + " цифр" : "ИНН: нужно указать 10 или 12 цифр" },
      { ok: state.sumValid, text: state.sumValid ? "Сумма без НДС + НДС = Итого" : state.amountsPresent ? "Итого отличается от суммы полей на " + money(Math.abs(state.sumDifference)) + " ₽" : "Заполните суммы для арифметической проверки" },
      { ok: state.vatValid, text: state.vatValid ? "НДС " + rate + "% рассчитан от суммы без НДС" : state.amountsPresent ? "НДС по ставке " + rate + "%: ожидалось " + money(state.expectedVat) + " ₽, указано " + money(numberValue(doc.data.vat)) + " ₽" : "Заполните ставку НДС и сумму" },
      { ok: doc.manualChecked, text: doc.manualChecked ? "Сверка с оригиналом подтверждена вручную" : "Сверьте реквизиты и суммы с оригиналом" }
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
    $("#check-summary").textContent = doc.status === "approved" ? "Подтверждён" : issueCount ? issueCount + " замеч." : "Можно подтвердить";
    $("#approve-button").disabled = !state.valid || doc.status === "approved";
    $("#manual-check").checked = doc.manualChecked;
    $("#approval-hint").textContent = doc.status === "approved"
      ? "Документ подтверждён. После изменения потребуется повторная проверка."
      : state.valid ? "Проверки пройдены. Подтвердите документ вручную." : "Исправьте замечания и сверьте поля вручную.";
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
      window.toast("Все документы из очереди подтверждены.");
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
      window.toast("Сначала подтвердите хотя бы один документ.");
      return;
    }
    var rows = [[
      "Вид документа", "Номер", "Дата", "Контрагент", "ИНН", "КПП",
      "Сумма без НДС", "Ставка НДС, %", "НДС", "Итого", "Валюта"
    ]];
    approved.forEach(function (doc) {
      var item = doc.data;
      rows.push([item.type, item.number, dateText(item.date), item.supplier, item.inn, item.kpp,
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
    window.toast("Скачан CSV: " + approved.length + " подтверждённых документов.");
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
        data: { type: "Счёт", number: "", date: "", supplier: "", inn: "", kpp: "", base: "", rate: "22", vat: "", total: "" },
        source: null,
        items: []
      });
      selectedId = id;
    });
    activeFilter = "all";
    $$(".filter-chip").forEach(function (button) { button.setAttribute("aria-pressed", String(button.dataset.filter === "all")); });
    renderAll();
    window.toast("Файл открыт локально. Перенесите данные вручную, OCR в демо не подключён.");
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
      else window.toast("Все документы проверены и готовы к выгрузке.");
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

  renderAll();
}());
