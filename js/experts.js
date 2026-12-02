/**
 * ROSAVELLE STUDIO — Our Experts Roster, Department Filtering & Full Biography Module
 */
document.addEventListener('DOMContentLoaded', () => {
  const rosterGrid = document.getElementById('expertsRosterGrid');
  if (!rosterGrid) return;

  const deptButtons = document.querySelectorAll('[data-expert-dept]');
  const availOnlyToggle = document.getElementById('expertsAvailOnlyToggle');
  const rosterCounter = document.getElementById('expertsCountLabel');

  // Bio Modal elements
  const bioModal = document.getElementById('expertBioModal');
  const bioCloseBtns = bioModal ? bioModal.querySelectorAll('[data-bio-close]') : [];
  const bioRole = document.getElementById('bioModalRole');
  const bioName = document.getElementById('bioModalName');
  const bioExp = document.getElementById('bioModalExp');
  const bioAvail = document.getElementById('bioModalAvail');
  const bioFullText = document.getElementById('bioModalText');
  const bioSpecs = document.getElementById('bioModalSpecs');
  const bioServices = document.getElementById('bioModalServices');
  const bioSchedule = document.getElementById('bioModalSchedule');
  const bioBookBtn = document.getElementById('bioModalBookBtn');

  const EXPERTS_DATA = [
    {
      id: 'ayesha-tariq',
      dept: 'hair',
      deptLabel: 'Hair Artistry',
      name: 'Ayesha Tariq',
      title: 'Creative Hair Director',
      experience: '9+ Years Experience (Illustrative)',
      available: true,
      availabilitySummary: 'Tue – Sat · 11:30 AM – 7:00 PM',
      image: 'assets/images/expert-ayesha-tariq.jpg',
      specializations: ['Dimensional Balayage', 'Precision Face-Framing Cuts', 'Silk Keratin Therapy'],
      shortBio: 'Leads ROSAVELLE’s hair department with an eye for soft, lived-in dimension, healthy shine, and effortless movement.',
      fullBio: 'Ayesha trained in modern color formulation and precision dry-cutting techniques before joining ROSAVELLE STUDIO as Creative Hair Director. She is known for unhurried consultations that pair natural hair texture and undertone with low-maintenance, luminous finishes.',
      servicesOffered: [
        'Signature Precision Haircut & Blowdry (PKR 3,500)',
        'Dimensional Balayage & Gloss Toning (PKR 14,500)',
        'Silk Infusion Keratin & Scalp Ritual (PKR 5,500)'
      ],
      defaultService: 'Signature Precision Haircut & Blowdry (PKR 3,500)'
    },
    {
      id: 'hira-mahmood',
      dept: 'skincare',
      deptLabel: 'Dermal Skincare',
      name: 'Hira Mahmood',
      title: 'Lead Dermal Esthetician',
      experience: '8+ Years Experience (Illustrative)',
      available: true,
      availabilitySummary: 'Tue – Sun · 12:00 PM – 7:30 PM',
      image: 'assets/images/expert-hira-mahmood.jpg',
      specializations: ['Botanical Barrier Facials', 'Lymphatic Facial Sculpting', 'Pre-Bridal Skin Prep'],
      shortBio: 'Dedicated to calm, barrier-respecting skin health using botanical rose hydrosols and rhythmic sculpting massage.',
      fullBio: 'Hira approaches skincare without harsh stripping protocols. Her signature treatments blend gentle enzymatic resurfacing, lymphatic drainage, and peptide-rich hydration to restore calm clarity ahead of milestones or everyday life.',
      servicesOffered: [
        'Botanical Rose & Peptide Glow Facial (PKR 6,500)',
        'Purifying Express Skin Cleanup (PKR 3,800)'
      ],
      defaultService: 'Botanical Rose & Peptide Glow Facial (PKR 6,500)'
    },
    {
      id: 'zainab-raza',
      dept: 'makeup',
      deptLabel: 'Bridal & Event Makeup',
      name: 'Zainab Raza',
      title: 'Senior Bridal & Editorial Artist',
      experience: '10+ Years Experience (Illustrative)',
      available: true,
      availabilitySummary: 'Wed – Sun · By Appointment',
      image: 'assets/images/expert-zainab-raza.jpg',
      specializations: ['Couture Bridal Artistry', 'Engagement & Nikah Glam', 'Skin-True Luminosity'],
      shortBio: 'Renowned for breathable, skin-true bridal complexion layering that photographs with timeless grace in daylight or ballroom light.',
      fullBio: 'Over a decade of bridal and editorial work has shaped Zainab’s signature philosophy: makeup should elevate natural bone structure rather than mask it. Every bridal session includes custom undertone matching and jewelry-harmony styling.',
      servicesOffered: [
        'Signature Baraat / Walima Bridal Makeup (PKR 38,000)',
        'Engagement & Nikah Signature Glam (PKR 18,500)',
        'Soft Rose Evening & Party Makeup (PKR 11,000)'
      ],
      defaultService: 'Engagement & Nikah Signature Glam (PKR 18,500)'
    },
    {
      id: 'mahnoor-nasir',
      dept: 'nails',
      deptLabel: 'Nail & Hand Spa',
      name: 'Mahnoor Nasir',
      title: 'Senior Nail & Hand Spa Artist',
      experience: '6+ Years Experience (Illustrative)',
      available: true,
      availabilitySummary: 'Tue – Sun · 11:00 AM – 6:30 PM',
      image: 'assets/images/expert-mahnoor-nasir.jpg',
      specializations: ['Micro-French & Pearl Nail Art', 'Champagne Rose Spa Manicure', 'Botanical Pedicure Care'],
      shortBio: 'Crafts minimalist micro-French manicures, glazed pearl finishes, and restorative rosewater hand and foot rituals.',
      fullBio: 'Mahnoor combines hospital-grade tool sterilization with delicate brushwork. Whether prepping bridal hands with sheer pearl chrome or delivering a soothing spa pedicure, her station is a quiet haven of detail.',
      servicesOffered: [
        'Champagne Rose Spa Manicure (PKR 3,200)',
        'Velvet Heel & Botanical Spa Pedicure (PKR 4,200)',
        'Minimalist French & Pearl Nail Art (PKR 4,800)'
      ],
      defaultService: 'Minimalist French & Pearl Nail Art (PKR 4,800)'
    },
    {
      id: 'sana-khalid',
      dept: 'beauty-care',
      deptLabel: 'Brow & Gentle Care',
      name: 'Sana Khalid',
      title: 'Brow & Gentle Beauty Specialist',
      experience: '7+ Years Experience (Illustrative)',
      available: true,
      availabilitySummary: 'Tue – Sat · 11:00 AM – 6:00 PM',
      image: 'assets/images/expert-sana-khalid.jpg',
      specializations: ['Golden-Ratio Brow Mapping', 'Organic Cotton Threading', 'Sensitive-Skin Rica Waxing'],
      shortBio: 'Specializes in balanced brow architecture and low-temperature waxing protocols tailored for sensitive skin.',
      fullBio: 'Sana is trusted by regular guests for gentle precision. Using organic cotton thread, custom botanical brow tints, and colophony-free liposoluble wax, she ensures minimal redness and naturally lifted arches.',
      servicesOffered: [
        'Bespoke Brow Mapping, Shaping & Tint (PKR 2,400)',
        'Full-Face & Upper-Lip Organic Threading (PKR 1,500)',
        'Sensitive-Skin Rica & Rose Waxing Ritual (PKR 3,600)'
      ],
      defaultService: 'Bespoke Brow Mapping, Shaping & Tint (PKR 2,400)'
    },
    {
      id: 'amina-hassan',
      dept: 'bridal',
      deptLabel: 'Bridal Hairstyling',
      name: 'Amina Hassan',
      title: 'Bridal Hair & Couture Stylist',
      experience: '8+ Years Experience (Illustrative)',
      available: false,
      availabilitySummary: 'On Bridal Destination Assignment (Returns Next Month)',
      image: 'assets/images/expert-amina-hassan.jpg',
      specializations: ['Sculpted Bridal Chignons', 'Dupatta & Veil Anchoring', 'Editorial Hollywood Waves'],
      shortBio: 'Creates weightless, romantic bridal updos and waves engineered to hold heavy dupattas comfortably all evening.',
      fullBio: 'Amina bridges editorial softness with structural bridal engineering. Her textured buns, floral braids, and glossy waves stay secure from ceremony through reception without heavy stiffness.',
      servicesOffered: [
        'Couture Bridal Updo & Floral Styling (PKR 12,000)',
        'Editorial Waves & Occasion Styling (PKR 4,000)'
      ],
      defaultService: 'Couture Bridal Updo & Floral Styling (PKR 12,000)'
    }
  ];

  let activeDept = 'all';

  const openBioModal = (expert) => {
    if (!bioModal) return;
    const bookingValue = `${expert.name} — ${expert.title}`;
    bioRole.textContent = `${expert.deptLabel} · ${expert.title}`;
    bioName.textContent = expert.name;
    bioExp.textContent = expert.experience;
    bioSchedule.textContent = expert.availabilitySummary;
    bioFullText.textContent = expert.fullBio;

    bioSpecs.innerHTML = expert.specializations
      .map((sp) => `<span class="spec-chip">${sp}</span>`)
      .join('');

    bioServices.innerHTML = expert.servicesOffered
      .map((srv) => `<li>${srv}</li>`)
      .join('');

    if (expert.available) {
      bioAvail.innerHTML = '<span class="status-pill status-pill--available">Available for Booking</span>';
      bioBookBtn.disabled = false;
      bioBookBtn.textContent = `Book with ${expert.name}`;
      bioBookBtn.setAttribute('data-expert', bookingValue);
      bioBookBtn.setAttribute('data-service', expert.defaultService);
    } else {
      bioAvail.innerHTML = '<span class="status-pill status-pill--unavailable">Currently Unavailable</span>';
      bioBookBtn.disabled = true;
      bioBookBtn.textContent = 'Currently Unavailable';
      bioBookBtn.removeAttribute('data-expert');
      bioBookBtn.removeAttribute('data-service');
    }

    bioModal.classList.add('is-open');
    bioModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeBioModal = () => {
    if (!bioModal) return;
    bioModal.classList.remove('is-open');
    bioModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  bioCloseBtns.forEach((btn) => btn.addEventListener('click', closeBioModal));
  if (bioBookBtn) {
    bioBookBtn.addEventListener('click', () => closeBioModal());
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bioModal && bioModal.classList.contains('is-open')) {
      closeBioModal();
    }
  });

  const renderExperts = () => {
    const onlyAvailable = availOnlyToggle ? availOnlyToggle.checked : false;

    const filtered = EXPERTS_DATA.filter((exp) => {
      const matchesDept = activeDept === 'all' || exp.dept === activeDept;
      const matchesAvail = !onlyAvailable || exp.available;
      return matchesDept && matchesAvail;
    });

    if (rosterCounter) {
      rosterCounter.textContent = `Showing ${filtered.length} of ${EXPERTS_DATA.length} specialists`;
    }

    rosterGrid.innerHTML = filtered
      .map((exp) => {
        const bookingValue = `${exp.name} — ${exp.title}`;
        return `
          <article class="artisan-card ${exp.available ? '' : 'artisan-card--unavailable'}" data-expert-id="${exp.id}">
            <div class="artisan-card__media">
              <img src="${exp.image}" alt="${exp.name} — ${exp.title}" loading="lazy" />
              <span class="artisan-card__dept">${exp.deptLabel}</span>
              <span class="artisan-card__status ${exp.available ? 'is-available' : 'is-unavailable'}">
                ${exp.available ? 'Available' : 'Unavailable'}
              </span>
            </div>

            <div class="artisan-card__body">
              <div class="artisan-card__header">
                <div>
                  <p class="artisan-card__title">${exp.title}</p>
                  <h3 class="artisan-card__name">${exp.name}</h3>
                </div>
                <span class="artisan-card__exp">${exp.experience}</span>
              </div>

              <p class="artisan-card__bio">${exp.shortBio}</p>

              <div class="artisan-card__block">
                <span class="artisan-card__label">Specializations</span>
                <div class="spec-chips">
                  ${exp.specializations.map((s) => `<span class="spec-chip">${s}</span>`).join('')}
                </div>
              </div>

              <div class="artisan-card__block">
                <span class="artisan-card__label">Services Offered</span>
                <ul class="artisan-card__services">
                  ${exp.servicesOffered.map((srv) => `<li>${srv}</li>`).join('')}
                </ul>
              </div>

              <div class="artisan-card__availability">
                <strong>Schedule:</strong> <span>${exp.availabilitySummary}</span>
              </div>

              <div class="artisan-card__actions">
                <button type="button" class="btn btn--outline btn--sm" data-open-bio="${exp.id}">
                  Full Bio
                </button>
                ${
                  exp.available
                    ? `<button type="button" class="btn btn--primary btn--sm" data-open-booking data-expert="${bookingValue}" data-service="${exp.defaultService}">Book with ${exp.name.split(' ')[0]}</button>`
                    : `<button type="button" class="btn btn--sm catalog-card__disabled-btn" disabled aria-disabled="true">Unavailable</button>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  };

  rosterGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-bio]');
    if (!btn) return;
    const id = btn.getAttribute('data-open-bio');
    const found = EXPERTS_DATA.find((x) => x.id === id);
    if (found) openBioModal(found);
  });

  deptButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      deptButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      activeDept = btn.getAttribute('data-expert-dept') || 'all';
      renderExperts();
    });
  });

  if (availOnlyToggle) {
    availOnlyToggle.addEventListener('change', renderExperts);
  }

  renderExperts();
});
