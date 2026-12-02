/**
 * ROSAVELLE STUDIO — Complete Service Discovery, Search, Filtering, Details & FAQ Module
 */
document.addEventListener('DOMContentLoaded', () => {
  const catalogGrid = document.getElementById('servicesCatalogGrid');
  if (!catalogGrid) return;

  const searchInput = document.getElementById('serviceSearchInput');
  const clearSearchBtn = document.getElementById('clearServiceSearch');
  const filterButtons = document.querySelectorAll('[data-service-filter]');
  const hideUnavailableCheckbox = document.getElementById('hideUnavailableToggle');
  const resultsSummary = document.getElementById('servicesResultsSummary');
  const emptyState = document.getElementById('servicesEmptyState');
  const resetFiltersBtn = document.getElementById('resetServiceFilters');

  // Service Details Modal elements
  const detailsModal = document.getElementById('serviceDetailsModal');
  const detailsCloseBtns = detailsModal ? detailsModal.querySelectorAll('[data-details-close]') : [];
  const detailsCategory = document.getElementById('detailsModalCategory');
  const detailsTitle = document.getElementById('detailsModalTitle');
  const detailsPrice = document.getElementById('detailsModalPrice');
  const detailsDuration = document.getElementById('detailsModalDuration');
  const detailsStatus = document.getElementById('detailsModalStatus');
  const detailsDesc = document.getElementById('detailsModalDesc');
  const detailsSteps = document.getElementById('detailsModalSteps');
  const detailsAftercare = document.getElementById('detailsModalAftercare');
  const detailsBookBtn = document.getElementById('detailsModalBookBtn');

  const SERVICES_DATA = [
    // 1. Hair Services
    {
      id: 'haircut',
      category: 'hair',
      categoryLabel: 'Hair Services',
      subcategory: 'Haircut',
      name: 'Signature Precision Haircut & Blowdry',
      price: 'PKR 3,500',
      duration: '60 mins',
      available: true,
      image: 'assets/images/service-01-precision-haircut.jpg',
      shortDesc: 'Face-framing cut tailored to hair density and natural movement, finished with a soft bouncy blowdry.',
      fullDesc: 'Begins with a thorough hair texture and face-shape consultation, followed by a gentle botanical cleanse, precision dry-and-wet cutting, and a polished salon blowdry.',
      steps: ['Personal style & face-shape consultation', 'Botanical sulfate-free wash & scalp relaxation', 'Precision layered or blunt cut', 'Velvet round-brush blowdry finish'],
      aftercare: 'Use a heat-protectant mist before styling and schedule a trim every 6–8 weeks to maintain shape.'
    },
    {
      id: 'hair-styling',
      category: 'hair',
      categoryLabel: 'Hair Services',
      subcategory: 'Hair styling',
      name: 'Editorial Waves & Occasion Styling',
      price: 'PKR 4,000',
      duration: '60 mins',
      available: true,
      image: 'assets/images/service-02-editorial-waves.jpg',
      shortDesc: 'Soft Hollywood waves, sleek glass-hair straightening, or effortless romantic half-up styling.',
      fullDesc: 'Crafted for dinners, engagements, and celebrations using humidity-resistant thermal shields and lightweight shine serums that keep hair touchable without stiffness.',
      steps: ['Thermal shield & volume prep', 'Section-by-section curling or sleek press', 'Pin-set cooling for lasting hold', 'Weightless silk-mist shine finish'],
      aftercare: 'Sleep on a silk pillowcase or loosely coil waves overnight to extend bounce into day two.'
    },
    {
      id: 'hair-coloring',
      category: 'hair',
      categoryLabel: 'Hair Services',
      subcategory: 'Hair coloring',
      name: 'Dimensional Balayage & Gloss Toning',
      price: 'PKR 14,500',
      duration: '150 mins',
      available: true,
      image: 'assets/images/service-03-balayage-gloss.jpg',
      shortDesc: 'Hand-painted sunlit dimension or rich root-to-tip espresso & caramel gloss with bond protection.',
      fullDesc: 'Customized multi-tonal hair coloring formulated with bond-rebuilding additives to preserve cuticle integrity and deliver seamless, low-maintenance grow-out.',
      steps: ['Undertone & strand-elasticity assessment', 'Custom shade formulation with bond-builder', 'Hand-painted application & controlled processing', 'pH-balancing gloss & nourishing mask'],
      aftercare: 'Wait 48 hours before first wash and maintain tone with color-safe, sulfate-free shampoo.'
    },
    {
      id: 'hair-treatment',
      category: 'hair',
      categoryLabel: 'Hair Services',
      subcategory: 'Hair treatment',
      name: 'Silk Infusion Keratin & Scalp Ritual',
      price: 'PKR 5,500',
      duration: '75 mins',
      available: true,
      image: 'assets/images/service-04-keratin-treatment.jpg',
      shortDesc: 'Deep amino-acid and botanical oil masque with warm mist therapy to restore shine and softness.',
      fullDesc: 'Designed for dry, frizz-prone, or heat-stressed hair. Combines exfoliating scalp care with an intensive silk-protein masque activated under gentle micro-mist.',
      steps: ['Purifying botanical scalp massage', 'Amino-silk & rosehip lipid mask application', '15-minute warm micro-mist infusion', 'Cool-water cuticle seal & smooth blowdry'],
      aftercare: 'Avoid tight elastics for 24 hours and apply 1–2 drops of lightweight oil to mid-lengths daily.'
    },

    // 2. Makeup Services
    {
      id: 'party-makeup',
      category: 'makeup',
      categoryLabel: 'Makeup Services',
      subcategory: 'Party makeup',
      name: 'Soft Rose Evening & Party Makeup',
      price: 'PKR 11,000',
      duration: '75 mins',
      available: true,
      image: 'assets/images/service-05-evening-makeup.jpg',
      shortDesc: 'Luminous skin-first complexion, diffused rose-bronze eyes, and fluttery individual lashes.',
      fullDesc: 'Ideal for festive dinners, walima guests, and formal evenings. Focuses on breathable, flash-friendly coverage that moves naturally with your skin.',
      steps: ['Hydrating barrier-prep skin massage', 'Custom undertone foundation & soft contour', 'Diffused rose-champagne eye artistry & lashes', 'Long-wear micro-fine setting veil'],
      aftercare: 'Blot gently with tissue rather than powdering during events to keep the natural satin glow intact.'
    },
    {
      id: 'engagement-makeup',
      category: 'makeup',
      categoryLabel: 'Makeup Services',
      subcategory: 'Engagement makeup',
      name: 'Engagement & Nikah Signature Glam',
      price: 'PKR 18,500',
      duration: '105 mins',
      available: true,
      image: 'assets/images/service-06-engagement-makeup.jpg',
      shortDesc: 'Romantic high-definition artistry with soft shimmer, sculpted cheeks, and customized lip shade.',
      fullDesc: 'Tailored to complement pastel, ivory, or jewel-toned engagement ensembles with photography-tested luminosity and waterproof longevity.',
      steps: ['De-puffing eye & lip hydration ritual', 'Airbrushed-effect skin layering', 'Custom shimmer or soft-matte eye design', 'Dupatta-safe setting & touch-up kit notes'],
      aftercare: 'Remove with a gentle balm cleanser followed by hydrating rosewater mist.'
    },
    {
      id: 'bridal-makeup-cat',
      category: 'makeup',
      categoryLabel: 'Makeup Services',
      subcategory: 'Bridal makeup',
      name: 'Couture Bridal Makeup Artistry',
      price: 'PKR 35,000',
      duration: '150 mins',
      available: true,
      image: 'assets/images/service-07-couture-bridal-makeup.jpg',
      shortDesc: 'Bespoke luxury bridal look crafted for timeless elegance across daylight and ballroom photography.',
      fullDesc: 'Includes a private pre-event skin and palette consultation, luxury dermal prep, custom-blended complexion layers, and tear-resistant eye artistry.',
      steps: ['Pre-bridal undertone & jewelry harmony check', 'Lymphatic facial prep & luminous primer', 'Multi-dimensional waterproof bridal artistry', 'Final veil/dupatta coordination check'],
      aftercare: 'Keep blotting papers and custom lip color handy for effortless post-ceremony touch-ups.'
    },

    // 3. Skincare
    {
      id: 'facial',
      category: 'skincare',
      categoryLabel: 'Skincare',
      subcategory: 'Facial',
      name: 'Botanical Rose & Peptide Glow Facial',
      price: 'PKR 6,500',
      duration: '75 mins',
      available: true,
      image: 'assets/images/service-08-botanical-rose-facial.jpg',
      shortDesc: 'Signature multi-step facial combining Damask rose hydrosol, gentle enzyme polish, and sculpting massage.',
      fullDesc: 'Our signature facial restores moisture balance, calms visible redness, and boosts circulation through rhythmic facial sculpting and peptide-infused masks.',
      steps: ['Double botanical oil & milk cleanse', 'Gentle fruit-enzyme resurfacing polish', '20-minute lymphatic & sculpting facial massage', 'Rose-clay & hyaluronic barrier mask'],
      aftercare: 'Avoid direct sun or active exfoliants for 24 hours and apply broad-spectrum SPF the next morning.'
    },
    {
      id: 'cleanup',
      category: 'skincare',
      categoryLabel: 'Skincare',
      subcategory: 'Cleanup',
      name: 'Purifying Express Skin Cleanup',
      price: 'PKR 3,800',
      duration: '45 mins',
      available: true,
      image: 'assets/images/service-09-express-skin-cleanup.jpg',
      shortDesc: 'Refreshing pore-refining cleanse, gentle steam, extraction care, and soothing chamomile compress.',
      fullDesc: 'A crisp 45-minute reset designed for busy schedules to decongest pores, sweep away dull surface buildup, and leave skin balanced and fresh.',
      steps: ['pH-balanced foaming botanical cleanse', 'Warm herbal mist & gentle pore care', 'Calming chamomile & niacinamide gel mask', 'Lightweight ceramide moisturizer & SPF'],
      aftercare: 'Keep skin makeup-free for at least 4–6 hours post-cleanup to let pores breathe.'
    },
    {
      id: 'skin-treatments',
      category: 'skincare',
      categoryLabel: 'Skincare',
      subcategory: 'Skin treatments',
      name: 'Glass-Skin Oxygen & Barrier Therapy',
      price: 'PKR 9,200',
      duration: '80 mins',
      available: false,
      unavailableReason: 'Temporarily Unavailable — Equipment Calibration',
      image: 'assets/images/service-10-oxygen-barrier-therapy.jpg',
      shortDesc: 'Intensive oxygen-infusion and ceramide repair ritual for dehydrated or pre-event skin.',
      fullDesc: 'Delivers concentrated antioxidant serums and soothing peptides deep into the epidermis for immediate plumpness and clarity.',
      steps: ['Barrier sensitivity diagnostic', 'Lactic-acid gentle radiance prep', 'Cool oxygenating serum infusion', 'Cryo-globe soothing finish'],
      aftercare: 'Maintain hydration with a gentle ceramide cream and daily sunscreen.'
    },

    // 4. Nails
    {
      id: 'manicure',
      category: 'nails',
      categoryLabel: 'Nails',
      subcategory: 'Manicure',
      name: 'Champagne Rose Spa Manicure',
      price: 'PKR 3,200',
      duration: '50 mins',
      available: true,
      image: 'assets/images/service-11-rose-spa-manicure.jpg',
      shortDesc: 'Warm rose-petal soak, precise cuticle grooming, sugar scrub exfoliation, and high-gloss polish.',
      fullDesc: 'A restorative hand ritual featuring sterilized stainless-steel cuticle detailing, shea-rose hand massage, and your choice of classic or breathable sheer shades.',
      steps: ['Warm rosewater & essential oil soak', 'Nail shaping & gentle cuticle care', 'Fine cane-sugar & almond exfoliation', 'Hand massage & base-to-topcoat polish'],
      aftercare: 'Apply cuticle oil nightly and wear gloves during household water tasks to prolong shine.'
    },
    {
      id: 'pedicure',
      category: 'nails',
      categoryLabel: 'Nails',
      subcategory: 'Pedicure',
      name: 'Velvet Heel & Botanical Spa Pedicure',
      price: 'PKR 4,200',
      duration: '65 mins',
      available: true,
      image: 'assets/images/service-12-botanical-pedicure.jpg',
      shortDesc: 'Mineral foot bath, gentle callus smoothing, lower-leg massage, and luminous nail finish.',
      fullDesc: 'Relieves tired feet using warm mineral salts, pumice smoothing, hydrating clay wrap, and tension-melting reflexology-inspired massage.',
      steps: ['Aromatic mineral & rose-salt soak', 'Nail shaping & hygienic cuticle care', 'Callus buffing & botanical clay wrap', 'Calving & foot massage + polish'],
      aftercare: 'Moisturize heels before bed and allow classic polish 45 minutes to fully set.'
    },
    {
      id: 'nail-art',
      category: 'nails',
      categoryLabel: 'Nails',
      subcategory: 'Nail art',
      name: 'Minimalist French & Pearl Nail Art',
      price: 'PKR 4,800',
      duration: '70 mins',
      available: true,
      image: 'assets/images/service-13-pearl-nail-art.jpg',
      shortDesc: 'Delicate micro-French tips, glazed pearl chrome, or hand-painted botanical accents.',
      fullDesc: 'Bespoke nail artistry tailored to Rosavelle’s signature soft-rose, ivory, and champagne-gold aesthetic with chip-resistant gel seal.',
      steps: ['Nail prep & cuticle refinement', 'Sheer neutral base coat curing', 'Hand-painted micro-French or pearl finish', 'High-shine UV/LED topcoat & cuticle oil'],
      aftercare: 'Never peel gel polish; book a gentle studio soak-off after 2–3 weeks.'
    },

    // 5. Beauty Care
    {
      id: 'waxing',
      category: 'beauty-care',
      categoryLabel: 'Beauty Care',
      subcategory: 'Waxing',
      name: 'Sensitive-Skin Rica & Rose Waxing Ritual',
      price: 'PKR 3,600',
      duration: '50 mins',
      available: true,
      image: 'assets/images/service-14-sensitive-skin-waxing.jpg',
      shortDesc: 'Low-temperature, colophony-free liposoluble wax paired with calming aloe-rose post-care.',
      fullDesc: 'Formulated for delicate skin to grip fine hair cleanly with minimal redness, finished with a cooling botanical emulsion.',
      steps: ['Pre-wax antiseptic & barrier oil prep', 'Gentle low-temp Rica wax application', 'Single-use strips & hygienic spatulas', 'Soothing rose-aloe calming lotion'],
      aftercare: 'Avoid hot showers, steam, or perfumed lotions on waxed areas for 24 hours.'
    },
    {
      id: 'threading',
      category: 'beauty-care',
      categoryLabel: 'Beauty Care',
      subcategory: 'Threading',
      name: 'Full-Face & Upper-Lip Organic Threading',
      price: 'PKR 1,500',
      duration: '25 mins',
      available: true,
      image: 'assets/images/service-15-organic-threading.jpg',
      shortDesc: 'Gentle 100% organic cotton threading followed by chilled rosewater compress.',
      fullDesc: 'Provides clean, chemical-free hair removal with precision tension control and immediate cooling hydration.',
      steps: ['Skin cleansing & organic powder prep', 'Gentle cotton-thread hair removal', 'Chilled rosewater & witch-hazel compress', 'Lightweight calming gel application'],
      aftercare: 'Avoid heavy makeup immediately after threading to keep follicles calm.'
    },
    {
      id: 'eyebrow-services',
      category: 'beauty-care',
      categoryLabel: 'Beauty Care',
      subcategory: 'Eyebrow services',
      name: 'Bespoke Brow Mapping, Shaping & Tint',
      price: 'PKR 2,400',
      duration: '35 mins',
      available: true,
      image: 'assets/images/service-16-brow-mapping.jpg',
      shortDesc: 'Golden-ratio brow mapping, precision threading/tweezing, and soft botanical brow tint.',
      fullDesc: 'Enhances your natural brow arch without over-thinning, creating balanced symmetry that frames the eyes effortlessly.',
      steps: ['Facial symmetry & arch mapping', 'Precision shaping via thread & tweezers', 'Custom-blended soft henna/botanical tint', 'Nourishing castor-peptide brow serum'],
      aftercare: 'Keep brows dry for 12 hours after tinting for optimal color retention.'
    },

    // 6. Bridal Services
    {
      id: 'bridal-makeup-suite',
      category: 'bridal',
      categoryLabel: 'Bridal Services',
      subcategory: 'Bridal makeup',
      name: 'Signature Baraat / Walima Bridal Makeup',
      price: 'PKR 38,000',
      duration: '165 mins',
      available: true,
      image: 'assets/images/service-17-baraat-walima-makeup.jpg',
      shortDesc: 'Full bridal suite artistry with custom skin prep, luxury lashes, and dupatta setting.',
      fullDesc: 'Hosted in our private bridal sanctuary with dedicated senior artist attention, custom shade blending, and veil/jewelry styling.',
      steps: ['Private suite welcome & skin prep ritual', 'Custom HD bridal complexion & eye artistry', 'Individual mink-effect lash placement', 'Professional dupatta & jewelry setting'],
      aftercare: 'Includes personalized touch-up guide for ceremony and reception transitions.'
    },
    {
      id: 'bridal-hairstyling',
      category: 'bridal',
      categoryLabel: 'Bridal Services',
      subcategory: 'Bridal hairstyling',
      name: 'Couture Bridal Updo & Floral Styling',
      price: 'PKR 12,000',
      duration: '90 mins',
      available: true,
      image: 'assets/images/service-18-bridal-updo.jpg',
      shortDesc: 'Textured romantic chignons, braided buns, or voluminous waves anchored for heavy dupattas.',
      fullDesc: 'Engineered for both grace and structural hold so your hairstyle stays secure and comfortable throughout hours of celebration.',
      steps: ['Volume & curl-foundation prep', 'Custom bun, waves, or braided architecture', 'Secure dupatta-pin anchoring', 'Fresh floral or pearl accessory placement'],
      aftercare: 'Use a gentle conditioner mask when releasing pins post-event to detangle smoothly.'
    },
    {
      id: 'bridal-packages',
      category: 'bridal',
      categoryLabel: 'Bridal Services',
      subcategory: 'Bridal packages',
      name: 'Complete 3-Day Bridal Elegance Suite',
      price: 'PKR 78,000',
      duration: '3 Sessions',
      available: false,
      unavailableReason: 'Peak Season Slots Full — Join Priority Waitlist',
      image: 'assets/images/service-19-three-day-bridal-suite.jpg',
      shortDesc: 'All-inclusive Mehndi, Baraat, and Walima makeup & hairstyling plus pre-bridal glow facial.',
      fullDesc: 'Our comprehensive bridal journey covering pre-wedding botanical facial care, manicure/pedicure, and three full event styling sessions.',
      steps: ['Pre-bridal Rose Glow Facial + Spa Mani-Pedi', 'Mehndi / Mayoun soft boho hair & makeup', 'Baraat signature bridal makeup & hairstyling', 'Walima luminous reception look & styling'],
      aftercare: 'Dedicated bridal coordinator assigned upon booking confirmation.'
    }
  ];

  let activeCategory = 'all';

  const openDetailsModal = (service) => {
    if (!detailsModal) return;
    detailsCategory.textContent = `${service.categoryLabel} · ${service.subcategory}`;
    detailsTitle.textContent = service.name;
    detailsPrice.textContent = service.price;
    detailsDuration.textContent = service.duration;
    detailsDesc.textContent = service.fullDesc;
    detailsAftercare.textContent = service.aftercare;

    if (service.available) {
      detailsStatus.innerHTML = '<span class="status-pill status-pill--available">Available for Booking</span>';
      detailsBookBtn.disabled = false;
      detailsBookBtn.textContent = `Book This Service (${service.price})`;
      detailsBookBtn.setAttribute('data-service', `${service.name} (${service.price})`);
    } else {
      detailsStatus.innerHTML = `<span class="status-pill status-pill--unavailable">${service.unavailableReason || 'Currently Unavailable'}</span>`;
      detailsBookBtn.disabled = true;
      detailsBookBtn.textContent = 'Currently Unavailable';
      detailsBookBtn.removeAttribute('data-service');
    }

    detailsSteps.innerHTML = service.steps.map((step) => `<li>${step}</li>`).join('');
    detailsModal.classList.add('is-open');
    detailsModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeDetailsModal = () => {
    if (!detailsModal) return;
    detailsModal.classList.remove('is-open');
    detailsModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  detailsCloseBtns.forEach((btn) => btn.addEventListener('click', closeDetailsModal));
  if (detailsBookBtn) {
    detailsBookBtn.addEventListener('click', () => {
      closeDetailsModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && detailsModal && detailsModal.classList.contains('is-open')) {
      closeDetailsModal();
    }
  });

  const renderServices = () => {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const hideUnavailable = hideUnavailableCheckbox ? hideUnavailableCheckbox.checked : false;

    const filtered = SERVICES_DATA.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesAvail = !hideUnavailable || item.available;
      const searchableText = `${item.name} ${item.subcategory} ${item.categoryLabel} ${item.shortDesc}`.toLowerCase();
      const matchesQuery = !query || searchableText.includes(query);
      return matchesCategory && matchesAvail && matchesQuery;
    });

    if (clearSearchBtn) {
      clearSearchBtn.style.display = query ? 'inline-flex' : 'none';
    }

    if (resultsSummary) {
      resultsSummary.textContent = `Showing ${filtered.length} of ${SERVICES_DATA.length} studio treatments`;
    }

    if (filtered.length === 0) {
      catalogGrid.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    catalogGrid.innerHTML = filtered
      .map((item) => {
        const bookingLabel = `${item.name} (${item.price})`;
        return `
          <article class="service-card catalog-card ${item.available ? '' : 'catalog-card--unavailable'}" data-service-id="${item.id}">
            <div class="service-card__media">
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
              <span class="service-card__tag">${item.subcategory}</span>
              ${
                item.available
                  ? ''
                  : `<span class="catalog-card__unavail-badge">Unavailable</span>`
              }
            </div>
            <div class="service-card__body">
              <p class="catalog-card__cat">${item.categoryLabel}</p>
              <h3 class="service-card__title">${item.name}</h3>
              <p class="service-card__desc">${item.shortDesc}</p>
              ${
                item.available
                  ? ''
                  : `<p class="catalog-card__notice">${item.unavailableReason || 'Temporarily unavailable'}</p>`
              }
              <div class="service-card__meta">
                <span class="service-card__price">${item.price}</span>
                <span class="service-card__duration">${item.duration}</span>
              </div>
              <div class="catalog-card__actions">
                <button type="button" class="btn btn--outline btn--sm" data-view-details="${item.id}">
                  Details
                </button>
                ${
                  item.available
                    ? `<button type="button" class="btn btn--primary btn--sm" data-open-booking data-service="${bookingLabel}">Book Now</button>`
                    : `<button type="button" class="btn btn--sm catalog-card__disabled-btn" disabled aria-disabled="true">Unavailable</button>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  };

  // Delegate "Details" button clicks
  catalogGrid.addEventListener('click', (e) => {
    const detailsBtn = e.target.closest('[data-view-details]');
    if (!detailsBtn) return;
    const id = detailsBtn.getAttribute('data-view-details');
    const found = SERVICES_DATA.find((s) => s.id === id);
    if (found) openDetailsModal(found);
  });

  // Category filter pills
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      activeCategory = btn.getAttribute('data-service-filter') || 'all';
      renderServices();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', renderServices);
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      renderServices();
      searchInput.focus();
    });
  }

  if (hideUnavailableCheckbox) {
    hideUnavailableCheckbox.addEventListener('change', renderServices);
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (hideUnavailableCheckbox) hideUnavailableCheckbox.checked = false;
      activeCategory = 'all';
      filterButtons.forEach((b) => {
        const isAll = b.getAttribute('data-service-filter') === 'all';
        b.classList.toggle('is-active', isAll);
        b.setAttribute('aria-pressed', isAll ? 'true' : 'false');
      });
      renderServices();
    });
  }

  // Deep-link support from header dropdown or footer links (e.g. services.html#skincare)
  const applyHashFilter = () => {
    const hash = window.location.hash.replace('#', '').trim();
    if (!hash) return;
    const targetBtn = Array.from(filterButtons).find(
      (b) => b.getAttribute('data-service-filter') === hash
    );
    if (targetBtn) {
      targetBtn.click();
      const catalogSection = document.getElementById('services-catalog');
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  window.addEventListener('hashchange', applyHashFilter);
  renderServices();
  applyHashFilter();

  // FAQ Accordion Interaction
  document.querySelectorAll('.faq-item__trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.faq-item__trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
});
