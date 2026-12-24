/* ==========================================================================
   Planeta Academy — Gift Certificate Interactive Logic
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PRODUCT & SCENARIO CATALOG
     ------------------------------------------------------------------------ */
  const PRODUCTS = {
    'oge-ege': {
      id: 'oge-ege',
      name: 'Полные пробные ОГЭ и ЕГЭ',
      shortName: 'полный пробный ОГЭ/ЕГЭ с разбором',
      sub: 'Все предметы • Написание экзамена + разбор эксперта',
      unitPrice: 4500,
      priceLabel: '4 500 ₽',
      pairLabel: '8 100 ₽',
      pairOldLabel: '9 000 ₽',
      friendOnlyLabel: '3 600 ₽',
      friendOldLabel: '4 500 ₽'
    },
    abroad: {
      id: 'abroad',
      name: 'Поступление в зарубежные вузы',
      shortName: 'консультацию по поступлению в зарубежные вузы',
      sub: '322 вуза-партнёра • Выбор страны, гранты и стратегия',
      unitPrice: null,
      priceLabel: 'По запросу',
      pairLabel: '2 сертификата (−20% на 2-й)',
      pairOldLabel: '',
      friendOnlyLabel: 'Со скидкой 20%',
      friendOldLabel: ''
    },
    career: {
      id: 'career',
      name: 'Профориентация с планом подготовки',
      shortName: 'профориентацию с планом подготовки и выбором вузов',
      sub: 'Выбор профессии, вузов, факультетов и маршрута подготовки',
      unitPrice: 2500,
      priceLabel: '2 500 ₽',
      pairLabel: '4 500 ₽',
      pairOldLabel: '5 000 ₽',
      friendOnlyLabel: '2 000 ₽',
      friendOldLabel: '2 500 ₽'
    },
    universal: {
      id: 'universal',
      name: 'Универсальный сертификат на выбор',
      shortName: 'универсальный подарочный сертификат Академии Планета',
      sub: 'Пробные ОГЭ/ЕГЭ • Профориентация • Зарубежные вузы',
      unitPrice: 2500,
      priceLabel: 'от 2 500 ₽',
      pairLabel: 'от 4 500 ₽ (−20% на 2-й)',
      pairOldLabel: '',
      friendOnlyLabel: 'от 2 000 ₽ (−20%)',
      friendOldLabel: ''
    }
  };

  const SCENARIO_LABELS = {
    self: 'Себе',
    gift: 'В подарок',
    pair: 'Себе и другу (2 сертификата)',
    wish: 'Хочу, чтобы подарили'
  };

  const state = {
    product: 'universal',
    scenario: 'gift',
    step: 1,
    alumniOnlyFriend: false,
    wishVariant: 0
  };

  /* ------------------------------------------------------------------------
     2. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const stepPill = document.getElementById('order-step-pill');
  const step1El = document.getElementById('order-step-1');
  const step2El = document.getElementById('order-step-2');
  const step1SummaryText = document.getElementById('step1-summary-text');
  const btnToStep2 = document.getElementById('btn-to-step-2');
  const btnBackStep1 = document.getElementById('btn-back-step-1');

  const formEl = document.getElementById('certificate-form');
  const formHeading = document.getElementById('form-dynamic-heading');
  const alumniWrap = document.getElementById('alumni-wrap');
  const alumniCheckbox = document.getElementById('alumni-only-friend');
  const buyerLegend = document.getElementById('buyer-legend');
  const buyerNameLabel = document.getElementById('buyer-name-label');
  const recipientFieldset = document.getElementById('recipient-fieldset');
  const recipientLegend = document.getElementById('recipient-legend');
  const recipientNameLabel = document.getElementById('recipient-name-label');
  const recipientNameInput = document.getElementById('recipient-name');
  const recipientContactLabel = document.getElementById('recipient-contact-label');
  const recipientContactInput = document.getElementById('recipient-contact');
  const formSubmitBtn = document.getElementById('form-submit-btn');

  const orderSuccessEl = document.getElementById('order-success');
  const orderSuccessText = document.getElementById('order-success-text');
  const successTgLink = document.getElementById('success-tg-link');
  const successWaLink = document.getElementById('success-wa-link');
  const btnNewOrder = document.getElementById('btn-new-order');

  const wishGeneratorEl = document.getElementById('wish-generator');
  const wishTextarea = document.getElementById('wish-message');
  const btnCycleWish = document.getElementById('btn-cycle-wish');
  const wishCounter = document.getElementById('wish-variant-counter');
  const wishShareTg = document.getElementById('wish-share-tg');
  const wishShareWa = document.getElementById('wish-share-wa');
  const btnCopyWish = document.getElementById('btn-copy-wish');
  const copyStatus = document.getElementById('copy-status');

  const sidebarProgram = document.getElementById('sidebar-program');
  const sidebarScenario = document.getElementById('sidebar-scenario');
  const sidebarPrice = document.getElementById('sidebar-price');
  const sidebarOldPrice = document.getElementById('sidebar-old-price');
  const sidebarSteps = document.getElementById('sidebar-steps');

  // Hero Live Certificate Preview
  const previewProgram = document.getElementById('preview-program');
  const previewProgramSub = document.getElementById('preview-program-sub');
  const previewRecipient = document.getElementById('preview-recipient');

  // Floating Owl Helper
  const owlBubble = document.getElementById('owl-bubble');
  const owlBubbleClose = document.getElementById('owl-bubble-close');
  const owlBubbleText = document.getElementById('owl-bubble-text');
  const owlBubbleCta = document.getElementById('owl-bubble-cta');
  let owlBubbleDismissed = false;

  /* ------------------------------------------------------------------------
     3. PRICE & UI SYNCHRONIZATION
     ------------------------------------------------------------------------ */
  function getActivePriceInfo() {
    const p = PRODUCTS[state.product];
    if (state.scenario === 'pair') {
      if (state.alumniOnlyFriend) {
        return { price: p.friendOnlyLabel, old: p.friendOldLabel };
      }
      return { price: p.pairLabel, old: p.pairOldLabel };
    }
    return { price: p.priceLabel, old: '' };
  }

  function updateHeroPreview() {
    const p = PRODUCTS[state.product];
    previewProgram.textContent = p.name;
    previewProgramSub.textContent = p.sub;

    const recipientVal = recipientNameInput.value.trim();
    const buyerVal = document.getElementById('buyer-name').value.trim();
    if (state.scenario === 'self' && buyerVal) {
      previewRecipient.textContent = buyerVal;
    } else if (recipientVal) {
      previewRecipient.textContent = recipientVal;
    } else {
      previewRecipient.textContent = 'Имя получателя';
    }
  }

  function updateStep1Prices() {
    const p = PRODUCTS[state.product];
    const map = {
      self: p.priceLabel,
      gift: p.priceLabel,
      pair: p.pairLabel,
      wish: p.priceLabel
    };
    document.querySelectorAll('[data-scenario-price]').forEach((el) => {
      const key = el.getAttribute('data-scenario-price');
      if (map[key]) el.textContent = map[key];
    });

    const priceInfo = getActivePriceInfo();
    step1SummaryText.textContent = `${p.name} • ${SCENARIO_LABELS[state.scenario]} • ${priceInfo.price}`;
    updateHeroPreview();
  }

  function updateOwlBubble() {
    if (owlBubbleDismissed) return;
    if (state.step === 2 && state.scenario === 'wish') {
      owlBubbleText.textContent = 'Отправьте готовый текст родным 🎁';
      owlBubbleCta.textContent = 'К сообщению';
    } else if (state.step === 2) {
      owlBubbleText.textContent = 'Без имени и контакта не долечу 🦉';
      owlBubbleCta.textContent = 'Дописать заявку';
    } else {
      const p = PRODUCTS[state.product];
      owlBubbleText.textContent = `${p.name} — ${p.priceLabel}`;
      owlBubbleCta.textContent = 'Оформить сертификат';
    }
  }

  function getWishTemplates() {
    const p = PRODUCTS[state.product];
    const priceBit = p.unitPrice
      ? `стоит ${p.priceLabel}`
      : 'помогает выстроить план поступления в зарубежные вузы';
    return [
      `Дорогой Дед Мороз! 🎅 Список хороших дел за год прилагается. В этом году прошу ${p.shortName} от «Академии Планета» (${priceBit}). Сертификат электронный и действует целых 6 месяцев!`,
      `Носки и шоколадки в этом году можно не дарить 🧦 Лучше подарите мне ${p.shortName} от «Академии Планета». Это реально поможет с экзаменами и поступлением, а воспользоваться можно в любой день в течение 6 месяцев ✨`,
      `У меня отличная идея для полезного подарка 💡 Хочу на Новый год ${p.shortName} от «Академии Планета». Оформляется за 2 минуты, приходит сразу на почту или в Telegram. Спасибо заранее ❤️`,
      `Тот самый случай, когда новогодний подарок работает на будущее 🎓 Очень хочу ${p.shortName} в «Академии Планета» — с разбором от экспертов и понятным планом подготовки. Пройти можно в любой удобный день в течение полугода!`
    ];
  }

  function updateWishShareLinks() {
    const pageUrl = window.location.href.split('#')[0] + '#cg-order';
    const text = wishTextarea.value.trim();
    const fullText = `${text}\n\nОформить сертификат можно здесь: ${pageUrl}`;
    wishShareTg.href = `https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(text)}`;
    wishShareWa.href = `https://wa.me/?text=${encodeURIComponent(fullText)}`;
  }

  function renderWishVariant() {
    const templates = getWishTemplates();
    const idx = state.wishVariant % templates.length;
    wishTextarea.value = templates[idx];
    wishCounter.textContent = `Вариант ${idx + 1} из ${templates.length}`;
    copyStatus.textContent = '';
    updateWishShareLinks();
  }

  function renderStep2() {
    const p = PRODUCTS[state.product];
    const priceInfo = getActivePriceInfo();

    sidebarProgram.textContent = p.name;
    sidebarPrice.textContent = priceInfo.price;
    if (priceInfo.old) {
      sidebarOldPrice.textContent = priceInfo.old;
      sidebarOldPrice.hidden = false;
    } else {
      sidebarOldPrice.hidden = true;
    }

    orderSuccessEl.hidden = true;

    if (state.scenario === 'wish') {
      formEl.hidden = true;
      wishGeneratorEl.hidden = false;
      sidebarScenario.textContent = 'Хочу, чтобы подарили';
      sidebarSteps.innerHTML = [
        'Родные откроют вашу ссылку и оставят заявку за 2 минуты',
        'Менеджер Академии Планета поможет с оплатой и пришлёт именной сертификат',
        'Вы пройдёте программу в любой удобный день в течение 6 месяцев'
      ].map((s) => `<li>${s}</li>`).join('');
      renderWishVariant();
      return;
    }

    wishGeneratorEl.hidden = true;
    formEl.hidden = false;
    alumniWrap.hidden = state.scenario !== 'pair';

    if (state.scenario === 'self') {
      formHeading.textContent = 'Как вас зовут и куда прислать сертификат?';
      buyerLegend.textContent = 'Ваши данные';
      buyerNameLabel.innerHTML = 'Имя для сертификата <span class="req" aria-hidden="true">*</span>';
      recipientFieldset.hidden = true;
      recipientNameInput.required = false;
      recipientContactInput.required = false;
      formSubmitBtn.textContent = p.unitPrice
        ? `Оформить сертификат (${priceInfo.price})`
        : 'Оставить заявку на сертификат';
      sidebarScenario.textContent = 'Сертификат себе';
      sidebarSteps.innerHTML = [
        'Менеджер свяжется с вами в Telegram/WhatsApp и поможет с оплатой',
        'Пришлёт именной электронный сертификат на ваше имя',
        'Вы пройдёте программу в любой удобный день в течение 6 месяцев'
      ].map((s) => `<li>${s}</li>`).join('');
    } else if (state.scenario === 'gift') {
      formHeading.textContent = 'Кто дарит и кому?';
      buyerLegend.textContent = 'От кого';
      buyerNameLabel.innerHTML = 'Ваше имя <span class="req" aria-hidden="true">*</span>';
      recipientFieldset.hidden = false;
      recipientLegend.textContent = 'Кому';
      recipientNameLabel.innerHTML = 'Имя получателя для сертификата <span class="req" aria-hidden="true">*</span>';
      recipientNameInput.required = true;
      recipientContactLabel.innerHTML = 'Телефон или Telegram получателя <span class="opt-tag">(можно не заполнять)</span>';
      recipientContactInput.required = false;
      formSubmitBtn.textContent = p.unitPrice
        ? `Оформить в подарок (${priceInfo.price})`
        : 'Уточнить стоимость и подарить';
      sidebarScenario.textContent = 'В подарок';
      sidebarSteps.innerHTML = [
        'Менеджер свяжется с вами и поможет с оплатой',
        'Пришлёт красивый именной электронный сертификат на имя получателя',
        'Получатель активирует сертификат в любой удобный день в течение 6 месяцев'
      ].map((s) => `<li>${s}</li>`).join('');
    } else if (state.scenario === 'pair') {
      recipientFieldset.hidden = false;
      recipientNameInput.required = true;
      recipientContactInput.required = true;
      recipientLegend.textContent = 'Другу';
      recipientNameLabel.innerHTML = 'Имя друга <span class="req" aria-hidden="true">*</span>';
      recipientContactLabel.innerHTML = 'Телефон или Telegram друга <span class="req" aria-hidden="true">*</span>';

      if (state.alumniOnlyFriend) {
        formHeading.textContent = 'Кто дарит и кому?';
        buyerLegend.textContent = 'От кого (ученик / выпускник)';
        buyerNameLabel.innerHTML = 'Ваше имя <span class="req" aria-hidden="true">*</span>';
        formSubmitBtn.textContent = `Подарить другу (${priceInfo.price})`;
        sidebarScenario.textContent = 'Сертификат другу (−20%)';
        sidebarSteps.innerHTML = [
          'Менеджер подтвердит скидку 20% и поможет с оплатой',
          'Пришлёт именной электронный сертификат на имя друга',
          'Поможет другу записаться в любой удобный день в течение 6 месяцев'
        ].map((s) => `<li>${s}</li>`).join('');
      } else {
        formHeading.textContent = 'Как зовут вас и друга?';
        buyerLegend.textContent = 'Себе';
        buyerNameLabel.innerHTML = 'Ваше имя <span class="req" aria-hidden="true">*</span>';
        formSubmitBtn.textContent = `Оформить два сертификата (${priceInfo.price})`;
        sidebarScenario.textContent = 'Себе и другу (−20% на 2-й)';
        sidebarSteps.innerHTML = [
          'Менеджер свяжется с вами и поможет с оплатой',
          'Пришлёт два именных электронных сертификата — вам и другу',
          'Поможет записаться на удобные даты в течение 6 месяцев'
        ].map((s) => `<li>${s}</li>`).join('');
      }
    }
  }

  function goToStep(stepNum) {
    state.step = stepNum;
    stepPill.textContent = `Шаг ${stepNum} из 2`;
    step1El.hidden = stepNum !== 1;
    step2El.hidden = stepNum !== 2;
    if (stepNum === 2) {
      renderStep2();
      step2El.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    updateOwlBubble();
  }

  /* ------------------------------------------------------------------------
     4. FORM EVENTS & PRODUCT SHORTCUTS
     ------------------------------------------------------------------------ */
  document.querySelectorAll('input[name="product"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      state.product = e.target.value;
      updateStep1Prices();
      updateOwlBubble();
    });
  });

  document.querySelectorAll('input[name="scenario"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      state.scenario = e.target.value;
      updateStep1Prices();
    });
  });

  btnToStep2.addEventListener('click', () => goToStep(2));
  btnBackStep1.addEventListener('click', () => goToStep(1));

  alumniCheckbox.addEventListener('change', (e) => {
    state.alumniOnlyFriend = e.target.checked;
    renderStep2();
  });

  // Live recipient name update on hero certificate preview
  recipientNameInput.addEventListener('input', updateHeroPreview);
  document.getElementById('buyer-name').addEventListener('input', updateHeroPreview);

  // Wish generator interactions
  btnCycleWish.addEventListener('click', () => {
    state.wishVariant += 1;
    renderWishVariant();
  });

  wishTextarea.addEventListener('input', updateWishShareLinks);

  btnCopyWish.addEventListener('click', async () => {
    const pageUrl = window.location.href.split('#')[0] + '#cg-order';
    const fullText = `${wishTextarea.value.trim()}\n\nОформить сертификат: ${pageUrl}`;
    try {
      await navigator.clipboard.writeText(fullText);
      copyStatus.textContent = '✓ Сообщение со ссылкой скопировано!';
    } catch {
      wishTextarea.select();
      copyStatus.textContent = 'Выделите и скопируйте текст выше (Ctrl+C).';
    }
  });

  // Product card buttons pick the product and jump smoothly to #cg-order
  document.querySelectorAll('.js-pick-product').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prodId = btn.dataset.product;
      const radio = document.querySelector(`input[name="product"][value="${prodId}"]`);
      if (radio) {
        radio.checked = true;
        state.product = prodId;
        updateStep1Prices();
        updateOwlBubble();
      }
      goToStep(1);
      document.getElementById('cg-order').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Floating owl bubble dismiss + auto-hide when hero or order form is in view
  const floatingOwl = document.getElementById('floating-owl');
  owlBubbleClose.addEventListener('click', () => {
    owlBubbleDismissed = true;
    owlBubble.hidden = true;
  });

  const orderSectionEl = document.getElementById('cg-order');
  const heroEl = document.querySelector('.hero');
  if (floatingOwl && orderSectionEl && heroEl) {
    const updateOwlVisibility = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const inView = (el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 80 && r.top < vh - 80;
      };
      const shouldHide = inView(heroEl) || inView(orderSectionEl);
      floatingOwl.classList.toggle('is-hidden-near-form', shouldHide);
    };
    updateOwlVisibility();
    window.addEventListener('scroll', updateOwlVisibility, { passive: true });
    window.addEventListener('resize', updateOwlVisibility, { passive: true });
  }

  /* ------------------------------------------------------------------------
     5. ACCESSIBLE VALIDATION AFTER INTERACTION (per modern-web-guidance)
        - Syncs aria-invalid & aria-describedby with :user-invalid
        - Polite live region announcer
        - WeakMap fallback when :user-invalid is unsupported
     ------------------------------------------------------------------------ */
  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);

  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');

  if (supportsUserInvalid) {
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const syncAria = (el, announce = false) => {
      if (!el.matches?.('input, select, textarea')) return;
      const invalid = el.matches(':user-invalid');
      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    formEl.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));
    formEl.addEventListener('blur', (e) => syncAria(e.target, true), true);
    formEl.addEventListener('input', (e) => {
      if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
    });
    formEl.addEventListener('change', (e) => syncAria(e.target, true), true);
    formEl.addEventListener('invalid', (e) => {
      announced.add(e.target);
      syncAria(e.target);
    }, true);
    formEl.addEventListener('reset', () => {
      setTimeout(() => [...formEl.elements].forEach((el) => syncAria(el)));
    }, true);
  } else {
    // WeakMap Fallback for browsers lacking :user-invalid
    const dirtyState = new WeakMap();
    const updateFallback = (input) => {
      const isValid = input.validity.valid;
      input.classList.toggle('user-invalid-fallback', !isValid);
      input.classList.toggle('user-valid-fallback', isValid);
      input.setAttribute('aria-invalid', isValid ? 'false' : 'true');
      linkError(input, !isValid);
    };
    const handleFallback = (event) => {
      const input = event.target;
      if (event.type === 'reset') {
        for (const control of formEl.elements) {
          dirtyState.delete(control);
          control.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          if (control.matches('input, select, textarea')) control.setAttribute('aria-invalid', 'false');
          if (control.dataset?.error) linkError(control, false);
        }
        return;
      }
      if (!input.checkValidity) return;
      if (event.type === 'invalid') {
        dirtyState.set(input, { hasInteracted: true, hasBlurred: true });
        updateFallback(input);
        return;
      }
      if (event.type === 'input' || event.type === 'change') {
        const s = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        s.hasInteracted = true;
        dirtyState.set(input, s);
        if (s.hasBlurred || event.type === 'change') updateFallback(input);
      } else if (event.type === 'blur') {
        const s = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        s.hasBlurred = true;
        dirtyState.set(input, s);
        if (s.hasInteracted) updateFallback(input);
      }
    };
    formEl.querySelectorAll('input, select, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });
    formEl.addEventListener('blur', handleFallback, true);
    formEl.addEventListener('input', handleFallback);
    formEl.addEventListener('change', handleFallback);
    formEl.addEventListener('invalid', handleFallback, true);
    formEl.addEventListener('reset', handleFallback, true);
  }

  // Form Submission
  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!formEl.checkValidity()) {
      const firstInvalid = formEl.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    const p = PRODUCTS[state.product];
    const priceInfo = getActivePriceInfo();
    const buyerName = document.getElementById('buyer-name').value.trim();
    const buyerPhone = document.getElementById('buyer-phone').value.trim();
    const buyerEmail = document.getElementById('buyer-email').value.trim();
    const recName = recipientNameInput.value.trim();
    const recContact = recipientContactInput.value.trim();
    const comment = document.getElementById('order-comment').value.trim();

    const scenarioText = state.scenario === 'pair' && state.alumniOnlyFriend
      ? 'Сертификат другу (−20%, ученик/выпускник)'
      : SCENARIO_LABELS[state.scenario];

    const summaryLines = [
      'Здравствуйте! Хочу оформить подарочный сертификат «Академия Планета»:',
      `• Программа: ${p.name} (${priceInfo.price})`,
      `• Формат: ${scenarioText}`,
      `• От кого: ${buyerName} (${buyerPhone}, ${buyerEmail})`
    ];
    if (recName && state.scenario !== 'self') {
      summaryLines.push(`• Получатель: ${recName}${recContact ? ` (${recContact})` : ''}`);
    }
    if (comment) {
      summaryLines.push(`• Комментарий: ${comment}`);
    }
    const msgPayload = summaryLines.join('\n');

    orderSuccessText.textContent =
      `Спасибо, ${buyerName}! Вы выбрали «${p.name}» (${scenarioText}, ${priceInfo.price}). Менеджер Академии Планета свяжется с вами в ближайшее время, поможет с оплатой и пришлёт электронный именной сертификат на ${buyerEmail}. Чтобы ускорить оформление, можно сразу переслать заявку в мессенджер:`;

    successWaLink.href = `https://wa.me/79779525052?text=${encodeURIComponent(msgPayload)}`;
    successTgLink.href = `https://t.me/planetacademy_bot?start=help`;

    formEl.hidden = true;
    orderSuccessEl.hidden = false;
  });

  btnNewOrder.addEventListener('click', () => {
    formEl.reset();
    orderSuccessEl.hidden = true;
    goToStep(1);
  });

  /* ------------------------------------------------------------------------
     6. NATIVE <dialog> LIGHTBOX FOR SLIDE EXAMPLES (per modern-web-guidance)
     ------------------------------------------------------------------------ */
  const slideDialog = document.getElementById('slide-dialog');
  const slideDialogTitle = document.getElementById('slide-dialog-title');
  const slideDialogContent = document.getElementById('slide-dialog-content');
  const slideDialogCta = document.getElementById('slide-dialog-cta');

  const SLIDE_DETAILS = {
    'oge-ege': {
      title: 'Пример: Отчёт по полному пробному ОГЭ / ЕГЭ',
      product: 'oge-ege',
      html: `
        <div class="detail-slide">
          <div class="detail-slide__head">
            <strong>Профильная математика • 11 класс • Полный КИМ ФИПИ</strong>
            <span class="detail-slide__tag">68 → прогноз 86+ баллов</span>
          </div>
          <div class="detail-slide__grid">
            <div class="detail-slide__box">
              <h2>Что показал пробник сейчас</h2>
              <ul>
                <li>Часть 1 (№1–12): 10 из 12 верно — 2 арифметические ошибки в №7 и №11</li>
                <li>Уравнение №13 и неравенство №15 решены верно, но снят 1 балл за неполное обоснование ОДЗ</li>
                <li>Экономическая задача №16 — верная модель, ошибка в финальном подсчёте</li>
              </ul>
            </div>
            <div class="detail-slide__box">
              <h2>Персональный план эксперта</h2>
              <ul>
                <li>Чек-лист самопроверки первой части (экономия +6 тестовых баллов)</li>
                <li>Шаблоны корректного оформления №13, №15, №16 по критериям экспертов ФИПИ</li>
                <li>Пошаговый график на 12 недель для выхода на 85+ баллов без перегрузки</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    career: {
      title: 'Пример: Дорожная карта профориентации',
      product: 'career',
      html: `
        <div class="detail-slide">
          <div class="detail-slide__head">
            <strong>Ученик 10 класса • Диагностика + подбор вузов и факультетов</strong>
            <span class="detail-slide__tag">Пошаговый план на 18 месяцев</span>
          </div>
          <div class="detail-slide__grid">
            <div class="detail-slide__box">
              <h2>Сильные стороны и топ-3 профессии</h2>
              <ul>
                <li>Системное мышление + визуальная эмпатия + высокий интерес к цифровым продуктам</li>
                <li>Направления: Product/UX-аналитика, Бизнес-информатика, Прикладная информатика</li>
                <li>Оптимальный набор ЕГЭ: Русский язык + Профильная математика + Информатика</li>
              </ul>
            </div>
            <div class="detail-slide__box">
              <h2>Подборка вузов и план подготовки</h2>
              <ul>
                <li>Целевые (бюджет / грант): 3 ведущих вуза с проходным баллом 264–282</li>
                <li>Запасные варианты с высоким процентом трудоустройства выпускников</li>
                <li>Календарь олимпиад (дающих БВИ или +10 баллов) и график пробников по месяцам</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    abroad: {
      title: 'Пример: Стратегия поступления в зарубежные вузы',
      product: 'abroad',
      html: `
        <div class="detail-slide">
          <div class="detail-slide__head">
            <strong>Международный трек • 322 вуза-партнёра Академии Планета</strong>
            <span class="detail-slide__tag">Поступление без посредников</span>
          </div>
          <div class="detail-slide__grid">
            <div class="detail-slide__box">
              <h2>Оценка текущего профиля</h2>
              <ul>
                <li>Средний балл (GPA): 4.7/5.0 — достаточно для программ со стипендией в ЕС и Азии</li>
                <li>Английский язык: текущий уровень B2 → цель IELTS 6.5–7.0 за 5 месяцев</li>
                <li>Рекомендации по усилению портфолио и мотивационного письма</li>
              </ul>
            </div>
            <div class="detail-slide__box">
              <h2>Подходящие страны и дедлайны</h2>
              <ul>
                <li>Италия и Германия: государственные вузы с бесплатным обучением или грантами до 100%</li>
                <li>Великобритания / партнёрские программы Foundation и IB</li>
                <li>Пошаговый календарь сдачи языковых экзаменов и подачи документов</li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
  };

  let activeDialogProduct = 'universal';

  document.querySelectorAll('.slide-card').forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.dataset.slide;
      const data = SLIDE_DETAILS[key];
      if (!data) return;
      activeDialogProduct = data.product;
      slideDialogTitle.textContent = data.title;
      slideDialogContent.innerHTML = data.html;
      slideDialog.showModal();
    });
  });

  slideDialogCta.addEventListener('click', () => {
    slideDialog.close('pick');
    const radio = document.querySelector(`input[name="product"][value="${activeDialogProduct}"]`);
    if (radio) {
      radio.checked = true;
      state.product = activeDialogProduct;
      updateStep1Prices();
      updateOwlBubble();
    }
  });

  // Reset returnValue on close (per modern-web-guidance dialog guide)
  slideDialog.addEventListener('close', () => {
    slideDialog.returnValue = '';
  });

  // Safari fallback for closedby="any" (pointerdown + pointerup outside bounding box)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    slideDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, slideDialog);
    });
    slideDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, slideDialog)) slideDialog.close();
    });
  }

  /* ------------------------------------------------------------------------
     7. SCROLL-TRIGGERED CHAT BUBBLE REVEAL
     ------------------------------------------------------------------------ */
  const chatFeed = document.getElementById('chat-feed');
  const chatBubbles = Array.from(document.querySelectorAll('.chat-bubble'));
  const chatTyping = document.getElementById('chat-typing');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (chatFeed && !prefersReducedMotion) {
    chatBubbles.forEach((b) => b.classList.add('is-waiting'));
    let chatStarted = false;

    const chatObserver = new IntersectionObserver((entries) => {
      if (chatStarted) return;
      if (entries.some((entry) => entry.isIntersecting)) {
        chatStarted = true;
        chatObserver.disconnect();
        chatTyping.classList.add('is-active');
        chatBubbles.forEach((bubble, index) => {
          setTimeout(() => {
            bubble.classList.remove('is-waiting');
            if (index === chatBubbles.length - 1) {
              chatTyping.classList.remove('is-active');
            }
          }, 160 + index * 240);
        });
      }
    }, { threshold: 0.05 });

    chatObserver.observe(chatFeed);
  }

  /* ------------------------------------------------------------------------
     8. SCROLL-DRIVEN ENTRY ANIMATIONS FALLBACK (per modern-web-guidance)
     ------------------------------------------------------------------------ */
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    revealEls.forEach((el) => el.classList.add('io-pending'));

    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('io-visible');
          revealObserver.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     9. LIVE NEW YEAR COUNTDOWN TIMER (to Jan 7, 2027 23:59 MSK)
     ------------------------------------------------------------------------ */
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const cdDaysLabel = document.getElementById('cd-days-label');
  const cdHoursLabel = document.getElementById('cd-hours-label');
  const cdMinsLabel = document.getElementById('cd-mins-label');
  const cdSecsLabel = document.getElementById('cd-secs-label');

  function pluralRu(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  // Target: Jan 7 of next New Year window (2027-01-07T23:59:59+03:00), fallback +14 days if past
  const targetDate = (() => {
    const fixed = new Date('2027-01-07T23:59:59+03:00');
    if (fixed.getTime() > Date.now()) return fixed;
    return new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
  })();

  function tickCountdown() {
    const diff = Math.max(0, targetDate.getTime() - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    cdDays.textContent = String(days);
    cdHours.textContent = String(hours).padStart(2, '0');
    cdMins.textContent = String(mins).padStart(2, '0');
    cdSecs.textContent = String(secs).padStart(2, '0');

    cdDaysLabel.textContent = pluralRu(days, 'день', 'дня', 'дней');
    cdHoursLabel.textContent = pluralRu(hours, 'час', 'часа', 'часов');
    cdMinsLabel.textContent = pluralRu(mins, 'минута', 'минуты', 'минут');
    cdSecsLabel.textContent = pluralRu(secs, 'секунда', 'секунды', 'секунд');
  }

  tickCountdown();
  setInterval(tickCountdown, 1000);

  // Initial sync
  updateStep1Prices();
  updateOwlBubble();
})();
