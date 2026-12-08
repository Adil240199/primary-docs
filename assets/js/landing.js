(function () {
  "use strict";

  var stepButtons = Array.prototype.slice.call(document.querySelectorAll("[data-step]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll("[data-panel]"));
  var progress = document.querySelector(".step-progress span");
  var currentStep = 0;
  var corrected = false;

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
    document.querySelector("#hero-state").textContent = value ? "СВЕРЕНО ВРУЧНУЮ" : "НУЖНА ПРОВЕРКА";
    document.querySelector("#hero-vat").textContent = value ? "3 784 ₽" : "3 200 ₽";
    document.querySelector("#hero-total").textContent = value ? "20 984 ₽" : "20 400 ₽";
    document.querySelector("#hero-match-kicker").textContent = value ? "Расчёт совпал" : "НДС не сходится";
    document.querySelector("#hero-match-value").innerHTML = value ? '3 784 ₽ <small>после исправления</small>' : '3 200 ₽ <small>в документе</small>';
    document.querySelector("#hero-match-progress").style.width = value ? "100%" : "67%";
    document.querySelector("#hero-expected").textContent = "3 784 ₽";
    document.querySelector("#hero-match-icon").setAttribute("href", value ? "#i-check" : "#i-eye");
    document.querySelector("#scenario-toggle").setAttribute("aria-pressed", String(value));
    document.querySelector("#scenario-toggle").innerHTML = value ? 'Вернуть исходное расхождение <span aria-hidden="true">↗</span>' : 'Показать исправление <span aria-hidden="true">↗</span>';
    document.querySelector("#side-vat-sign").classList.toggle("is-done", value);
    document.querySelector("#side-vat-icon").setAttribute("href", value ? "#i-check" : "#i-eye");
    document.querySelector("#side-vat-note").textContent = value ? "3 784 ₽ · совпадает" : "Ожидается 3 784 ₽";
    document.querySelector("#side-vat-state").textContent = value ? "совпадает" : "сверить";
    document.querySelector("#side-vat-state").classList.toggle("is-review", !value);
    document.querySelector("#manual-box").parentElement.classList.toggle("is-done", value);
    document.querySelector("#manual-state").textContent = value ? "Подтверждение всё ещё за бухгалтером" : "Решение за бухгалтером";
    document.querySelector("#side-correction").textContent = value ? "Вернуть исходное расхождение ↗" : "Показать, что произойдёт при исправлении ↗";
  }

  stepButtons.forEach(function (button) {
    button.addEventListener("click", function () { setStep(Number(button.dataset.step)); });
  });
  ["#scenario-toggle", "#side-correction", "[data-show-correction]"].forEach(function (selector) {
    var button = document.querySelector(selector);
    if (button) button.addEventListener("click", function () { setCorrection(!corrected); });
  });

  document.querySelectorAll("[data-price]").forEach(function (button) {
    button.addEventListener("click", function () {
      var byUser = button.dataset.price === "user";
      document.querySelectorAll("[data-price]").forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === button));
      });
      document.querySelector("#price-value").innerHTML = byUser
        ? '$20–80 <small>/ пользователь в месяц</small>'
        : 'За документ <small>/ цена уточняется</small>';
      document.querySelector("#price-note").textContent = byUser
        ? "Диапазон из идеи. Готовность платить проверим после пилота."
        : "Оплата за документ — альтернативная модель для проверки с бухгалтером.";
    });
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
