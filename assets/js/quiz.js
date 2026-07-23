(function () {
  'use strict';

  /* ---------- mobile nav ---------- */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      document.body.classList.toggle('overflow-hidden', !isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('overflow-hidden');
      });
    });
  }

  /* ---------- quiz ---------- */
  var form = document.getElementById('quiz-form');
  if (!form) return;

  var steps = Array.prototype.slice.call(form.querySelectorAll('.quiz-step'));
  var progressBar = document.getElementById('quiz-progress');
  var stepLabel = document.getElementById('quiz-step-label');
  var nextBtn = document.getElementById('quiz-next');
  var backBtn = document.getElementById('quiz-back');
  var successPanel = document.getElementById('quiz-success');
  var successName = document.getElementById('quiz-success-name');
  var phoneError = document.getElementById('phone-error');
  var current = 0;

  function isStepValid(index) {
    var step = steps[index];
    var radios = step.querySelectorAll('input[type="radio"]');
    if (radios.length) {
      return Array.prototype.some.call(radios, function (r) { return r.checked; });
    }
    var name = step.querySelector('#name');
    var phone = step.querySelector('#phone');
    if (name && phone) {
      var digits = phone.value.replace(/\D/g, '');
      return name.value.trim().length > 1 && digits.length >= 10;
    }
    return true;
  }

  function render() {
    steps.forEach(function (step, i) {
      step.classList.toggle('hidden', i !== current);
    });
    progressBar.style.width = ((current + 1) / steps.length) * 100 + '%';
    stepLabel.textContent = 'Шаг ' + (current + 1) + ' из ' + steps.length;
    backBtn.classList.toggle('invisible', current === 0);
    nextBtn.textContent = current === steps.length - 1 ? 'Получить подборку' : 'Далее';
    nextBtn.disabled = !isStepValid(current);
  }

  form.addEventListener('input', function () {
    nextBtn.disabled = !isStepValid(current);
    if (phoneError) phoneError.classList.add('hidden');
  });

  backBtn.addEventListener('click', function () {
    if (current > 0) {
      current -= 1;
      render();
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!isStepValid(current)) {
      if (current === steps.length - 1 && phoneError) phoneError.classList.remove('hidden');
      return;
    }
    if (current < steps.length - 1) {
      current += 1;
      render();
      return;
    }
    var nameField = form.querySelector('#name');
    var trimmedName = nameField ? nameField.value.trim() : '';
    if (successName) successName.textContent = trimmedName ? trimmedName + ', ' : '';
    form.classList.add('hidden');
    successPanel.classList.remove('hidden');
  });

  render();
})();
