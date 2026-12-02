/**
 * ROSAVELLE STUDIO — Interactive Appointment Modal & Client-Side Validation
 * Supports preselecting any service/package AND any specialist/expert across all pages.
 */
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;

  const backdrop = modal.querySelector('[data-modal-close]');
  const closeBtn = modal.querySelector('.modal__close');
  const form = document.getElementById('appointmentForm');
  const serviceSelect = document.getElementById('bookingService');
  const expertSelect = document.getElementById('bookingExpert');
  const dateInput = document.getElementById('bookingDate');
  const statusBox = document.getElementById('bookingStatus');

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  const ensureOptionAndSelect = (selectEl, valueToSelect) => {
    if (!selectEl || !valueToSelect) return;
    const exists = Array.from(selectEl.options).some((opt) => opt.value === valueToSelect);
    if (!exists) {
      const opt = document.createElement('option');
      opt.value = valueToSelect;
      opt.textContent = valueToSelect;
      selectEl.appendChild(opt);
    }
    selectEl.value = valueToSelect;
  };

  const openModal = (preselectedService = '', preselectedExpert = '') => {
    if (preselectedService) {
      ensureOptionAndSelect(serviceSelect, preselectedService);
    }
    if (preselectedExpert && expertSelect) {
      ensureOptionAndSelect(expertSelect, preselectedExpert);
    }
    if (statusBox) {
      statusBox.classList.remove('is-visible');
      statusBox.textContent = '';
    }
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-booking]');
    if (!trigger) return;
    if (trigger.hasAttribute('disabled') || trigger.getAttribute('aria-disabled') === 'true') {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    const serviceName = trigger.getAttribute('data-service') || '';
    const expertName = trigger.getAttribute('data-expert') || '';
    openModal(serviceName, expertName);
  });

  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const setError = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
        if (msg) isValid = false;
      };

      const fullName = form.fullName.value.trim();
      const phone = form.phone.value.trim();
      const service = form.service.value;
      const expert = form.expert ? form.expert.value : 'First Available Specialist';
      const date = form.date.value;
      const time = form.time.value;

      setError('errFullName', fullName.length < 2 ? 'Please enter your full name.' : '');
      setError('errPhone', phone.length < 7 ? 'Please enter a valid contact number.' : '');
      setError('errService', !service ? 'Please select a service or package.' : '');
      setError('errDate', !date ? 'Please choose a preferred date.' : '');
      setError('errTime', !time ? 'Please choose a preferred time slot.' : '');

      if (!isValid) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Request...';
      }
      if (statusBox) {
        statusBox.classList.remove('is-visible', 'is-error', 'is-success');
        statusBox.innerHTML = '';
      }

      // Submit to Netlify Forms (URL-encoded POST including form-name & honeypot)
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      })
        .then((response) => {
          if (!response.ok) throw new Error('Submission failed with status ' + response.status);
          if (statusBox) {
            const specialistNote = expert ? ` with <strong>${expert}</strong>` : '';
            statusBox.innerHTML = `
              <strong>Appointment Request Received:</strong> Thank you, <strong>${fullName}</strong>.
              Your request for <strong>${service}</strong>${specialistNote} on <strong>${date}</strong> (${time}) has been sent to our studio concierge, who will contact you to confirm.
            `;
            statusBox.classList.add('is-visible');
          }
          form.reset();
        })
        .catch(() => {
          if (statusBox) {
            statusBox.innerHTML = '<strong>Submission Notice:</strong> We could not send your appointment request right now. Please try again in a moment or contact us via WhatsApp.';
            statusBox.classList.add('is-visible', 'is-error');
          }
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
          }
        });
    });
  }
});
