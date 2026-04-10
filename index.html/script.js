document.body.classList.add("js-ready");

const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll(".section")];
const projectModal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech = document.getElementById("modalTech");
const modalGithub = document.getElementById("modalGithub");
const modalDemo = document.getElementById("modalDemo");
const assistantReply = document.getElementById("assistantReply");

const projects = {
  weather: {
    title: "Weather AI App",
    image: "./assets/images/weather-app.png",
    description:
      "A weather application that presents forecasts through a clean dashboard, dynamic visuals, and location-based updates. It helps users quickly understand conditions, temperature, wind, and atmosphere while exploring a more polished digital weather experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/richnmanana-web/ZIMBABWE-WEB.git",
    demo: ""
  },
  studio: {
    title: "AI Studio",
    image: "./assets/images/ai-studio.jpeg",
    description:
      "A studio-inspired website concept built to showcase strong typography, modern composition, and creative presentation. The project focuses on elegant structure, sharp visual hierarchy, and a confident landing-page experience for a digital brand.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/richnmanana-web/WEBSITE1.git",
    demo: ""
  },
  trading: {
    title: "Digital Studio for Trading",
    image: "./assets/images/trading-site.png",
    description:
      "A trading platform concept designed around clarity, dashboards, and fast information access. The project highlights market-focused sections, strong calls to action, and an interface style aimed at making complex financial content feel organized.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/richnmanana-web/website.git",
    demo: ""
  }
};

const assistantAnswers = {
  "Who is Rich?":
    "Rich Manana is a creative developer focused on interactive front-end experiences, thoughtful design, and modern AI-supported web projects.",
  "What does he build?":
    "He builds portfolio sites, creative interfaces, landing pages, and modern digital experiences that feel polished and user-friendly.",
  "What tech does he use?":
    "His main tools include HTML, CSS, JavaScript, Python, and AI tools that support both development and creative experimentation."
};

navToggle?.addEventListener("click", () => {
  const isOpen = navMenu?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    const currentId = `#${entry.target.id}`;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === currentId);
    });
  });
}, { threshold: 0.45 });

sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

document.querySelectorAll("[data-assistant-question]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-assistant-question") || "";
    assistantReply.textContent = assistantAnswers[key] || assistantReply.textContent;
  });
});

function openModal(project) {
  modalImage.src = project.image;
  modalImage.alt = `${project.title} preview`;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalGithub.href = project.github;
  modalTech.innerHTML = "";

  project.tech.forEach((item) => {
    const tag = document.createElement("span");
    tag.textContent = item;
    modalTech.append(tag);
  });

  if (project.demo) {
    modalDemo.href = project.demo;
    modalDemo.style.display = "inline-flex";
  } else {
    modalDemo.style.display = "none";
  }

  projectModal?.classList.add("is-open");
  projectModal?.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  projectModal?.classList.remove("is-open");
  projectModal?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    const projectKey = card.getAttribute("data-project");
    const project = projectKey ? projects[projectKey] : null;

    if (project) {
      openModal(project);
    }
  });
});

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeModal);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});
