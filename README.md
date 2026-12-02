# ROSAVELLE STUDIO — Official Multi-Page Website

**Tagline:** *Where Beauty Meets Elegance*

A complete six-page editorial beauty, hair, bridal, and skincare salon website built with semantic HTML5, modular CSS3, and vanilla JavaScript.

---

## Project Structure

```text
rosavelle-studio/
├── index.html              # Home page (Hero, Philosophy, Featured Services, Packages, Experts, Gallery, Testimonials, Offers)
├── about.html              # About Us (Brand Story, Mission & Vision, Beauty Philosophy, Hygiene Standards, Sanctuary)
├── services.html           # Services & Menu (19 treatments across 6 departments, live search, category filters, details modal, FAQ)
├── experts.html            # Our Experts (6 specialist profiles, department/availability filters, full bio modal, direct booking)
├── gallery.html            # Lookbook Gallery (18 editorial lookbook plates, category filters, keyboard-accessible fullscreen lightbox)
├── contact.html            # Contact & Appointments (Direct channels, hours, location map placeholder, validated inquiry form, FAQ)
├── README.md               # Project documentation & setup guide
├── css/
│   ├── style.css           # Brand tokens, Cormorant Garamond + Manrope typography, layout components & modals
│   └── responsive.css      # Desktop, tablet, and mobile breakpoints + accessible touch-target sizing
├── js/
│   ├── config.js           # Centralized studio placeholders & planned Supabase backend adapter
│   ├── navigation.js       # Sticky header, active link highlighting & mobile navigation drawer
│   ├── booking.js          # Shared appointment modal, specialist/service preselection & validation
│   ├── services.js         # Live service search, category/availability filtering, details modal & deep-link support
│   ├── experts.js          # Specialist roster rendering, department filter, bio modal & booking prefill
│   ├── gallery.js          # Category filtering & fullscreen keyboard lightbox (ArrowLeft, ArrowRight, Escape)
│   ├── contact.js          # Contact form client-side validation, WhatsApp config link & FAQ accordion
│   └── main.js             # IntersectionObserver scroll-reveal initialization
└── assets/
    ├── icons/
    │   └── rose-emblem.jpg
    └── images/             # 40 bespoke editorial SVG lookbook, service, expert & studio visual assets
```

---

## Local Setup & Preview Instructions

No build step, bundler, or external runtime dependency is required.

1. **Extract the Archive:** Unzip `rosavelle-studio-final.zip` into any local directory.
2. **Option A — Local HTTP Server (Recommended):**
   Run a lightweight local server from inside the `rosavelle-studio/` folder so relative paths and deep-link hashes behave identically to production hosting:
   ```bash
   cd rosavelle-studio
   python3 -m http.server 8080
   ```
   Open `http://localhost:8080/index.html` in your browser.
3. **Option B — Direct Browser Open:**
   Double-click `index.html` to open directly in any modern browser (Chrome, Firefox, Safari, Edge).

---

## Configuration & Backend Integration Notes

- **Centralized Settings (`js/config.js`):** Update placeholder phone numbers, WhatsApp international number, email address, and studio address before production launch.
- **Form & Booking Behavior:** Both the shared **Book Appointment** modal (`js/booking.js`) and the **Contact Inquiry Form** (`js/contact.js`) perform full client-side validation and display transparent demo confirmation messages without claiming server-side persistence until the planned Supabase backend endpoint is configured (`endpointConfigured: true`).
- **Illustrative Demo Content:** Sample PKR pricing, specialist profiles, studio reviews, and editorial lookbook plates are clearly labeled as illustrative demo content.
