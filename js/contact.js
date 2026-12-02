/**
 * ROSAVELLE STUDIO — Contact Page Validation, WhatsApp Config Link & FAQ Accordion
 */
document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.ROSAVELLE_CONFIG || {};

  // Populate configured WhatsApp links dynamically
  const whatsappLinks = document.querySelectorAll('[data-whatsapp-link]');
  whatsappLinks.forEach((link) => {
    const num = (cfg.whatsappNumber || '923000000000').replace(/[^0-9]/g, '');
    const text = encodeURIComponent(cfg.whatsappDefaultText || 'Hello ROSAVELLE STUDIO');
    link.setAttribute('href', `https://wa.me/${num}?text=${text}`);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // Promo Code Copy Helper (preserved for shared pages)
  const copyPromoBtn = document.getElementById('copyPromoBtn');
  if (copyPromoBtn) {
    copyPromoBtn.addEventListener('click', () => {
      const code = copyPromoBtn.getAttribute('data-promo-code') || 'ROSAVELLE15';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      const original = copyPromoBtn.textContent;
      copyPromoBtn.textContent = 'Copied: ' + code;
      setTimeout(() => {
        copyPromoBtn.textContent = original;
      }, 2200);
    });
  }

  // Contact Inquiry Form Validation & Planned Backend Submission Handler
  const contactForm = document.getElementById('contactInquiryForm');
  const statusBanner = document.getElementById('contactFormStatus');
  const submitBtn = document.getElementById('contactSubmitBtn');

  if (contactForm) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phonePattern = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,15}$/;

    const setFieldError = (fieldEl, errorId, message) => {
      const errEl = document.getElementById(errorId);
      if (errEl) errEl.textContent = message;
      if (fieldEl) {
        if (message) {
          fieldEl.setAttribute('aria-invalid', 'true');
          fieldEl.classList.add('is-invalid');
        } else {
          fieldEl.removeAttribute('aria-invalid');
          fieldEl.classList.remove('is-invalid');
        }
      }
      return !message;
    };

    const validateForm = () => {
      const nameEl = contactForm.querySelector('#contactFullName');
      const emailEl = contactForm.querySelector('#contactEmail');
      const phoneEl = contactForm.querySelector('#contactPhone');
      const subjectEl = contactForm.querySelector('#contactSubject');
      const messageEl = contactForm.querySelector('#contactMessage');

      const nameVal = nameEl.value.trim();
      const emailVal = emailEl.value.trim();
      const phoneVal = phoneEl.value.trim();
      const subjectVal = subjectEl.value.trim();
      const messageVal = messageEl.value.trim();

      const v1 = setFieldError(
        nameEl,
        'errContactName',
        nameVal.length < 2 ? 'Please enter your full name (at least 2 characters).' : ''
      );

      let emailMsg = '';
      if (!emailVal) {
        emailMsg = 'Email address is required.';
      } else if (!emailPattern.test(emailVal)) {
        emailMsg = 'Please enter a valid email address (e.g. name@example.com).';
      }
      const v2 = setFieldError(emailEl, 'errContactEmail', emailMsg);

      let phoneMsg = '';
      if (!phoneVal) {
        phoneMsg = 'Phone or WhatsApp number is required.';
      } else if (!phonePattern.test(phoneVal)) {
        phoneMsg = 'Please enter a valid phone number (7 to 16 digits).';
      }
      const v3 = setFieldError(phoneEl, 'errContactPhone', phoneMsg);

      const v4 = setFieldError(
        subjectEl,
        'errContactSubject',
        !subjectVal ? 'Please select or enter an inquiry subject.' : ''
      );

      const v5 = setFieldError(
        messageEl,
        'errContactMessage',
        messageVal.length < 12 ? 'Please enter a message of at least 12 characters.' : ''
      );

      return v1 && v2 && v3 && v4 && v5;
    };

    // Real-time clear on input
    ['contactFullName', 'contactEmail', 'contactPhone', 'contactSubject', 'contactMessage'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('blur', validateForm);
      }
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (statusBanner) {
        statusBanner.classList.remove('is-visible', 'is-error', 'is-success');
        statusBanner.innerHTML = '';
      }

      if (!validateForm()) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        if (statusBanner) {
          statusBanner.classList.add('is-visible', 'is-error');
          statusBanner.innerHTML = '<strong>Please review the highlighted fields</strong> before submitting your inquiry.';
        }
        return;
      }

      const payload = {
        fullName: contactForm.fullName.value.trim(),
        email: contactForm.email.value.trim(),
        phone: contactForm.phone.value.trim(),
        subject: contactForm.subject.value.trim(),
        message: contactForm.message.value.trim(),
        submittedAt: new Date().toISOString()
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Validating Inquiry...';
      }

      try {
        const adapter = cfg.backend && typeof cfg.backend.submitInquiry === 'function'
          ? cfg.backend
          : null;
        const result = adapter
          ? await adapter.submitInquiry(payload)
          : { persisted: false, referenceId: 'RSV-PREVIEW' };

        if (statusBanner) {
          statusBanner.classList.add('is-visible', 'is-success');
          if (result.persisted) {
            statusBanner.innerHTML = `
              <strong>Inquiry Received (${result.referenceId}):</strong> Thank you, <strong>${payload.fullName}</strong>. Our studio concierge will respond shortly.
            `;
          } else {
            statusBanner.innerHTML = `
              <strong>Inquiry Validated (${result.referenceId}):</strong> Thank you, <strong>${payload.fullName}</strong>.
              Your message regarding <em>${payload.subject}</em> passed validation and is structured for our planned <strong>Supabase backend</strong>.
              <br /><span style="font-size:0.82rem; color:var(--text-muted);">Note: Live database storage is currently inactive in this preview build and is not saved to a server yet.</span>
            `;
          }
        }
        contactForm.reset();
      } catch (err) {
        if (statusBanner) {
          statusBanner.classList.add('is-visible', 'is-error');
          statusBanner.innerHTML = '<strong>Submission Notice:</strong> Unable to reach the backend service right now. Please try again once backend configuration is active.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Studio Inquiry';
        }
      }
    });
  }

  // Contact Page FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-item__trigger');
  faqTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-item__trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
});
