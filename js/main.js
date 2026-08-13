// ============================================================
// CONFIG — edite aqui os seus links de redes sociais
// ============================================================
const CONFIG = {
  github: "https://github.com/KRSarandy",
  linkedin: "https://www.linkedin.com/in/kau%C3%A3-rocha-sarandy-a7b17b376",
  email: "krsarandy@gmail.com",
  projects: {
    jogo: "https://github.com/KRSarandy/Jogo-de-adivinhar",
    siteTech: "https://github.com/KRSarandy/site-contec",
    linux: "https://github.com/KRSarandy/automacao-linux",
    estoque: "https://github.com/KRSarandy/gestao-estoque",
    dashboard: "https://github.com/KRSarandy/dashboard-produtividade",
    portfolio: "https://github.com/KRSarandy/meu-portfolio",
  },
};

const ROLES = [
  "Desenvolvedor em Formação",
  "Estudante de Sistemas de Informação",
  "Entusiasta de Front-end & Back-end",
  "Explorando o mundo DevOps",
];

// ============================================================
// Links sociais
// ============================================================
function setupSocialLinks() {
  const github = [document.getElementById("linkGithub"), document.getElementById("linkGithubCta")];
  const linkedin = [
    document.getElementById("linkLinkedin"),
    document.getElementById("linkLinkedinCta"),
    document.getElementById("linkLinkedinHero"),
  ];
  const email = [document.getElementById("linkEmail")];
  github.forEach((el) => el && (el.href = CONFIG.github));
  linkedin.forEach((el) => el && (el.href = CONFIG.linkedin));
  email.forEach((el) => el && (el.href = `mailto:${CONFIG.email}`));

  document.querySelectorAll("[data-project]").forEach((el) => {
    const url = CONFIG.projects[el.dataset.project];
    if (url) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener";
    }
  });
}

// ============================================================
// Tema (modo escuro / claro)
// ============================================================
function setupTheme() {
  const toggle = document.getElementById("themeToggle");
  const root = document.documentElement;

  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

// ============================================================
// Efeito typewriter
// ============================================================
function setupTypewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = ROLES[roleIndex];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 60);
    } else {
      el.textContent = current.slice(0, --charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
      }
      setTimeout(tick, 32);
    }
  }

  tick();
}

// ============================================================
// Menu mobile
// ============================================================
function setupMenu() {
  const burger = document.getElementById("navBurger");
  const links = document.getElementById("navLinks");

  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    links.classList.toggle("open");
  });

  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      burger.classList.remove("open");
      links.classList.remove("open");
    })
  );
}

// ============================================================
// Scroll reveal
// ============================================================
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 90}ms`;
    observer.observe(el);
  });
}

// ============================================================
// Tooltip nos chips de tech
// ============================================================
function setupTechChips() {
  document.querySelectorAll(".tech-chip").forEach((chip) => {
    chip.addEventListener("mouseenter", () => {
      chip.textContent = chip.dataset.tech;
    });
  });
}

// ============================================================
// Navbar com sombra ao rolar
// ============================================================
function setupNavScroll() {
  const nav = document.querySelector(".nav");
  const onScroll = () => {
    nav.style.boxShadow = window.scrollY > 10 ? "0 10px 30px -18px rgba(0,0,0,0.5)" : "none";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ============================================================
// Ano no rodapé
// ============================================================
function setupYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

// ============================================================
// Init
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  setupSocialLinks();
  setupTheme();
  setupTypewriter();
  setupMenu();
  setupReveal();
  setupTechChips();
  setupNavScroll();
  setupYear();
});
