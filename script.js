console.log("jantonio.dev online");

/* =========================================
   REVEAL ANIMATIONS
========================================= */

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -60px 0px",
  },
);

reveals.forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 35, 180)}ms`;
  revealObserver.observe(element);
});

/* =========================================
   COUNTERS
========================================= */

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);

    const eased = 1 - Math.pow(1 - progress, 3);

    const value = Math.floor(target * eased);

    counter.textContent = value.toLocaleString("en-US");

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counter.textContent = target.toLocaleString("en-US");
    }
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.5,
  },
);

counters.forEach((counter) => {
  counterObserver.observe(counter);
});

/* =========================================
   TERMINAL TYPING
========================================= */

const commandObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;

      if (element.dataset.typed === "true") return;

      element.dataset.typed = "true";

      const text = element.dataset.text || "";

      let index = 0;

      element.textContent = "";

      function type() {
        if (index < text.length) {
          element.textContent += text.charAt(index);
          index++;

          setTimeout(type, 22);
        }
      }

      type();

      commandObserver.unobserve(element);
    });
  },
  {
    threshold: 0.55,
  },
);

document.querySelectorAll(".terminal-command").forEach((command) => {
  commandObserver.observe(command);
});

/* =========================================
   LANGUAGES
========================================= */

const translations = {
  en: {
    profileRole: "Systems Engineer",

    chipSystems: "Systems",
    chipInfra: "Infrastructure",
    chipAutomation: "Automation",

    heroTitle: "Building production systems, infrastructure and automation.",

    heroQuote:
      "I may not know it yet, but that does not mean I will not do it well.",

    heroLeadA:
      "Systems Engineer focused on software development, infrastructure, automation and production environments.",

    heroLeadB: "Currently maintaining a logistics platform handling more than",

    monthlyShipments: "monthly deliveries",

    btnProduction: "View Production Work",
    btnContact: "Contact",

    miniFocus: "focus: production systems",
    miniStatus: "status: building",

    levelOperational: "Operational",
    levelExperienced: "Experienced",
    levelSpecialized: "Specialized",

    problemSolving: "Problem Solving",

    current: "current",
    experience: "experience",
    internship: "internship",

    formalEducation: "formal education",
    certifications: "certifications",
    currentCerts: "Current Certifications",
    currentlyStudying: "Currently Studying",

    databases: "Databases",

    productionBadge: "PRODUCTION",

    statVolume: "Volume",
    statUsers: "Users",
    statDrivers: "Drivers",

    deliveriesMonth: "deliveries / month",
    operationalUsers: "operational users",
    approx: "approx.",

    duocDegree: "Computer Engineering · 2019 — 2023",

    duocTitle: "Graduated as Computer Engineer",
  },

  es: {
    profileRole: "Ingeniero en Informática",

    chipSystems: "Sistemas",
    chipInfra: "Infraestructura",
    chipAutomation: "Automatización",

    heroTitle: "Capacidad de sacar adelante sistemas reales.",

    heroQuote: "No sé hacerlo aún, pero eso no significa que no lo haga bien.",

    heroLeadA:
      "Ingeniero en Informática enfocado en desarrollo de software, infraestructura, automatización y entornos productivos.",

    heroLeadB:
      "Actualmente mantengo una plataforma logística que gestiona más de",

    monthlyShipments: "envíos mensuales",

    btnProduction: "Ver Producción",
    btnContact: "Contacto",

    miniFocus: "foco: sistemas en producción",
    miniStatus: "estado: construyendo",

    levelOperational: "Operativo",
    levelExperienced: "Experimentado",
    levelSpecialized: "Especializado",

    problemSolving: "Resolución de Problemas",

    current: "actual",
    experience: "experiencia",
    internship: "práctica",

    formalEducation: "educación formal",
    certifications: "certificaciones",
    currentCerts: "Certificaciones Actuales",
    currentlyStudying: "Actualmente Estudiando",

    databases: "Bases de Datos",

    productionBadge: "PRODUCCIÓN",

    statVolume: "Volumen",
    statUsers: "Usuarios",
    statDrivers: "Conductores",

    deliveriesMonth: "envíos / mes",
    operationalUsers: "usuarios operativos",
    approx: "aprox.",

    duocDegree: "Ingeniería en Informática · 2019 — 2023",

    duocTitle: "Titulado como Ingeniero en Informática",
  },
};

/* =========================================
   LANGUAGE SWITCHER
========================================= */

const langToggle = document.getElementById("langToggle");

function applyLanguage(lang) {
  const selected = translations[lang];

  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (selected[key]) {
      element.textContent = selected[key];
    }
  });

  if (langToggle) {
    langToggle.textContent = lang === "en" ? "ES" : "EN";
  }

  localStorage.setItem("language", lang);
}

const savedLanguage = localStorage.getItem("language") || "en";

applyLanguage(savedLanguage);

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.lang;

    const next = current === "en" ? "es" : "en";

    applyLanguage(next);
  });
}
