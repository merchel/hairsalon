const serviceDetails = {
  haircut: {
    title: "Women’s Haircut",
    description: "A precision haircut shaped around your face, texture, lifestyle, and styling preferences.",
    process: "Consultation, cleansing ritual, detailed wet and dry cutting, face-framing refinement, and a polished blowout.",
    result: "Balanced shape, healthier ends, better movement, and a style that feels easier to wear every day.",
    duration: "Approximately 75 minutes",
    price: "$105+",
    maintenance: "Book every 8 to 12 weeks, use heat protection, and refresh face-framing pieces as your shape grows."
  },
  coloring: {
    title: "Hair Coloring",
    description: "Custom permanent or demi-permanent color for depth, shine, gray blending, or tonal change.",
    process: "Color consultation, formula design, careful application, processing, gloss finish, and style-out.",
    result: "Rich tone, enhanced shine, even coverage, and a softer finish that complements your skin tone.",
    duration: "2 to 2.5 hours",
    price: "$185+",
    maintenance: "Refresh every 6 to 8 weeks and use color-safe shampoo with a weekly moisture mask."
  },
  balayage: {
    title: "Balayage",
    description: "Hand-painted brightness for dimensional, sun-kissed color with a graceful grow-out.",
    process: "Placement mapping, hand painting, bond support, toner, gloss seal, and soft wave styling.",
    result: "Natural-looking brightness, depth at the root, and luminous dimension through the ends.",
    duration: "3 to 4 hours",
    price: "$285+",
    maintenance: "Gloss every 8 to 10 weeks and schedule a full refresh every 4 to 6 months."
  },
  highlights: {
    title: "Highlights",
    description: "Foil lightening for brighter blonding, soft dimension, or precise placement around the face.",
    process: "Custom foil pattern, lightening, toner, bond-building care, gloss, and finished styling.",
    result: "Balanced brightness with clean tone, movement, and a polished salon finish.",
    duration: "3 hours",
    price: "$255+",
    maintenance: "Use purple shampoo only as recommended and return every 8 to 12 weeks for upkeep."
  },
  extensions: {
    title: "Hair Extensions",
    description: "Luxury length and fullness with a method chosen for your hair density, goals, and lifestyle.",
    process: "Consultation, color matching, method selection, installation appointment, blending cut, and styling.",
    result: "Fuller, longer hair with seamless movement and a natural finish.",
    duration: "Consultation 45 minutes, installation varies",
    price: "Consultations from $65",
    maintenance: "Brush gently, sleep in a loose braid, avoid oils at attachment points, and move up as scheduled."
  },
  treatment: {
    title: "Hair Treatment",
    description: "A restorative ritual for dryness, breakage, dullness, or stressed color-treated hair.",
    process: "Hair diagnosis, cleansing, targeted treatment, steam infusion, gloss support, and finishing style.",
    result: "Softer texture, improved shine, reduced frizz, and hair that feels more resilient.",
    duration: "60 minutes",
    price: "$95+",
    maintenance: "Use professional home care and repeat monthly during seasonal dryness or color services."
  },
  blowout: {
    title: "Blowout Styling",
    description: "A refined style service for events, photos, meetings, weekends, or confidence on demand.",
    process: "Cleanse, prep, round-brush blowout, hot-tool refinement, and humidity-conscious finishing.",
    result: "Smooth volume, soft movement, lasting shine, and a camera-ready finish.",
    duration: "45 to 60 minutes",
    price: "$70+",
    maintenance: "Sleep on a silk pillowcase, use dry shampoo at the roots, and avoid heavy oils."
  },
  bridal: {
    title: "Bridal Hair",
    description: "Elegant wedding styling designed for your dress, venue, photos, and personal style.",
    process: "Inspiration review, trial styling, shape refinement, wedding-day prep, pinning, and veil placement.",
    result: "Romantic, polished hair that photographs beautifully and lasts through the celebration.",
    duration: "90 minutes for wedding-day styling",
    price: "$165+",
    maintenance: "Arrive with clean, dry hair as instructed and bring accessories to the trial."
  }
};

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");
const headerActions = document.querySelector(".header-actions");
const serviceModal = document.querySelector("#service-modal");
const lightbox = document.querySelector("#lightbox");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 32);
  document.querySelectorAll(".parallax").forEach((item) => {
    item.style.transform = `translateY(${window.scrollY * 0.08}px) scale(1.04)`;
  });
});

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  headerActions.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a, .header-actions a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    headerActions.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));

function openServiceModal(key) {
  const data = serviceDetails[key];
  if (!data) return;
  document.querySelector("#modal-title").textContent = data.title;
  document.querySelector("#modal-description").textContent = data.description;
  document.querySelector("#modal-process").textContent = data.process;
  document.querySelector("#modal-result").textContent = data.result;
  document.querySelector("#modal-duration").textContent = data.duration;
  document.querySelector("#modal-price").textContent = data.price;
  document.querySelector("#modal-maintenance").textContent = data.maintenance;
  serviceModal.classList.add("active");
  serviceModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeServiceModal() {
  serviceModal.classList.remove("active");
  serviceModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => openServiceModal(card.dataset.service));
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", closeServiceModal);
});

document.querySelectorAll(".filter-row button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-row button.active").classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".gallery-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll(".gallery-card").forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.dataset.image;
    const title = card.dataset.title;
    const preview = lightbox.querySelector("img");
    preview.src = image;
    preview.alt = title;
    lightbox.querySelector("p").textContent = title;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  lightbox.querySelector("img").src = "";
  document.body.classList.remove("modal-open");
}

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.classList.contains("lightbox-close")) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeServiceModal();
    closeLightbox();
  }
});

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.querySelector(".form-note").textContent = "Thank you. Luna Hair Studio will follow up shortly to confirm your consultation.";
  event.currentTarget.reset();
});
