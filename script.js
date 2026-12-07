document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     1. STICKY NAVBAR & MOBILE HAMBURGER MENU
     ========================================= */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const allNavLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // Highlight active section on scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        allNavLinks.forEach((a) => a.classList.remove("active"));
        const activeLink = document.querySelector(`.nav-link[href="#${sec.id}"]`);
        if (activeLink) activeLink.classList.add("active");
      }
    });
  });

  /* =========================================
     2. SERVICES DATA & INTERACTIVE CAROUSEL
     ========================================= */
  const servicesData = [
    {
      name: "Engine Repair",
      price: "500,000 UZS",
      desc: "Precision mechanical overhaul, timing chain calibration, cylinder head servicing, and performance restoration.",
      img: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=800&q=80",
      includes: ["Compression & leak-down testing", "Timing & valvetrain inspection", "OEM gasket & seal replacement", "Dyno & road telemetry check"]
    },
    {
      name: "Oil Change",
      price: "150,000 UZS",
      desc: "Full-synthetic ester lubricant exchange paired with genuine OEM oil filter replacement and fluid top-up.",
      img: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=800&q=80",
      includes: ["Premium synthetic motor oil", "Genuine OEM oil filter", "Drain plug washer renewal", "Service interval computer reset"]
    },
    {
      name: "Computer Diagnostics",
      price: "100,000 UZS",
      desc: "Dealer-level OBD-II and ECU telemetry scan to pinpoint electronic, sensor, and powertrain fault codes.",
      img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
      includes: ["Full ECU & module fault scan", "Live sensor data stream analysis", "Battery & alternator load test", "Printed digital diagnostic report"]
    },
    {
      name: "Brake System Repair",
      price: "250,000 UZS",
      desc: "Ceramic brake pad installation, rotor resurfacing, caliper servicing, and high-boiling-point DOT fluid flush.",
      img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
      includes: ["Pad & rotor micrometer check", "Caliper slide lubrication", "ABS sensor inspection", "Hydraulic brake fluid bleed"]
    },
    {
      name: "Suspension Repair",
      price: "300,000 UZS",
      desc: "Adaptive damper, air-suspension, control arm, and bushing restoration for whisper-quiet luxury ride comfort.",
      img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80",
      includes: ["Shock absorber & air-strut test", "Ball joint & bushing inspection", "Steering rack play evaluation", "3D geometry alignment check"]
    },
    {
      name: "Transmission Service",
      price: "450,000 UZS",
      desc: "Automatic, dual-clutch (DCT), and AWD transfer case fluid exchange, pan filter renewal, and mechatronic adaptation.",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
      includes: ["OEM ATF / DCT fluid flush", "Internal transmission filter swap", "Pan magnet cleaning", "Shift-point software adaptation"]
    },
    {
      name: "Air Conditioning",
      price: "200,000 UZS",
      desc: "Automated R134a / R1234yf refrigerant recharge, UV leak detection, compressor check, and antibacterial cabin treatment.",
      img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80",
      includes: ["Precision refrigerant evacuation & recharge", "Compressor pressure diagnostics", "UV dye micro-leak check", "Evaporator ozone sanitization"]
    },
    {
      name: "Car Detailing",
      price: "350,000 UZS",
      desc: "Multi-stage paint decontamination, machine gloss polishing, and deep Nappa leather conditioning.",
      img: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=800&q=80",
      includes: ["Clay-bar paint decontamination", "Single-stage swirl removal polish", "Steam interior & leather care", "Hydrophobic sealant application"]
    },
    {
      name: "Tire Replacement",
      price: "120,000 UZS",
      desc: "Touchless rim-safe tire mounting, high-speed laser wheel balancing, and TPMS sensor calibration.",
      img: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80",
      includes: ["Scratch-free alloy wheel mounting", "Computerized dynamic balancing", "Valve stem & TPMS check", "Torque-wrench lug tightening"]
    },
    {
      name: "Car Wash",
      price: "80,000 UZS",
      desc: "pH-neutral snow-foam hand wash, microfiber drying, wheel barrel cleaning, and interior vacuuming.",
      img: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80",
      includes: ["Two-bucket pH-neutral foam wash", "Alloy wheel & tire satin dressing", "Streak-free interior glass cleaning", "Cabin vacuum & dashboard wipe"]
    }
  ];

  const servicesTrack = document.getElementById("servicesTrack");
  const servicesViewport = document.getElementById("servicesViewport");
  const servicePrev = document.getElementById("servicePrev");
  const serviceNext = document.getElementById("serviceNext");

  // Render service cards
  servicesData.forEach((srv, idx) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.innerHTML = `
      <div class="service-img-wrap">
        <img src="${srv.img}" alt="${srv.name}" loading="lazy" />
        <span class="service-price-tag">From ${srv.price}</span>
      </div>
      <div class="service-body">
        <h3>${srv.name}</h3>
        <p>${srv.desc}</p>
        <button type="button" class="btn btn-outline btn-full view-details-btn" data-index="${idx}">
          View Details
        </button>
      </div>
    `;
    servicesTrack.appendChild(card);
  });

  let currentSlide = 0;

  function getVisibleCards() {
    if (window.innerWidth <= 680) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function updateCarousel() {
    const cards = servicesTrack.querySelectorAll(".service-card");
    if (!cards.length) return;
    const visible = getVisibleCards();
    const maxIndex = Math.max(0, cards.length - visible);
    currentSlide = Math.min(Math.max(currentSlide, 0), maxIndex);

    const cardWidth = cards[0].offsetWidth;
    const gap = 24;
    const offset = currentSlide * (cardWidth + gap);
    servicesTrack.style.transform = `translateX(-${offset}px)`;
  }

  servicePrev.addEventListener("click", () => {
    currentSlide--;
    updateCarousel();
  });

  serviceNext.addEventListener("click", () => {
    currentSlide++;
    updateCarousel();
  });

  window.addEventListener("resize", updateCarousel);

  // Drag & Mobile Touch Swipe Support
  let isDragging = false;
  let startX = 0;
  let deltaX = 0;

  const startDrag = (clientX) => {
    isDragging = true;
    startX = clientX;
    deltaX = 0;
    servicesTrack.style.transition = "none";
  };

  const moveDrag = (clientX) => {
    if (!isDragging) return;
    deltaX = clientX - startX;
    const cards = servicesTrack.querySelectorAll(".service-card");
    const cardWidth = cards[0].offsetWidth + 24;
    const baseOffset = currentSlide * cardWidth;
    servicesTrack.style.transform = `translateX(-${baseOffset - deltaX}px)`;
  };

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    servicesTrack.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
    if (deltaX < -60) {
      currentSlide++;
    } else if (deltaX > 60) {
      currentSlide--;
    }
    updateCarousel();
  };

  servicesViewport.addEventListener("mousedown", (e) => {
    if (e.target.closest("button")) return;
    startDrag(e.clientX);
  });
  window.addEventListener("mousemove", (e) => moveDrag(e.clientX));
  window.addEventListener("mouseup", endDrag);

  servicesViewport.addEventListener("touchstart", (e) => {
    startDrag(e.touches[0].clientX);
  }, { passive: true });
  servicesViewport.addEventListener("touchmove", (e) => {
    moveDrag(e.touches[0].clientX);
  }, { passive: true });
  servicesViewport.addEventListener("touchend", endDrag);

  /* =========================================
     3. SERVICE DETAILS MODAL & PRICING SELECT
     ========================================= */
  const serviceModal = document.getElementById("serviceModal");
  const closeServiceModal = document.getElementById("closeServiceModal");
  const modalServiceImg = document.getElementById("modalServiceImg");
  const modalServicePrice = document.getElementById("modalServicePrice");
  const modalServiceTitle = document.getElementById("modalServiceTitle");
  const modalServiceDesc = document.getElementById("modalServiceDesc");
  const modalServiceIncludes = document.getElementById("modalServiceIncludes");
  const modalBookBtn = document.getElementById("modalBookBtn");
  const serviceSelect = document.getElementById("serviceSelect");

  servicesTrack.addEventListener("click", (e) => {
    const btn = e.target.closest(".view-details-btn");
    if (!btn) return;
    const srv = servicesData[Number(btn.dataset.index)];
    modalServiceImg.src = srv.img;
    modalServiceImg.alt = srv.name;
    modalServicePrice.textContent = `Starting at ${srv.price}`;
    modalServiceTitle.textContent = srv.name;
    modalServiceDesc.textContent = srv.desc;
    modalServiceIncludes.innerHTML = srv.includes.map((item) => `<li>${item}</li>`).join("");
    modalBookBtn.dataset.service = srv.name;
    serviceModal.classList.add("open");
    serviceModal.setAttribute("aria-hidden", "false");
  });

  closeServiceModal.addEventListener("click", () => {
    serviceModal.classList.remove("open");
    serviceModal.setAttribute("aria-hidden", "true");
  });

  serviceModal.addEventListener("click", (e) => {
    if (e.target === serviceModal) {
      serviceModal.classList.remove("open");
    }
  });

  modalBookBtn.addEventListener("click", () => {
    serviceSelect.value = modalBookBtn.dataset.service || "";
    serviceModal.classList.remove("open");
  });

  document.querySelectorAll(".select-plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      serviceSelect.value = btn.dataset.plan || "";
    });
  });

  /* =========================================
     4. GALLERY FILTERING & LIGHTBOX
     ========================================= */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let currentGalleryIdx = 0;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      galleryItems.forEach((item) => {
        if (filter === "all" || item.dataset.category === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  function openLightbox(index) {
    currentGalleryIdx = index;
    const item = galleryItems[currentGalleryIdx];
    const img = item.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = item.dataset.caption;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener("click", () => openLightbox(idx));
  });

  lightboxClose.addEventListener("click", () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  });

  lightboxPrev.addEventListener("click", () => {
    currentGalleryIdx = (currentGalleryIdx - 1 + galleryItems.length) % galleryItems.length;
    openLightbox(currentGalleryIdx);
  });

  lightboxNext.addEventListener("click", () => {
    currentGalleryIdx = (currentGalleryIdx + 1) % galleryItems.length;
    openLightbox(currentGalleryIdx);
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });

  /* =========================================
     5. BOOKING FORM VALIDATION & PREVIEW
     ========================================= */
  const bookingForm = document.getElementById("bookingForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookingSummaryText = document.getElementById("bookingSummaryText");
  const resetBookingBtn = document.getElementById("resetBookingBtn");
  const preferredDateInput = document.getElementById("preferredDate");

  // Prevent selecting past dates
  const today = new Date().toISOString().split("T")[0];
  preferredDateInput.setAttribute("min", today);

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("phoneNumber").value.trim();
    const car = document.getElementById("carModel").value.trim();
    const service = serviceSelect.value;
    const date = preferredDateInput.value;
    const time = document.getElementById("preferredTime").value;

    // Clear previous errors
    document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));
    let isValid = true;

    if (name.length < 2) {
      document.getElementById("errName").textContent = "Please enter your full name.";
      isValid = false;
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 9) {
      document.getElementById("errPhone").textContent = "Please enter a valid phone number (at least 9 digits).";
      isValid = false;
    }

    if (car.length < 2) {
      document.getElementById("errCar").textContent = "Please enter your car brand and model.";
      isValid = false;
    }

    if (!service) {
      document.getElementById("errService").textContent = "Please select a service.";
      isValid = false;
    }

    if (!date) {
      document.getElementById("errDate").textContent = "Please select a preferred date.";
      isValid = false;
    }

    if (!time) {
      document.getElementById("errTime").textContent = "Please select a preferred time.";
      isValid = false;
    }

    if (!isValid) return;

    bookingSummaryText.innerHTML = `
      Thank you, <strong>${name}</strong>. Your request for <strong>${service}</strong> on your <strong>${car}</strong> is scheduled for <strong>${date}</strong> at <strong>${time}</strong>.
    `;

    bookingForm.hidden = true;
    bookingSuccess.hidden = false;
  });

  resetBookingBtn.addEventListener("click", () => {
    bookingForm.reset();
    bookingSuccess.hidden = true;
    bookingForm.hidden = false;
  });

  /* =========================================
     6. CUSTOMER REVIEWS CAROUSEL
     ========================================= */
  const reviewsData = [
    {
      name: "Sardor Rakhimov",
      car: "BMW M5 Competition",
      stars: "★★★★★",
      text: "Unmatched professionalism in Tashkent. They diagnosed an adaptive suspension issue in 30 minutes that two other shops missed, and returned my M5 spotless.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Malika Usmanova",
      car: "Mercedes-Benz GLE 450",
      stars: "★★★★★",
      text: "The Premium Package is worth every so’m. Transparent UZS pricing, genuine OEM filters, and the interior detailing made the Nappa leather look brand new.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Jamshid Tursunov",
      car: "Lexus LX 600",
      stars: "★★★★★",
      text: "Cleanest workshop I have ever visited. They sent photos of every worn brake component before replacing it, and finished right on schedule.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Aziza Karimova",
      car: "Porsche Macan GTS",
      stars: "★★★★★",
      text: "Booked my PDK transmission service and ceramic wash online. The concierge lounge and level of care make Aurelia Motors feel like a five-star hotel for cars.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    }
  ];

  const reviewsSlider = document.getElementById("reviewsSlider");
  const reviewPrev = document.getElementById("reviewPrev");
  const reviewNext = document.getElementById("reviewNext");
  let reviewIndex = 0;

  function renderReviews() {
    const count = window.innerWidth <= 680 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
    reviewsSlider.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const item = reviewsData[(reviewIndex + i) % reviewsData.length];
      const card = document.createElement("div");
      card.className = "review-card glass-card";
      card.innerHTML = `
        <div>
          <div class="review-stars">${item.stars}</div>
          <p class="review-text">"${item.text}"</p>
        </div>
        <div class="review-author">
          <img src="${item.avatar}" alt="${item.name}" />
          <div>
            <h4>${item.name}</h4>
            <span>${item.car}</span>
          </div>
        </div>
      `;
      reviewsSlider.appendChild(card);
    }
  }

  reviewPrev.addEventListener("click", () => {
    reviewIndex = (reviewIndex - 1 + reviewsData.length) % reviewsData.length;
    renderReviews();
  });

  reviewNext.addEventListener("click", () => {
    reviewIndex = (reviewIndex + 1) % reviewsData.length;
    renderReviews();
  });

  window.addEventListener("resize", renderReviews);
  renderReviews();

  /* =========================================
     7. FAQ ACCORDION
     ========================================= */
  const accordionItems = document.querySelectorAll(".accordion-item");

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    const body = item.querySelector(".accordion-body");

    header.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      accordionItems.forEach((other) => {
        other.classList.remove("active");
        other.querySelector(".accordion-header").setAttribute("aria-expanded", "false");
        other.querySelector(".accordion-body").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("active");
        header.setAttribute("aria-expanded", "true");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });
});