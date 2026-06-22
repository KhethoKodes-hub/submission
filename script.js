(function () {
  const form = document.getElementById('contactForm');
  const successPanel = document.getElementById('formSuccess');
  const statusEl = document.getElementById('formStatus');
  const submitButton = form ? form.querySelector('button[type="submit"]') : null;
  const mobileMenu = document.getElementById('mobileMenu');
  const hamburger = document.getElementById('hamburger');

  const apiBaseUrl = form?.dataset.apiBaseUrl || '';
  const recaptchaSiteKey = form?.dataset.recaptchaSiteKey || '';
  const recaptchaAction = 'contact_submit';
  const allowedServices = new Set(['executive', 'transformation', 'relationship', 'leadership']);

  const validators = {
    name(value) {
      return value.length >= 2 && value.length <= 80 && /^[a-zA-Z .'-]+$/.test(value);
    },
    email(value) {
      return value.length <= 180 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    },
    service(value) {
      return value === '' || allowedServices.has(value);
    },
    message(value) {
      return value.length >= 20 && value.length <= 3000;
    },
  };

  function normalizeText(value) {
    return value
      .normalize('NFKC')
      .replace(/[\u0000-\u001F\u007F]/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/[<>]/g, '')
      .trim();
  }

  function setStatus(message, isError) {
    if (!statusEl) {
      return;
    }
    statusEl.textContent = message;
    statusEl.classList.toggle('form-status--error', Boolean(isError));
    statusEl.classList.toggle('form-status--ok', !isError && message.length > 0);
  }

  function setFieldError(input, hasError) {
    const group = input.closest('.form-group');
    if (!group) {
      return;
    }
    group.classList.toggle('form-group--error', hasError);
  }

  function buildPayload() {
    if (!form) {
      return null;
    }

    const formData = new FormData(form);
    const payload = {
      name: normalizeText(String(formData.get('name') || '')),
      email: normalizeText(String(formData.get('email') || '')).toLowerCase(),
      service: normalizeText(String(formData.get('service') || '')),
      message: normalizeText(String(formData.get('message') || '')),
      companyWebsite: normalizeText(String(formData.get('companyWebsite') || '')),
    };

    if (payload.service === '') {
      delete payload.service;
    }

    return payload;
  }

  function validatePayload(payload) {
    const checks = [
      ['name', validators.name(payload.name)],
      ['email', validators.email(payload.email)],
      ['service', validators.service(payload.service || '')],
      ['message', validators.message(payload.message)],
    ];

    checks.forEach(([field, valid]) => {
      const input = form.querySelector('[name="' + field + '"]');
      if (input) {
        setFieldError(input, !valid);
      }
    });

    return checks.every(([, valid]) => valid);
  }

  function loadRecaptchaScript(siteKey) {
    return new Promise((resolve, reject) => {
      if (window.grecaptcha && window.grecaptcha.execute) {
        resolve();
        return;
      }

      const existing = document.querySelector('script[data-recaptcha-loader="true"]');
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Unable to load verification script.')), { once: true });
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://www.google.com/recaptcha/api.js?render=' + encodeURIComponent(siteKey);
      script.async = true;
      script.defer = true;
      script.dataset.recaptchaLoader = 'true';
      script.addEventListener('load', () => resolve(), { once: true });
      script.addEventListener('error', () => reject(new Error('Unable to load verification script.')), { once: true });
      document.head.appendChild(script);
    });
  }

  async function getRecaptchaToken() {
    if (!recaptchaSiteKey) {
      throw new Error('Verification key is missing.');
    }

    await loadRecaptchaScript(recaptchaSiteKey);

    return new Promise((resolve, reject) => {
      window.grecaptcha.ready(() => {
        window.grecaptcha
          .execute(recaptchaSiteKey, { action: recaptchaAction })
          .then(resolve)
          .catch(() => reject(new Error('Verification failed. Please retry.')));
      });
    });
  }

  async function submitForm(event) {
    event.preventDefault();
    setStatus('', false);

    const payload = buildPayload();
    if (!payload) {
      return;
    }

    if (!apiBaseUrl) {
      setStatus('Configuration error: API base URL is not set.', true);
      return;
    }

    if (!validatePayload(payload)) {
      setStatus('Please correct the highlighted fields and try again.', true);
      return;
    }

    if (payload.companyWebsite) {
      setStatus('Submission blocked.', true);
      return;
    }

    submitButton?.setAttribute('disabled', 'disabled');
    submitButton?.classList.add('btn--loading');
    setStatus('Sending your message...', false);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const recaptchaToken = await getRecaptchaToken();

      const response = await fetch(apiBaseUrl.replace(/\/$/, '') + '/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...payload,
          recaptchaToken,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Too many attempts. Please wait a minute and try again.');
        }

        let serverMessage = 'We could not send your message right now. Please try again shortly.';
        try {
          const errorPayload = await response.json();
          if (Array.isArray(errorPayload?.message) && errorPayload.message.length > 0) {
            serverMessage = String(errorPayload.message[0]);
          } else if (typeof errorPayload?.message === 'string' && errorPayload.message.length > 0) {
            serverMessage = errorPayload.message;
          }
        } catch {
          // Ignore parse failures and keep the fallback message.
        }

        throw new Error(serverMessage);
      }

      form.style.display = 'none';
      if (successPanel) {
        successPanel.style.display = 'flex';
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected error. Please try again.';
      setStatus(message, true);
    } finally {
      window.clearTimeout(timeoutId);
      submitButton?.removeAttribute('disabled');
      submitButton?.classList.remove('btn--loading');
    }
  }

  window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (nav) {
      nav.classList.toggle('nav--scrolled', window.scrollY > 60);
    }
  });

  hamburger?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('mobile-menu--open');
  });

  document.querySelectorAll('.mobile-menu a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      mobileMenu?.classList.remove('mobile-menu--open');
    });
  });

  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealEls.forEach((el) => observer.observe(el));

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function onAnchorClick(event) {
      event.preventDefault();
      const href = this.getAttribute('href');
      if (!href) {
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  form?.addEventListener('submit', submitForm);
})();
