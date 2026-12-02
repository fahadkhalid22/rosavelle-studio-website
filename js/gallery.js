/**
 * ROSAVELLE STUDIO — Interactive Gallery Filtering & Accessible Keyboard Lightbox
 */
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('[data-gallery-filter]');
  const gallerySections = document.querySelectorAll('[data-gallery-section]');
  const galleryCards = Array.from(document.querySelectorAll('[data-lightbox-item]'));
  const countBadge = document.getElementById('galleryCountBadge');

  // Lightbox elements
  const lightbox = document.getElementById('studioLightbox');
  if (!lightbox || galleryCards.length === 0) return;

  const lbBackdrop = lightbox.querySelector('[data-lb-close]');
  const lbCloseBtn = document.getElementById('lbCloseBtn');
  const lbPrevBtn = document.getElementById('lbPrevBtn');
  const lbNextBtn = document.getElementById('lbNextBtn');
  const lbImg = document.getElementById('lbImage');
  const lbCategory = document.getElementById('lbCategory');
  const lbTitle = document.getElementById('lbTitle');
  const lbCaption = document.getElementById('lbCaption');
  const lbCounter = document.getElementById('lbCounter');

  let activeCategory = 'all';
  let visibleCards = [...galleryCards];
  let currentIndex = 0;
  let lastFocusedEl = null;

  const updateVisibleCards = () => {
    visibleCards = galleryCards.filter((card) => !card.closest('.is-hidden-section') && !card.classList.contains('is-filtered-out'));
    if (countBadge) {
      countBadge.textContent = `Showing ${visibleCards.length} editorial frames`;
    }
  };

  // Category Filtering across Editorial Sections & Transformation Cards
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-gallery-filter') || 'all';
      activeCategory = target;

      filterButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');

      gallerySections.forEach((sec) => {
        const secCat = sec.getAttribute('data-gallery-section');
        if (target === 'all' || secCat === target) {
          sec.classList.remove('is-hidden-section');
        } else {
          sec.classList.add('is-hidden-section');
        }
      });

      updateVisibleCards();
    });
  });

  const renderLightboxFrame = (idx) => {
    if (visibleCards.length === 0) return;
    currentIndex = (idx + visibleCards.length) % visibleCards.length;
    const card = visibleCards[currentIndex];
    const imgEl = card.querySelector('img');

    const src = card.getAttribute('data-lb-src') || (imgEl ? imgEl.getAttribute('src') : '');
    const alt = card.getAttribute('data-lb-alt') || (imgEl ? imgEl.getAttribute('alt') : '');
    const cat = card.getAttribute('data-lb-cat') || 'Editorial Lookbook';
    const title = card.getAttribute('data-lb-title') || '';
    const desc = card.getAttribute('data-lb-desc') || '';

    lbImg.style.opacity = '0.35';
    setTimeout(() => {
      lbImg.src = src;
      lbImg.alt = alt;
      lbCategory.textContent = cat;
      lbTitle.textContent = title;
      lbCaption.textContent = desc;
      lbCounter.textContent = `${currentIndex + 1} / ${visibleCards.length}`;
      lbImg.style.opacity = '1';
    }, 110);
  };

  const openLightbox = (cardEl) => {
    updateVisibleCards();
    const idx = visibleCards.indexOf(cardEl);
    if (idx === -1) return;
    lastFocusedEl = document.activeElement;
    renderLightboxFrame(idx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lbCloseBtn) lbCloseBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  galleryCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (lbPrevBtn) {
    lbPrevBtn.addEventListener('click', () => renderLightboxFrame(currentIndex - 1));
  }
  if (lbNextBtn) {
    lbNextBtn.addEventListener('click', () => renderLightboxFrame(currentIndex + 1));
  }
  if (lbCloseBtn) {
    lbCloseBtn.addEventListener('click', closeLightbox);
  }
  if (lbBackdrop) {
    lbBackdrop.addEventListener('click', closeLightbox);
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      renderLightboxFrame(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      renderLightboxFrame(currentIndex + 1);
    }
  });

  updateVisibleCards();
});
