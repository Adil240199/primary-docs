(function () {
  "use strict";

  var stepButtons = Array.prototype.slice.call(document.querySelectorAll("[data-step]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll("[data-panel]"));
  var progress = document.querySelector(".step-progress span");
  var currentStep = 0;
  var corrected = false;
  var priceByUser = true;
  var t = function (key) { return window.I18N ? window.I18N.t(key) : key; };
  var money = function (value) {
    return new Intl.NumberFormat(window.I18N && window.I18N.lang === "ru" ? "ru-RU" : "en-US").format(value) + " ₽";
  };

  function setStep(index) {
    currentStep = index;
    stepButtons.forEach(function (button, buttonIndex) {
      button.setAttribute("aria-pressed", String(buttonIndex === index));
    });
    panels.forEach(function (panel, panelIndex) {
      panel.hidden = panelIndex !== index;
    });
    if (progress) progress.style.width = ((index + 1) * 100 / 3) + "%";
  }

  function setCorrection(value) {
    corrected = value;
    document.querySelector("#hero-match-card").classList.toggle("is-fixed", value);
    document.querySelector("#hero-state").classList.toggle("is-fixed", value);
    document.querySelector("#hero-state").textContent = t(value ? "l.heroStateFixed" : "l.heroStateReview");
    document.querySelector("#hero-vat").textContent = money(value ? 3784 : 3200);
    document.querySelector("#hero-total").textContent = money(value ? 20984 : 20400);
    document.querySelector("#hero-match-kicker").textContent = t(value ? "l.matchKickerGood" : "l.matchKickerBad");
    document.querySelector("#hero-match-value").innerHTML = t(value ? "l.matchValueGood" : "l.matchValueBad");
    document.querySelector("#hero-match-progress").style.width = value ? "100%" : "67%";
    document.querySelector("#hero-expected").textContent = money(3784);
    document.querySelector("#hero-match-icon").setAttribute("href", value ? "#i-check" : "#i-eye");
    document.querySelector("#scenario-toggle").setAttribute("aria-pressed", String(value));
    document.querySelector("#scenario-toggle").innerHTML = t(value ? "l.undoFix" : "l.showFix") + ' <span aria-hidden="true">↗</span>';
    document.querySelector("#side-vat-sign").classList.toggle("is-done", value);
    document.querySelector("#side-vat-icon").setAttribute("href", value ? "#i-check" : "#i-eye");
    document.querySelector("#side-vat-note").textContent = t(value ? "l.sideVatNoteGood" : "l.sideVatNoteBad");
    document.querySelector("#side-vat-state").textContent = t(value ? "l.sideVatStateGood" : "l.sideVatStateBad");
    document.querySelector("#side-vat-state").classList.toggle("is-review", !value);
    document.querySelector("#manual-box").parentElement.classList.toggle("is-done", value);
    document.querySelector("#manual-state").textContent = t(value ? "l.manualGood" : "l.manualBad");
    document.querySelector("#side-correction").textContent = t(value ? "l.sideFixUndo" : "l.sideFixShow");
  }

  stepButtons.forEach(function (button) {
    button.addEventListener("click", function () { setStep(Number(button.dataset.step)); });
  });
  ["#scenario-toggle", "#side-correction", "[data-show-correction]"].forEach(function (selector) {
    var button = document.querySelector(selector);
    if (button) button.addEventListener("click", function () { setCorrection(!corrected); });
  });

  function renderPrice() {
    document.querySelectorAll("[data-price]").forEach(function (item) {
      item.setAttribute("aria-pressed", String((item.dataset.price === "user") === priceByUser));
    });
    document.querySelector("#price-value").innerHTML = t(priceByUser ? "l.priceValueUser" : "l.priceValueDoc");
    document.querySelector("#price-note").textContent = t(priceByUser ? "l.priceNoteUser" : "l.priceNoteDoc");
  }
  document.querySelectorAll("[data-price]").forEach(function (button) {
    button.addEventListener("click", function () {
      priceByUser = button.dataset.price === "user";
      renderPrice();
    });
  });

  document.addEventListener("langchange", function () {
    setCorrection(corrected);
    renderPrice();
  });

  var menuButton = document.querySelector(".site-menu-toggle");
  var navigation = document.querySelector("#site-nav");
  menuButton.addEventListener("click", function () {
    var open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    navigation.classList.toggle("is-open", open);
  });
  navigation.addEventListener("click", function (event) {
    if (!event.target.closest("a")) return;
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      var index = stepButtons.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      var next = (index + (event.key === "ArrowRight" ? 1 : 2)) % 3;
      stepButtons[next].focus();
      setStep(next);
    }
  });
}());
