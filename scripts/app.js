/* NORTHTRACE — shared interactions for the three English site directions. */
(() => {
  'use strict';

  const DATA = window.NORTHTRACE;
  if (!DATA) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const productMap = new Map(DATA.products.map((product) => [product.id, product]));
  const pad = (value) => String(value).padStart(2, '0');
  const productImg = (id) => `assets/images/products/${id}.webp`;

  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));

  const icon = (name, extra = '') =>
    `<svg class="icon${extra ? ` ${extra}` : ''}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

  // One consistent inline icon family; injected once so every theme can reuse it.
  const sprite = `
  <svg class="svg-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></symbol>
    <symbol id="i-arrow-up-right" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></symbol>
    <symbol id="i-arrow-down" viewBox="0 0 24 24"><path d="M12 4v16M6 14l6 6 6-6"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m4.5 12.5 5 5 10-11"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></symbol>
    <symbol id="i-external" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></symbol>
    <symbol id="i-chevron-left" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></symbol>
    <symbol id="i-chevron-right" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
    <symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 2c.8 6.5 3.5 9.2 10 10-6.5.8-9.2 3.5-10 10-.8-6.5-3.5-9.2-10-10 6.5-.8 9.2-3.5 10-10Z"/></symbol>
  </svg>`;
  if (!document.querySelector('.svg-sprite')) {
    document.body.insertAdjacentHTML('afterbegin', sprite);
  }

  /* ── Toast ───────────────────────────────────────────────────── */
  let toastTimer = null;
  function showToast(message) {
    let region = $('.toast-region');
    if (!region) {
      region = document.createElement('div');
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-atomic', 'true');
      document.body.appendChild(region);
    }
    window.clearTimeout(toastTimer);
    region.innerHTML = '';
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);
    toastTimer = window.setTimeout(() => {
      toast.classList.add('is-leaving');
      window.setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  /* ── Reveal & counter motion ─────────────────────────────────── */
  let revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
  }
  function observeReveals(root = document) {
    $$('.reveal:not(.is-visible)', root).forEach((element) => {
      if (revealObserver && !reducedMotion.matches) revealObserver.observe(element);
      else element.classList.add('is-visible');
    });
  }
  function showNow(root) {
    window.requestAnimationFrame(() => {
      $$('.reveal:not(.is-visible)', root).forEach((element) => element.classList.add('is-visible'));
    });
  }

  const counterObserver = ('IntersectionObserver' in window && !reducedMotion.matches)
    ? new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          animateCounter(entry.target);
        });
      }, { threshold: 0.45 })
    : null;
  function animateCounter(element) {
    const target = Number(element.dataset.count);
    if (!Number.isFinite(target)) return;
    const decimals = Number(element.dataset.decimals || 0);
    const duration = Number(element.dataset.duration || 1150);
    const formatter = new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = formatter.format(target * eased);
      if (progress < 1) window.requestAnimationFrame(tick);
      else element.textContent = formatter.format(target);
    };
    window.requestAnimationFrame(tick);
  }
  function initCounters() {
    if (!counterObserver) return;
    $$('[data-count]').forEach((element) => {
      // Store the real value and start from zero only when scrolled into view.
      const target = Number(element.dataset.count);
      if (!Number.isFinite(target)) return;
      element.textContent = '0';
      counterObserver.observe(element);
    });
  }

  function handleReducedMotionChange() {
    if (reducedMotion.matches) {
      $$('[data-count]').forEach((element) => {
        const target = Number(element.dataset.count);
        if (!Number.isFinite(target)) return;
        const decimals = Number(element.dataset.decimals || 0);
        element.textContent = target.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
      });
      $$('.reveal').forEach((element) => element.classList.add('is-visible'));
    }
  }
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', handleReducedMotionChange);

  /* ── Header state & mobile navigation ────────────────────────── */
  const header = $('[data-header]');
  if (header) {
    const syncHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  const navToggle = $('[data-nav-toggle]');
  const mobileNav = navToggle ? document.getElementById(navToggle.getAttribute('aria-controls')) : null;
  if (navToggle && mobileNav) {
    const closeNav = (returnFocus = false) => {
      if (mobileNav.hidden) return;
      mobileNav.hidden = true;
      mobileNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      if (returnFocus) navToggle.focus();
    };
    navToggle.addEventListener('click', () => {
      const opening = mobileNav.hidden;
      mobileNav.hidden = !opening;
      mobileNav.classList.toggle('is-open', opening);
      navToggle.setAttribute('aria-expanded', String(opening));
      document.body.classList.toggle('nav-open', opening);
      if (opening) window.setTimeout(() => mobileNav.querySelector('a, button')?.focus(), 30);
    });
    mobileNav.addEventListener('click', (event) => {
      if (event.target.closest('a, [data-nav-close]')) closeNav();
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 960) closeNav(); });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) closeNav(true);
    });
  }

  /* ── Native dialogs & product modal ──────────────────────────── */
  const projectDialog = $('#projectDialog');
  const pmBody = $('#pmBody');
  function syncScrollLock() {
    document.body.classList.toggle('modal-open', Boolean(document.querySelector('dialog[open]')));
  }
  function closeDialog(dialog) {
    if (dialog && dialog.open) dialog.close();
  }
  function relatedFor(product) {
    const index = DATA.products.findIndex((item) => item.id === product.id);
    return DATA.products
      .filter((item) => item.id !== product.id)
      .map((item, i) => ({ item, i, score: (item.category === product.category ? 2 : 0) + (item.category === 'fabrication' && product.category === 'fabrication' ? 1 : 0) }))
      .sort((a, b) => b.score - a.score || a.i - b.i)
      .slice(0, 3)
      .map((entry) => entry.item);
  }
  function renderProductModal(product) {
    if (!pmBody) return;
    const index = DATA.products.findIndex((item) => item.id === product.id) + 1;
    const related = relatedFor(product);
    pmBody.innerHTML = `
      <div class="pm__bar">
        <span class="pm__eyebrow">Reference build · ${pad(index)}</span>
        <button class="pm__close" type="button" data-close-dialog aria-label="Close project details">${icon('close')}</button>
      </div>
      <div class="pm__grid">
        <div class="pm__visual" data-category="${escapeHTML(product.category)}">
          <img src="${productImg(product.id)}" alt="${escapeHTML(product.name)} — printed circuit board reference photograph" width="900" height="650">
          <span class="pm__stamp">${escapeHTML(product.categoryLabel)}</span>
        </div>
        <div class="pm__content">
          <p class="pm__kicker">${escapeHTML(product.categoryLabel)} / Product reference</p>
          <h2 id="projectDialogTitle">${escapeHTML(product.name)}</h2>
          <p class="pm__summary">${escapeHTML(product.summary)}</p>
          <p class="pm__description">${escapeHTML(product.description)}</p>
          <dl class="pm__specs">
            ${product.specs.map((spec) => `<div class="pm__spec"><dt>${escapeHTML(spec.label)}</dt><dd>${escapeHTML(spec.value)}</dd></div>`).join('')}
          </dl>
          <div class="pm__actions">
            <button class="btn btn--primary" type="button" data-rfq-product="${escapeHTML(product.name)}">Discuss a build like this ${icon('arrow-up-right')}</button>
            <button class="pm__link" type="button" data-close-dialog>Back to site</button>
          </div>
          <p class="pm__fine">Reference photograph from the supplied materials. The board name and specifications are descriptive of this visual reference, not a quotation or performance guarantee.</p>
        </div>
      </div>
      <div class="pm__more">
        <h3>More reference builds</h3>
        <div class="pm__related">
          ${related.map((item) => `<button type="button" data-product="${escapeHTML(item.id)}" aria-label="Open ${escapeHTML(item.name)}">
            <img src="${productImg(item.id)}" alt="" width="70" height="56" loading="lazy">
            <span><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.categoryLabel)}</small></span>
          </button>`).join('')}
        </div>
      </div>`;
  }
  function openProduct(id) {
    const product = productMap.get(id);
    if (!product || !projectDialog || !pmBody) return;
    renderProductModal(product);
    projectDialog.setAttribute('aria-labelledby', 'projectDialogTitle');
    if (!projectDialog.open) projectDialog.showModal();
    syncScrollLock();
    pmBody.scrollTop = 0;
    window.setTimeout(() => $('.pm__close', projectDialog)?.focus(), 30);
  }
  if (projectDialog) {
    projectDialog.addEventListener('click', (event) => {
      if (event.target === projectDialog) closeDialog(projectDialog);
    });
    projectDialog.addEventListener('close', syncScrollLock);
  }

  /* ── Colour index lightbox ───────────────────────────────────── */
  function initColourLightbox() {
    const dialog = $('#colourDialog');
    const slides = $$('[data-colour]');
    if (!dialog || !slides.length) return;
    const image = $('#colourDialogImage');
    const title = $('#colourDialogTitle');
    const caption = $('#colourDialogCaption');
    const code = $('#colourDialogCode');
    const count = $('#colourDialogCount');
    let current = 0;
    let lastTrigger = null;

    function render(index) {
      current = (index + slides.length) % slides.length;
      const trigger = slides[current];
      const source = $('img', trigger);
      if (!source || !image || !title || !caption || !code || !count) return;
      image.src = source.currentSrc || source.getAttribute('src');
      image.alt = source.alt || '';
      title.textContent = trigger.dataset.title || '';
      caption.textContent = trigger.dataset.caption || '';
      code.textContent = trigger.dataset.code || '';
      count.textContent = `C / ${pad(current + 1)} of ${pad(slides.length)}`;
    }

    slides.forEach((trigger, index) => {
      trigger.addEventListener('click', () => {
        render(index);
        lastTrigger = trigger;
        if (!dialog.open) dialog.showModal();
        syncScrollLock();
        window.setTimeout(() => $('.colour-dialog__close', dialog)?.focus(), 30);
      });
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) { dialog.close(); return; }
      if (event.target.closest('[data-colour-close]')) { dialog.close(); return; }
      if (event.target.closest('[data-colour-next]')) { render(current + 1); return; }
      if (event.target.closest('[data-colour-prev]')) { render(current - 1); }
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); render(current + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); render(current - 1); }
    });
    dialog.addEventListener('close', () => {
      syncScrollLock();
      if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    });
  }
  initColourLightbox();

  /* ── RFQ form ────────────────────────────────────────────────── */
  function fieldError(form, name, message) {
    const control = form.elements.namedItem(name);
    const error = form.querySelector(`[data-error-for="${name}"]`);
    if (error) error.textContent = message || '';
    if (control && control.setAttribute) {
      if (message) control.setAttribute('aria-invalid', 'true');
      else control.removeAttribute('aria-invalid');
    }
  }
  function clearErrors(form) {
    ['name', 'email', 'company', 'message'].forEach((name) => fieldError(form, name, ''));
  }

  /* sxd25 inquiry integration — only these two values are site-specific. */
  const SOURCE = '云汉';
  const MY_EMAIL = '18340426@qq.com';
  const SXD25_ENDPOINT = 'https://inquiry-proxy.cpu152650311.workers.dev/inquiry';

  function setupRfq() {
    const form = $('[data-rfq-form]');
    if (!form) return;
    const root = form.closest('[data-rfq-root]') || form.parentElement;
    const success = root ? $('[data-rfq-success]', root) : null;
    const resetButton = success ? $('[data-rfq-reset]', success) : null;
    const status = $('[data-rfq-status]', form);
    const submitButton = $('button[type="submit"]', form);
    const submitLabel = $('[data-rfq-submit-label]', form);
    const defaultLabel = submitLabel ? submitLabel.textContent : '';
    let submitting = false;

    function setStatus(message, state) {
      if (!status) return;
      status.textContent = message || '';
      status.hidden = !message;
      status.dataset.state = state || '';
    }

    const validate = () => {
      let firstInvalid = null;
      const rules = [
        ['name', (value) => value.trim().length >= 2, 'Please enter your name.'],
        ['email', (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()), 'Please enter a valid work email.'],
        ['message', (value) => value.trim().length >= 10, 'Tell us a little more — at least 10 characters.']
      ];
      ['name', 'email', 'company', 'message'].forEach((name) => fieldError(form, name, ''));
      rules.forEach(([name, test, message]) => {
        const control = form.elements.namedItem(name);
        const value = control ? String(control.value || '') : '';
        if (!test(value)) {
          fieldError(form, name, message);
          if (!firstInvalid && control) firstInvalid = control;
        }
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return false;
      }
      return true;
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (submitting) return;
      if (!validate()) return;

      const value = (name) => String(form.elements.namedItem(name)?.value || '').trim();
      const name = value('name');
      const email = value('email');
      const company = value('company');
      const message = value('message');
      const honeypot = form.elements.namedItem('_honey');
      const honey = honeypot ? String(honeypot.value || '') : '';

      // ① FormSubmit: a copy of the inquiry goes to MY_EMAIL. The first
      //    submission also triggers FormSubmit's one-time activation email.
      const emailBody = new URLSearchParams();
      const emailPayload = {
        name,
        email,
        company,
        message,
        _subject: `网站询盘 · ${name}`,
        _template: 'table',
        _captcha: 'false'
      };
      Object.entries(emailPayload).forEach(([key, entry]) => emailBody.append(key, entry));
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 90000);
      submitting = true;
      if (submitButton) submitButton.disabled = true;
      if (submitLabel) submitLabel.textContent = 'Sending inquiry';
      form.setAttribute('aria-busy', 'true');
      setStatus('Sending...', 'sending');

      const emailTask = fetch(`https://formsubmit.co/ajax/${MY_EMAIL}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: emailBody,
        keepalive: true,
        signal: controller.signal
      }).catch(() => null);

      // ② sxd25: the same inquiry is recorded in the class-wide system,
      //    attributed to SOURCE (the student's name).
      const classTask = fetch(SXD25_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          source: SOURCE,
          name,
          email,
          company,
          message,
          site_url: window.location.origin,
          page: window.location.pathname,
          _honey: honey
        }),
        signal: controller.signal
      }).catch(() => {
        throw new Error('Network error — please try again.');
      }).then(async (response) => {
        let data = {};
        try { data = await response.json(); } catch (parseError) { data = {}; }
        if (!response.ok) throw new Error(data.message || 'Please fill in name, email and message.');
        return data;
      });

      try {
        const [, classData] = await Promise.all([emailTask, classTask]);
        const accepted = classData && (classData.success === true || classData.success === 'true' || classData.success === 1);
        if (!accepted) {
          throw new Error(classData && typeof classData.message === 'string'
            ? classData.message
            : 'Please fill in name, email and message.');
        }

        submitting = false;
        setStatus('', '');
        const firstName = name.split(/\s+/)[0];
        if (success) {
          const nameTarget = $('[data-rfq-success-name]', success);
          if (nameTarget) nameTarget.textContent = firstName ? `, ${firstName}` : '';
          const successMessage = $('[data-rfq-success-message]', success);
          if (successMessage) successMessage.textContent = 'Thank you — your inquiry has been received.';
          form.hidden = true;
          success.hidden = false;
          success.focus({ preventScroll: false });
        }
        showToast('Thank you — your inquiry has been received.');
      } catch (error) {
        submitting = false;
        const reason = error && error.name === 'AbortError'
          ? 'Network error — please try again.'
          : (error && error.message ? error.message : 'Network error — please try again.');
        setStatus(reason, 'error');
        showToast('Enquiry not sent — please try again.');
      } finally {
        window.clearTimeout(timeout);
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = defaultLabel;
        form.removeAttribute('aria-busy');
      }
    });
    form.addEventListener('input', (event) => {
      const name = event.target && event.target.name;
      if (name) fieldError(form, name, '');
      if (status && status.dataset.state === 'error') setStatus('', '');
    });
    form.addEventListener('change', (event) => {
      const name = event.target && event.target.name;
      if (name) fieldError(form, name, '');
      if (status && status.dataset.state === 'error') setStatus('', '');
    });
    if (resetButton && success) {
      resetButton.addEventListener('click', () => {
        form.reset();
        clearErrors(form);
        setStatus('', '');
        if (submitLabel) submitLabel.textContent = defaultLabel;
        success.hidden = true;
        form.hidden = false;
        form.elements.namedItem('name')?.focus();
      });
    }
  }
  function prefillRfq(productName) {
    const form = $('[data-rfq-form]');
    if (!form) return;
    const root = form.closest('[data-rfq-root]') || form.parentElement;
    const success = root ? $('[data-rfq-success]', root) : null;
    if (success && !success.hidden) {
      success.hidden = true;
      form.hidden = false;
      form.reset();
    }
    clearErrors(form);
    const inquiryStatus = $('[data-rfq-status]', form);
    if (inquiryStatus) {
      inquiryStatus.hidden = true;
      inquiryStatus.textContent = '';
      inquiryStatus.dataset.state = '';
    }
    const message = form.elements.namedItem('message');
    if (message) {
      const line = `I'd like to discuss a build similar to: ${productName}.`;
      if (!message.value.includes(line)) {
        message.value = `${message.value.trim() ? `${message.value.trim()}\n\n` : ''}${line}`;
      }
    }
    const anchor = $('#quote') || form;
    anchor.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => message?.focus({ preventScroll: true }), reducedMotion.matches ? 30 : 620);
  }

  /* ── Generic tab system (used by Night Fab and Blueprint) ─────── */
  function setupTabs() {
    $$('[data-tabs]').forEach((root) => {
      const tabs = $$('[role="tab"]', root);
      const panels = $$('[role="tabpanel"]', root);
      if (!tabs.length) return;
      const activate = (tab, moveFocus = false, scrollTabIntoList = moveFocus) => {
        tabs.forEach((candidate) => {
          const selected = candidate === tab;
          candidate.setAttribute('aria-selected', String(selected));
          candidate.tabIndex = selected ? 0 : -1;
          const panel = document.getElementById(candidate.getAttribute('aria-controls'));
          if (panel) panel.hidden = !selected;
        });
        if (moveFocus) tab.focus();
        const tablist = tab.parentElement;
        if (scrollTabIntoList && tablist && tablist.scrollWidth > tablist.clientWidth + 2) {
          tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      };
      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => activate(tab, false, true));
        tab.addEventListener('keydown', (event) => {
          let nextIndex = null;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
          if (event.key === 'Home') nextIndex = 0;
          if (event.key === 'End') nextIndex = tabs.length - 1;
          if (nextIndex !== null) {
            event.preventDefault();
            activate(tabs[nextIndex], true);
          }
        });
      });
      const current = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
      activate(current);
    });
  }

  /* ── Data-driven editorial lists for each direction ─────────── */
  function renderAuxiliaryLists() {
    const aIndustries = $('#industryGridA');
    if (aIndustries) {
      aIndustries.innerHTML = DATA.industries.map((industry, index) => `
        <article class="industry reveal">
          <span class="industry__no">${pad(index + 1)}</span>
          <div class="industry__body">
            <h3>${escapeHTML(industry.name)}</h3>
            <p class="industry__headline">${escapeHTML(industry.headline)}</p>
            <p class="industry__copy">${escapeHTML(industry.copy)}</p>
            <ul class="industry__tags" aria-label="Focus areas">${industry.tags.map((tag) => `<li>${escapeHTML(tag)}</li>`).join('')}</ul>
          </div>
        </article>`).join('');
    }
    const aGates = $('#qualityGatesA');
    if (aGates) {
      aGates.innerHTML = DATA.qualityGates.map((gate, index) => `
        <li class="q-gate reveal">
          <span class="q-gate__index">${pad(index + 1)}</span>
          <div class="q-gate__body">
            <span class="q-gate__code">${escapeHTML(gate.code)}</span>
            <h3>${escapeHTML(gate.title)}</h3>
            <p>${escapeHTML(gate.copy)}</p>
          </div>
        </li>`).join('');
    }
    const aSteps = $('#processRailA');
    if (aSteps) {
      aSteps.innerHTML = DATA.process.map((step) => `
        <li class="process-step">
          <span class="process-step__num">${escapeHTML(step.number)}</span>
          <div><h3>${escapeHTML(step.title)}</h3><p>${escapeHTML(step.copy)}</p></div>
        </li>`).join('');
    }
    const bSteps = $('#processRailB');
    if (bSteps) {
      bSteps.innerHTML = DATA.process.map((step) => `
        <li class="nf-flow__step">
          <span class="nf-flow__num">${escapeHTML(step.number)}</span>
          <h3>${escapeHTML(step.title)}</h3>
          <p>${escapeHTML(step.copy)}</p>
        </li>`).join('');
    }
    const bIndustries = $('#industryGridB');
    if (bIndustries) {
      bIndustries.innerHTML = DATA.industries.map((industry, index) => `
        <article class="b-industry reveal">
          <div class="b-industry__top"><span class="b-industry__num">${pad(index + 1)}</span><span class="b-industry__arrow" aria-hidden="true">${icon('arrow-up-right')}</span></div>
          <div class="b-industry__body">
            <h3>${escapeHTML(industry.name)}</h3>
            <p class="b-industry__headline">${escapeHTML(industry.headline)}</p>
            <p class="b-industry__copy">${escapeHTML(industry.copy)}</p>
          </div>
        </article>`).join('');
    }
    const bGates = $('#qualityGatesB');
    if (bGates) {
      bGates.innerHTML = DATA.qualityGates.map((gate, index) => `
        <article class="b-gate reveal">
          <span class="b-gate__index">0${index + 1}</span>
          <span class="b-gate__code">${escapeHTML(gate.code)}</span>
          <h3>${escapeHTML(gate.title)}</h3>
          <p>${escapeHTML(gate.copy)}</p>
        </article>`).join('');
    }
    const cIndustries = $('#industryGridC');
    if (cIndustries) {
      cIndustries.innerHTML = DATA.industries.map((industry, index) => `
        <article class="c-industry reveal">
          <div class="c-industry__head"><span class="c-industry__no">${pad(index + 1)}</span><span class="c-industry__plus" aria-hidden="true">${icon('plus')}</span></div>
          <h3>${escapeHTML(industry.name)}</h3>
          <p class="c-industry__headline">${escapeHTML(industry.headline)}</p>
          <p class="c-industry__copy">${escapeHTML(industry.copy)}</p>
          <div class="c-industry__tags">${industry.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join('')}</div>
        </article>`).join('');
    }
    const cGates = $('#qualityGatesC');
    if (cGates) {
      cGates.innerHTML = DATA.qualityGates.map((gate, index) => `
        <li class="c-gate reveal">
          <span class="c-gate__no">${pad(index + 1)}</span>
          <span class="c-gate__code">${escapeHTML(gate.code)}</span>
          <div><h3>${escapeHTML(gate.title)}</h3><p>${escapeHTML(gate.copy)}</p></div>
        </li>`).join('');
    }
    const cProcess = $('#processGridC');
    if (cProcess) {
      cProcess.innerHTML = DATA.process.map((step) => `
        <li class="c-step reveal">
          <span class="c-step__num">${escapeHTML(step.number)}</span>
          <h3>${escapeHTML(step.title)}</h3>
          <p>${escapeHTML(step.copy)}</p>
        </li>`).join('');
    }
  }

  /* ── Style A — editorial project grid ────────────────────────── */
  function initEditorial() {
    const grid = $('#buildGrid');
    if (!grid) return;
    const items = DATA.styleAProducts.map((id) => productMap.get(id)).filter(Boolean);
    const pad3 = (value) => String(value).padStart(3, '0');
    grid.innerHTML = items.map((product, index) => `
      <article class="build-card reveal" data-category="${escapeHTML(product.category)}">
        <button class="build-card__open" type="button" data-product="${escapeHTML(product.id)}" aria-label="Open project note: ${escapeHTML(product.name)}">
          <span class="build-card__media">
            <span class="build-card__num">${pad3(index + 1)}</span>
            <img src="${productImg(product.id)}" alt="${escapeHTML(product.name)} — printed circuit board reference photograph" width="900" height="650" loading="${index < 3 ? 'eager' : 'lazy'}" decoding="async">
            <span class="build-card__tag">${escapeHTML(product.categoryLabel)}</span>
          </span>
          <span class="build-card__body">
            <span class="build-card__meta">${escapeHTML(product.tags.join(' / '))}</span>
            <span class="build-card__name">${escapeHTML(product.name)}</span>
            <span class="build-card__copy">${escapeHTML(product.summary)}</span>
            <span class="build-card__more">Open project note ${icon('arrow-up-right')}</span>
          </span>
        </button>
      </article>`).join('');
  }

  /* ── Style B — Night Fab "Board Room" ───────────────────────── */
  function initNightWow() {
    const list = $('#boardList');
    const stage = $('#boardStage');
    if (!list || !stage) return;
    const items = DATA.styleBProducts.map((id) => productMap.get(id)).filter(Boolean);
    let activeId = items[0]?.id;
    function renderStage(id) {
      const product = productMap.get(id);
      if (!product) return;
      const index = DATA.products.findIndex((item) => item.id === id) + 1;
      stage.innerHTML = `
        <div class="room-stage__visual" data-category="${escapeHTML(product.category)}">
          <img src="${productImg(product.id)}" alt="${escapeHTML(product.name)} — printed circuit board reference photograph" width="900" height="650">
          <span class="room-stage__code">NT / ${pad(index)}</span>
          <span class="room-stage__cat">${escapeHTML(product.categoryLabel)}</span>
        </div>
        <div class="room-stage__content">
          <p class="room-stage__kicker">Selected build · ${escapeHTML(product.categoryLabel)}</p>
          <h3>${escapeHTML(product.name)}</h3>
          <p class="room-stage__summary">${escapeHTML(product.summary)}</p>
          <ul class="room-stage__tags" aria-label="Build tags">${product.tags.map((tag) => `<li>${escapeHTML(tag)}</li>`).join('')}</ul>
          <button class="btn btn--acid" type="button" data-product="${escapeHTML(product.id)}">Open the build file ${icon('arrow-up-right')}</button>
        </div>`;
    }
    function select(id, moveFocus = false) {
      if (!productMap.has(id)) return;
      activeId = id;
      $$('.room__item', list).forEach((button) => {
        const active = button.dataset.roomId === id;
        button.setAttribute('aria-pressed', String(active));
        button.classList.toggle('is-active', active);
        if (active && moveFocus) button.focus();
      });
      renderStage(id);
    }
    list.innerHTML = items.map((product, index) => `
      <button class="room__item" type="button" data-room-id="${escapeHTML(product.id)}" aria-pressed="false">
        <span class="room__item-no">${pad(index + 1)}</span>
        <span class="room__item-name">${escapeHTML(product.name)}</span>
        <span class="room__item-arrow" aria-hidden="true">${icon('arrow-right')}</span>
      </button>`).join('');
    list.addEventListener('click', (event) => {
      const button = event.target.closest('[data-room-id]');
      if (button) select(button.dataset.roomId);
    });
    list.addEventListener('keydown', (event) => {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      const buttons = $$('.room__item', list);
      const current = buttons.findIndex((button) => button.dataset.roomId === activeId);
      let next = current;
      if (event.key === 'ArrowDown') next = (current + 1) % buttons.length;
      if (event.key === 'ArrowUp') next = (current - 1 + buttons.length) % buttons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = buttons.length - 1;
      event.preventDefault();
      select(buttons[next].dataset.roomId, true);
    });
    if (activeId) select(activeId);
  }

  /* ── Style C — Blueprint build index with category + search ─── */
  function initBlueprint() {
    const grid = $('#cBuildGrid');
    if (!grid) return;
    const allItems = DATA.styleCProducts.map((id) => productMap.get(id)).filter(Boolean);
    const filterRoot = $('#cFilters');
    const searchInput = $('#cSearch');
    const clearButton = $('#cSearchClear');
    const count = $('#cCount');
    const empty = $('#cEmpty');
    const emptyReset = $('#cEmptyReset');
    const state = { category: 'all', query: '' };
    const presentCategories = DATA.categories.filter((category) => category.id === 'all' || allItems.some((item) => item.category === category.id));

    filterRoot.innerHTML = presentCategories.map((category) => `
      <button class="c-filter" type="button" data-c-cat="${escapeHTML(category.id)}" aria-pressed="false">
        ${escapeHTML(category.label)} <span>${category.id === 'all' ? allItems.length : allItems.filter((item) => item.category === category.id).length}</span>
      </button>`).join('');

    function render(initial = false) {
      const query = state.query.trim().toLowerCase();
      const list = allItems.filter((product) => {
        const matchesCategory = state.category === 'all' || product.category === state.category;
        const haystack = [product.name, product.summary, product.categoryLabel, ...product.tags].join(' ').toLowerCase();
        return matchesCategory && (!query || haystack.includes(query));
      });
      grid.innerHTML = list.map((product, index) => {
        const indexInAll = allItems.findIndex((item) => item.id === product.id);
        return `
        <article class="build-card reveal" data-category="${escapeHTML(product.category)}">
          <button class="build-card__open" type="button" data-product="${escapeHTML(product.id)}" aria-label="Open build details: ${escapeHTML(product.name)}">
            <span class="build-card__media">
              <span class="build-card__code">NT–${pad(indexInAll + 1)}</span>
              <img src="${productImg(product.id)}" alt="${escapeHTML(product.name)} — printed circuit board reference photograph" width="900" height="650" loading="${initial && index < 3 ? 'eager' : 'lazy'}" decoding="async">
              <span class="build-card__cat">${escapeHTML(product.categoryLabel)}</span>
            </span>
            <span class="build-card__body">
              <span class="build-card__title">${escapeHTML(product.name)}</span>
              <span class="build-card__copy">${escapeHTML(product.summary)}</span>
              <span class="build-card__foot"><span>${escapeHTML(product.tags[0])}</span><span class="build-card__arrow" aria-hidden="true">${icon('arrow-up-right')}</span></span>
            </span>
          </button>
        </article>`;
      }).join('');
      grid.hidden = list.length === 0;
      empty.hidden = list.length !== 0;
      count.textContent = `Showing ${list.length} of ${allItems.length} builds`;
      $$('.c-filter', filterRoot).forEach((button) => {
        const active = button.dataset.cCat === state.category;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      if (clearButton) clearButton.hidden = state.query.length === 0;
      if (initial) observeReveals(grid);
      else showNow(grid);
    }

    filterRoot.addEventListener('click', (event) => {
      const button = event.target.closest('[data-c-cat]');
      if (!button) return;
      state.category = button.dataset.cCat;
      render();
    });
    let debounce = null;
    searchInput.addEventListener('input', () => {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(() => {
        state.query = searchInput.value;
        render();
      }, 90);
    });
    if (clearButton) {
      clearButton.addEventListener('click', () => {
        searchInput.value = '';
        state.query = '';
        render();
        searchInput.focus();
      });
    }
    function resetAll() {
      state.category = 'all';
      state.query = '';
      searchInput.value = '';
      render();
      filterRoot.querySelector('.c-filter')?.focus();
    }
    if (emptyReset) emptyReset.addEventListener('click', resetAll);
    render(true);
  }

  /* ── Global click handoff for modals & RFQ shortcuts ─────────── */
  document.addEventListener('click', (event) => {
    const rfqShortcut = event.target.closest('[data-rfq-product]');
    if (rfqShortcut) {
      const name = rfqShortcut.dataset.rfqProduct;
      if (projectDialog?.open) closeDialog(projectDialog);
      window.setTimeout(() => prefillRfq(name), 30);
      return;
    }
    const productTrigger = event.target.closest('[data-product]');
    if (productTrigger) {
      event.preventDefault();
      openProduct(productTrigger.dataset.product);
      return;
    }
    const closer = event.target.closest('[data-close-dialog]');
    if (closer) {
      const dialog = closer.closest('dialog');
      if (dialog) closeDialog(dialog);
    }
  });

  // Close the mobile navigation when it hands off to a product / contact link.
  document.addEventListener('click', (event) => {
    if (event.target.closest('.mobile-nav a, .mobile-nav button')) {
      if (mobileNav && !mobileNav.hidden) {
        mobileNav.hidden = true;
        navToggle?.setAttribute('aria-expanded', 'false');
      }
    }
  });

  /* ── Boot ────────────────────────────────────────────────────── */
  const theme = document.body.dataset.theme || 'editorial';
  renderAuxiliaryLists();
  if (theme === 'editorial') initEditorial();
  if (theme === 'night') initNightWow();
  if (theme === 'blueprint') initBlueprint();
  setupTabs();
  setupRfq();
  observeReveals(document);
  initCounters();

  window.NORTHTRACE_UI = { openProduct, prefillRfq, showToast };
})();
