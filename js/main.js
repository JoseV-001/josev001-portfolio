(() => {
  const state = {
    lang: localStorage.getItem("portfolio_lang") === "en" ? "en" : "pt",
    activeEndpoint: "invest",
    activeFilter: "all",
    activeModalId: null,
    lastFocusedElement: null
  };

  const els = {
    langButtons: document.querySelectorAll(".lang-btn"),
    menuToggle: document.getElementById("menu-toggle"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    mobileLinks: document.querySelectorAll(".mobile-link"),
    navLinks: document.querySelectorAll(".nav-link"),

    inspectorTabs: document.querySelectorAll(".inspector-tab"),
    inspectorService: document.getElementById("inspector-service"),
    inspectorStatus: document.getElementById("inspector-status"),
    inspectorLatency: document.getElementById("inspector-latency"),
    inspectorCode: document.getElementById("inspector-code"),
    inspectorCodeWrap: document.querySelector(".inspector-code-wrap"),
    inspectorFlowSteps: document.getElementById("inspector-flow-steps"),
    replayBtn: document.getElementById("replay-request-btn"),

    filterButtons: document.querySelectorAll(".filter-btn"),
    featuredLabel: document.getElementById("featured-label"),
    moreLabel: document.getElementById("more-label"),
    featuredGrid: document.getElementById("projects-featured"),
    secondaryGrid: document.getElementById("projects-secondary"),

    copyEmailBtn: document.getElementById("copy-email-btn"),
    copyEmailText: document.getElementById("copy-email-text"),
    footerYear: document.getElementById("footer-year"),

    modal: document.getElementById("project-modal"),
    modalClose: document.getElementById("modal-close"),
    modalCategory: document.getElementById("modal-category"),
    modalFeatured: document.getElementById("modal-featured"),
    modalTitle: document.getElementById("modal-title"),
    modalSubtitle: document.getElementById("modal-subtitle"),
    modalProblemHeading: document.getElementById("modal-problem-heading"),
    modalProblem: document.getElementById("modal-problem"),
    modalDecisionsHeading: document.getElementById("modal-decisions-heading"),
    modalDecisions: document.getElementById("modal-decisions"),
    modalArchHeading: document.getElementById("modal-arch-heading"),
    modalDiagram: document.getElementById("modal-diagram"),
    modalMetricsWrap: document.getElementById("modal-metrics-wrap"),
    modalMetricsHeading: document.getElementById("modal-metrics-heading"),
    modalMetrics: document.getElementById("modal-metrics"),
    modalTags: document.getElementById("modal-tags"),
    modalGithubLink: document.getElementById("modal-github-link"),
    modalGithubLabel: document.getElementById("modal-github-label")
  };

  function getTranslation(dict, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), dict);
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function syntaxHighlightJson(obj) {
    const raw = JSON.stringify(obj, null, 2);
    const escaped = escapeHtml(raw);
    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?)/g,
      (match) => {
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            return `<span class="tok-key">${match}</span>`;
          }
          return `<span class="tok-str">${match}</span>`;
        }
        if (/true|false/.test(match)) {
          return `<span class="tok-bool">${match}</span>`;
        }
        return `<span class="tok-num">${match}</span>`;
      }
    );
  }

  function applyTranslations() {
    const dict = window.PORTFOLIO_I18N[state.lang];
    document.documentElement.lang = state.lang === "en" ? "en" : "pt-BR";
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getTranslation(dict, key);
      if (val !== null) {
        el.innerHTML = val;
      }
    });

    els.langButtons.forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderInspector(false);
    renderProjects();
    if (state.activeModalId) {
      renderModalContent(state.activeModalId);
    }
  }

  function renderInspector(animate) {
    const item = window.API_PREVIEW_DATA[state.activeEndpoint];
    if (!item) return;

    const jitter = animate ? Math.floor(Math.random() * 9) - 4 : 0;
    const latency = Math.max(8, item.latencyBase + jitter);

    els.inspectorService.textContent = item.service[state.lang];
    els.inspectorStatus.textContent = item.status;
    els.inspectorLatency.textContent = `${latency} ms • ${item.latencySuffix[state.lang]}`;
    els.inspectorCode.innerHTML = syntaxHighlightJson(item.payload);

    els.inspectorFlowSteps.innerHTML = item.flow
      .map((node, index) => {
        const arrow = index < item.flow.length - 1 ? '<span class="flow-arrow" aria-hidden="true">→</span>' : "";
        return `<span class="flow-node">${escapeHtml(node)}</span>${arrow}`;
      })
      .join("");

    els.inspectorTabs.forEach((tab) => {
      const isSelected = tab.dataset.endpoint === state.activeEndpoint;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });
  }

  function simulateReplay() {
    const dict = window.PORTFOLIO_I18N[state.lang];
    const span = els.replayBtn.querySelector("span");
    if (span) span.textContent = dict.inspector.running;
    els.inspectorCodeWrap.classList.add("is-refreshing");

    setTimeout(() => {
      renderInspector(true);
      els.inspectorCodeWrap.classList.remove("is-refreshing");
      if (span) span.textContent = dict.inspector.replay;
    }, 220);
  }

  function buildProjectCard(project) {
    const dict = window.PORTFOLIO_I18N[state.lang];
    const card = document.createElement("article");
    card.className = `project-card glass${project.featured ? " project-card--featured" : ""}`;

    const badgeHtml = project.featured
      ? `<span class="project-badge mono">${escapeHtml(dict.projects.featuredBadge)}</span>`
      : "";

    const tagsHtml = project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");

    card.innerHTML = `
      <div class="project-top">
        <span class="project-category mono">${escapeHtml(project.categoryLabel[state.lang])}</span>
        ${badgeHtml}
      </div>
      <h3 class="project-title">${escapeHtml(project.title)}</h3>
      <p class="project-summary">${escapeHtml(project.summary[state.lang])}</p>
      <div class="project-highlight mono">${escapeHtml(project.highlight[state.lang])}</div>
      <div class="project-tags">${tagsHtml}</div>
      <div class="project-actions">
        <button type="button" class="project-detail-btn" data-project-id="${escapeHtml(project.id)}">
          <span>${escapeHtml(dict.projects.detailsBtn)}</span>
          <svg class="icon-svg icon-svg--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
        <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="project-repo-link">
          ${escapeHtml(dict.projects.repoLabel)}
        </a>
      </div>
    `;

    return card;
  }

  function renderProjects() {
    const filtered = window.PROJECTS_DATA.filter(
      (p) => state.activeFilter === "all" || p.categories.includes(state.activeFilter)
    );

    const featured = filtered.filter((p) => p.featured);
    const secondary = filtered.filter((p) => !p.featured);

    els.featuredGrid.innerHTML = "";
    els.secondaryGrid.innerHTML = "";

    featured.forEach((p) => els.featuredGrid.appendChild(buildProjectCard(p)));
    secondary.forEach((p) => els.secondaryGrid.appendChild(buildProjectCard(p)));

    els.featuredLabel.hidden = featured.length === 0;
    els.featuredGrid.hidden = featured.length === 0;

    els.moreLabel.hidden = secondary.length === 0;
    els.secondaryGrid.hidden = secondary.length === 0;
  }

  function renderModalContent(projectId) {
    const project = window.PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project) return;

    const dict = window.PORTFOLIO_I18N[state.lang];

    els.modalCategory.textContent = project.categoryLabel[state.lang];
    els.modalFeatured.textContent = dict.modal.featured;
    els.modalFeatured.hidden = !project.featured;

    els.modalTitle.textContent = project.title;
    els.modalSubtitle.textContent = project.subtitle[state.lang];

    els.modalProblemHeading.textContent = dict.modal.problemHeading;
    els.modalProblem.textContent = project.problem[state.lang];

    els.modalDecisionsHeading.textContent = dict.modal.decisionsHeading;
    els.modalDecisions.innerHTML = project.decisions[state.lang]
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    els.modalArchHeading.textContent = dict.modal.archHeading;
    els.modalDiagram.innerHTML = project.diagram
      .map((node, index) => {
        const connector = index < project.diagram.length - 1 ? '<span class="arch-connector" aria-hidden="true">→</span>' : "";
        return `
          <div class="arch-node">
            <span class="arch-node-title">${escapeHtml(node.title)}</span>
            <span class="arch-node-sub">${escapeHtml(node.sub)}</span>
          </div>
          ${connector}
        `;
      })
      .join("");

    const metrics = project.metrics[state.lang] || [];
    els.modalMetricsWrap.hidden = metrics.length === 0;
    els.modalMetricsHeading.textContent = dict.modal.metricsHeading;
    els.modalMetrics.innerHTML = metrics
      .map(
        (m) => `
          <div class="metric-box">
            <span class="metric-value">${escapeHtml(m.value)}</span>
            <span class="metric-label">${escapeHtml(m.label)}</span>
          </div>
        `
      )
      .join("");

    els.modalTags.innerHTML = project.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("");
    els.modalGithubLink.href = project.repoUrl;
    els.modalGithubLabel.textContent = dict.modal.githubCta;
  }

  function openModal(projectId, triggerEl) {
    state.activeModalId = projectId;
    state.lastFocusedElement = triggerEl || document.activeElement;
    renderModalContent(projectId);
    els.modal.hidden = false;
    document.body.classList.add("modal-open");
    els.modalClose.focus();
  }

  function closeModal() {
    if (els.modal.hidden) return;
    els.modal.hidden = true;
    document.body.classList.remove("modal-open");
    state.activeModalId = null;
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function handleCopyEmail() {
    const email = els.copyEmailBtn.dataset.email || "Leaphaz@gmail.com";
    const dict = window.PORTFOLIO_I18N[state.lang];

    const onSuccess = () => {
      els.copyEmailBtn.classList.add("is-copied");
      els.copyEmailText.textContent = dict.contact.copiedEmail;
      setTimeout(() => {
        els.copyEmailBtn.classList.remove("is-copied");
        els.copyEmailText.textContent = window.PORTFOLIO_I18N[state.lang].contact.copyEmail;
      }, 2200);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(onSuccess).catch(() => fallbackCopy(email, onSuccess));
    } else {
      fallbackCopy(email, onSuccess);
    }
  }

  function fallbackCopy(text, callback) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      callback();
    } finally {
      document.body.removeChild(textarea);
    }
  }

  function initObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      const sections = ["about", "projects", "stack", "contact"]
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const targetHref = `#${entry.target.id}`;
              els.navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === targetHref);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spyObserver.observe(sec));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  function bindEvents() {
    els.langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang && nextLang !== state.lang) {
          state.lang = nextLang;
          localStorage.setItem("portfolio_lang", nextLang);
          applyTranslations();
        }
      });
    });

    els.menuToggle.addEventListener("click", () => {
      const isHidden = els.mobileDrawer.hidden;
      els.mobileDrawer.hidden = !isHidden;
      els.menuToggle.setAttribute("aria-expanded", String(isHidden));
    });

    els.mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        els.mobileDrawer.hidden = true;
        els.menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    els.inspectorTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const next = tab.dataset.endpoint;
        if (next && next !== state.activeEndpoint) {
          state.activeEndpoint = next;
          simulateReplay();
        }
      });
    });

    els.replayBtn.addEventListener("click", simulateReplay);

    els.filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.dataset.filter || "all";
        els.filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderProjects();
      });
    });

    document.addEventListener("click", (event) => {
      const detailBtn = event.target.closest("[data-project-id]");
      if (detailBtn) {
        openModal(detailBtn.dataset.projectId, detailBtn);
      }
    });

    els.modalClose.addEventListener("click", closeModal);
    els.modal.addEventListener("click", (event) => {
      if (event.target === els.modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.activeModalId) {
        closeModal();
      }
    });

    els.copyEmailBtn.addEventListener("click", handleCopyEmail);
  }

  function init() {
    if (els.footerYear) {
      els.footerYear.textContent = String(new Date().getFullYear());
    }
    bindEvents();
    applyTranslations();
    initObservers();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
