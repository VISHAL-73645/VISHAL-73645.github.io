/* ==========================================================================
   Vishal Bihani — Portfolio Interactions
   Vanilla JavaScript (Zero Dependencies)
   ========================================================================== */

(function () {
  "use strict";

  const CONTACT_EMAIL = "cse.vishalbihani07@gmail.com";
  const GITHUB_USERNAME = "VISHAL-73645";

  const PROJECTS = {
    travel: {
      type: "MERN Full Stack",
      typeClass: "project-type",
      title: "Personalized Travel Itinerary Generator",
      overview:
        "A MERN stack web application that generates personalized travel itineraries based on user preferences, budget, and trip duration—giving travelers an interactive way to filter and refine plans in real time.",
      architecture: [
        "React.js + TypeScript UI",
        "Redux State",
        "Node.js + Express.js API",
        "Mongoose ODM",
        "MongoDB"
      ],
      highlights: [
        "Developed a MERN stack web application that generates travel itineraries based on user preferences, budget, and trip duration.",
        "Built a responsive interface with React.js and TypeScript, using Redux for state management, to display generated itineraries.",
        "Created REST APIs with Node.js and Express.js, using Mongoose to manage MongoDB data.",
        "Implemented dynamic filtering and real-time itinerary updates to improve user experience."
      ],
      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React.js",
        "Redux",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose"
      ]
    },
    medipredict: {
      type: "AI / Machine Learning",
      typeClass: "project-type project-type-teal",
      title: "MediPredict – AI-Powered Disease Prediction and Health Recommendation System",
      overview:
        "An AI-powered healthcare system designed to predict potential diseases based on user-provided health information and deliver structured health recommendations.",
      architecture: [
        "User Health Inputs",
        "Data Preprocessing",
        "Scikit-learn Classifier",
        "Disease Prediction",
        "Health Recommendations"
      ],
      highlights: [
        "Developed an AI-powered healthcare system designed to predict potential diseases based on user-provided health information.",
        "Integrated Machine Learning techniques for disease classification and data preprocessing using Python and Scikit-learn."
      ],
      stack: [
        "Python",
        "Scikit-learn",
        "Machine Learning",
        "Data Preprocessing",
        "Classification"
      ]
    }
  };

  /* -------------------- Year -------------------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* -------------------- Theme Toggle -------------------- */
  const themeToggle = document.getElementById("theme-toggle");
  const rootEl = document.documentElement;
  const savedTheme = (() => {
    try {
      return localStorage.getItem("vb-theme");
    } catch {
      return null;
    }
  })();

  if (savedTheme === "dark" || savedTheme === "light") {
    rootEl.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    rootEl.setAttribute("data-theme", "dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      rootEl.setAttribute("data-theme", next);
      try {
        localStorage.setItem("vb-theme", next);
      } catch {
        // Ignore storage errors
      }
      showToast(next === "dark" ? "Dark theme enabled" : "Light theme enabled");
    });
  }

  /* -------------------- Scroll Progress & Header State -------------------- */
  const siteHeader = document.querySelector(".site-header");
  const scrollProgress = document.getElementById("scroll-progress");

  const onScroll = () => {
    const y = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", y > 12);
    }
    if (scrollProgress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      scrollProgress.style.width = `${pct.toFixed(1)}%`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* -------------------- Card Mouse Spotlight -------------------- */
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  /* -------------------- Mobile Navigation -------------------- */
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  const closeMobileMenu = () => {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  };

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 780) closeMobileMenu();
    });
  }

  /* -------------------- Active Nav Scroll-Spy -------------------- */
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
  const sections = ["about", "skills", "projects", "education", "certifications", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => spyObserver.observe(section));
  }

  /* -------------------- Hero Snapshot Tabs -------------------- */
  const codeTabs = Array.from(document.querySelectorAll(".code-tab"));
  const codePanels = Array.from(document.querySelectorAll(".code-panel"));

  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      codeTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      codePanels.forEach((panel) => {
        const match = panel.id === `panel-${target}`;
        panel.hidden = !match;
        panel.classList.toggle("is-active", match);
      });
    });
  });

  /* -------------------- Skills Filter -------------------- */
  const skillFilterBtns = Array.from(document.querySelectorAll("[data-skill-filter]"));
  const skillCards = Array.from(document.querySelectorAll(".skill-card"));

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-skill-filter");
      skillFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      skillCards.forEach((card) => {
        const cat = card.getAttribute("data-skill-cat");
        card.classList.toggle("is-hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  /* -------------------- Projects Filter -------------------- */
  const projectFilterBtns = Array.from(document.querySelectorAll("[data-project-filter]"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-project-filter");
      projectFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      projectCards.forEach((card) => {
        const cat = card.getAttribute("data-project-cat");
        card.classList.toggle("is-hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  /* -------------------- Optional Live GitHub Public Repo Count -------------------- */
  const ghRepoBadge = document.getElementById("gh-repo-badge");
  if (ghRepoBadge && typeof fetch === "function") {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === "number" && data.public_repos > 0) {
          const label = data.public_repos === 1 ? "public repo" : "public repos";
          ghRepoBadge.textContent = `${data.public_repos} ${label}`;
          ghRepoBadge.hidden = false;
        }
      })
      .catch(() => {
        // Silently ignore if offline or rate-limited
      });
  }

  /* -------------------- Case Study Modal -------------------- */
  const modalBackdrop = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalType = document.getElementById("modal-type");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalCloseSecondary = document.getElementById("modal-close-secondary");
  const modalContactBtn = document.getElementById("modal-contact-btn");
  let lastFocused = null;

  const openModal = (projectId) => {
    const project = PROJECTS[projectId];
    if (!project || !modalBackdrop || !modalTitle || !modalType || !modalBody) return;

    lastFocused = document.activeElement;
    modalType.className = project.typeClass;
    modalType.textContent = project.type;
    modalTitle.textContent = project.title;

    modalBody.innerHTML = "";

    const overviewSec = document.createElement("div");
    const overviewLbl = document.createElement("p");
    overviewLbl.className = "modal-section-label";
    overviewLbl.textContent = "Overview";
    const overviewText = document.createElement("p");
    overviewText.className = "modal-text";
    overviewText.textContent = project.overview;
    overviewSec.append(overviewLbl, overviewText);

    const archSec = document.createElement("div");
    const archLbl = document.createElement("p");
    archLbl.className = "modal-section-label";
    archLbl.textContent = "System Flow";
    const archFlow = document.createElement("div");
    archFlow.className = "arch-flow";
    project.architecture.forEach((node, idx) => {
      const span = document.createElement("span");
      span.className = "arch-node";
      span.textContent = node;
      archFlow.appendChild(span);
      if (idx < project.architecture.length - 1) {
        const arrow = document.createElement("span");
        arrow.className = "arch-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "→";
        archFlow.appendChild(arrow);
      }
    });
    archSec.append(archLbl, archFlow);

    const hlSec = document.createElement("div");
    const hlLbl = document.createElement("p");
    hlLbl.className = "modal-section-label";
    hlLbl.textContent = "Key Implementation Highlights";
    const hlList = document.createElement("ul");
    hlList.className = "modal-list";
    project.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      hlList.appendChild(li);
    });
    hlSec.append(hlLbl, hlList);

    const stackSec = document.createElement("div");
    const stackLbl = document.createElement("p");
    stackLbl.className = "modal-section-label";
    stackLbl.textContent = "Technologies Used";
    const tagList = document.createElement("div");
    tagList.className = "tag-list";
    project.stack.forEach((tech) => {
      const tag = document.createElement("span");
      tag.className = "mini-tag";
      tag.textContent = tech;
      tagList.appendChild(tag);
    });
    stackSec.append(stackLbl, tagList);

    modalBody.append(overviewSec, archSec, hlSec, stackSec);
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  const closeModal = () => {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  document.querySelectorAll(".project-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-project-id"));
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalCloseSecondary) modalCloseSecondary.addEventListener("click", closeModal);
  if (modalContactBtn) modalContactBtn.addEventListener("click", closeModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMobileMenu();
    }
  });

  /* -------------------- Resume Download Toast -------------------- */
  document.querySelectorAll('a[download="Vishal_Bihani_Resume.pdf"]').forEach((link) => {
    link.addEventListener("click", () => {
      showToast("Downloading Vishal_Bihani_Resume.pdf...");
    });
  });

  /* -------------------- Clipboard Copy & Toast -------------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    document.body.removeChild(helper);
  }

  document.querySelectorAll(".copy-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-label") || "Value";
      if (!value) return;
      try {
        await copyToClipboard(value);
        showToast(`${label} copied to clipboard`);
      } catch {
        showToast(`Copy failed — please copy manually: ${value}`);
      }
    });
  });

  /* -------------------- Contact Form (Mailto Composer) -------------------- */
  const contactForm = document.getElementById("contact-form");
  const formError = document.getElementById("form-error");
  const copyDraftBtn = document.getElementById("copy-draft-btn");

  const getFormValues = () => {
    const name = document.getElementById("sender-name")?.value.trim() || "";
    const email = document.getElementById("sender-email")?.value.trim() || "";
    const subject = document.getElementById("sender-subject")?.value.trim() || "";
    const message = document.getElementById("sender-message")?.value.trim() || "";
    return { name, email, subject, message };
  };

  const validateForm = ({ name, email, subject, message }) => {
    if (!name || !email || !subject || !message) {
      return "Please fill in all fields before sending.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const values = getFormValues();
      const error = validateForm(values);

      if (formError) {
        formError.textContent = error;
        formError.hidden = !error;
      }
      if (error) return;

      const body = `Hi Vishal,\n\n${values.message}\n\nBest regards,\n${values.name}\n${values.email}`;
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast("Opening your email client...");
    });
  }

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener("click", async () => {
      const values = getFormValues();
      if (!values.message) {
        showToast("Write a message first to copy it");
        return;
      }
      const draft = `To: ${CONTACT_EMAIL}\nSubject: ${values.subject || "(No subject)"}\n\n${values.message}\n\n— ${values.name || ""} ${values.email ? `(${values.email})` : ""}`.trim();
      try {
        await copyToClipboard(draft);
        showToast("Message draft copied to clipboard");
      } catch {
        showToast("Unable to copy draft");
      }
    });
  }

  /* -------------------- Scroll Reveal -------------------- */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }
})();
