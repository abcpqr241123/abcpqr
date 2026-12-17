/* =========================================================
   ABUCER PREQUER TECH
   Reusable UI Components
   File: assets/js/components.js
   ========================================================= */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     Safety Check
     --------------------------------------------------------- */

  if (window.SITE_COMPONENTS) {
    return;
  }

  /* ---------------------------------------------------------
     DOM Helpers
     --------------------------------------------------------- */

  function escapeHTML(value) {
    if (value === null || value === undefined) {
      return "";
    }

    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function safeURL(url) {
    if (!url) {
      return "#";
    }

    const value = String(url).trim();

    /*
      Allow only normal web/navigation URLs.
      This prevents accidental unsafe javascript: URLs.
    */

    if (
      value.startsWith("#") ||
      value.startsWith("/") ||
      value.startsWith("./") ||
      value.startsWith("../") ||
      value.startsWith("https://") ||
      value.startsWith("http://") ||
      value.startsWith("mailto:") ||
      value.startsWith("tel:")
    ) {
      return value;
    }

    return "#";
  }

  /* ---------------------------------------------------------
     Icon Component
     --------------------------------------------------------- */

  function icon(name, className) {
    const icons = {
      arrow:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"></path></svg>',

      arrowUpRight:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg>',

      check:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>',

      plus:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>',

      external:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-9 9"></path><path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"></path></svg>',

      mail:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4z"></path><path d="m4 7 8 6 8-6"></path></svg>',

      phone:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.5 9 4l2 5-2 1.5a13 13 0 0 0 4 4L14.5 13l5 2 .5 2.5a2 2 0 0 1-2 2C10.3 20 4 13.7 4 6.5a2 2 0 0 1 2.5-2z"></path></svg>',

      menu:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>',

      close:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>'
    };

    const svg = icons[name] || "";

    if (!svg) {
      return "";
    }

    return `<span class="component-icon ${escapeHTML(
      className || ""
    )}">${svg}</span>`;
  }

  /* ---------------------------------------------------------
     Button Component
     --------------------------------------------------------- */

  function button(options) {
    const settings = options || {};

    const text = escapeHTML(settings.text || "Learn More");
    const href = safeURL(settings.href || "#");
    const variant = escapeHTML(settings.variant || "primary");
    const className = escapeHTML(settings.className || "");

    const iconName = settings.icon || "";

    return `
      <a
        class="btn btn-${variant} ${className}"
        href="${href}"
      >
        <span class="btn-text">${text}</span>
        ${iconName ? icon(iconName, "btn-icon") : ""}
      </a>
    `;
  }

  /* ---------------------------------------------------------
     Section Heading Component
     --------------------------------------------------------- */

  function sectionHeading(options) {
    const settings = options || {};

    const eyebrow = settings.eyebrow
      ? `<span class="section-eyebrow">${escapeHTML(
          settings.eyebrow
        )}</span>`
      : "";

    const title = settings.title
      ? `<h2 class="section-title">${escapeHTML(settings.title)}</h2>`
      : "";

    const description = settings.description
      ? `<p class="section-description">${escapeHTML(
          settings.description
        )}</p>`
      : "";

    return `
      <div class="section-heading">
        ${eyebrow}
        ${title}
        ${description}
      </div>
    `;
  }

  /* ---------------------------------------------------------
     Service Card Component
     --------------------------------------------------------- */

  function serviceCard(service) {
    const item = service || {};

    return `
      <article class="service-card reveal-ready">
        <div class="service-card-icon">
          ${icon(item.icon || "plus")}
        </div>

        <div class="service-card-content">
          <h3>${escapeHTML(item.title || "Service")}</h3>

          <p>
            ${escapeHTML(
              item.description || "Professional technology solution."
            )}
          </p>
        </div>

        <div class="service-card-arrow">
          ${icon("arrowUpRight")}
        </div>
      </article>
    `;
  }

  /* ---------------------------------------------------------
     Feature Card Component
     --------------------------------------------------------- */

  function featureCard(item) {
    const data = item || {};

    return `
      <article class="feature-card reveal-ready">
        <div class="feature-card-number">
          ${escapeHTML(data.number || "")}
        </div>

        <div class="feature-card-content">
          <h3>${escapeHTML(data.title || "Feature")}</h3>

          <p>
            ${escapeHTML(
              data.description || "A practical technology solution."
            )}
          </p>
        </div>
      </article>
    `;
  }

  /* ---------------------------------------------------------
     Process Step Component
     --------------------------------------------------------- */

  function processStep(step) {
    const item = step || {};

    return `
      <article class="process-step reveal-ready">
        <div class="process-step-number">
          ${escapeHTML(item.step || "01")}
        </div>

        <div class="process-step-content">
          <h3>${escapeHTML(item.title || "Process")}</h3>

          <p>
            ${escapeHTML(
              item.description || "A structured development process."
            )}
          </p>
        </div>
      </article>
    `;
  }

  /* ---------------------------------------------------------
     Portfolio Card Component
     --------------------------------------------------------- */

  function portfolioCard(project) {
    const item = project || {};

    return `
      <article class="portfolio-card reveal-ready">

        <div class="portfolio-card-visual">
          <div class="portfolio-placeholder">
            <span>
              ${escapeHTML(item.category || "Project")}
            </span>
          </div>
        </div>

        <div class="portfolio-card-content">

          <span class="portfolio-category">
            ${escapeHTML(item.category || "Project")}
          </span>

          <h3>
            ${escapeHTML(item.name || "Project")}
          </h3>

          <p>
            ${escapeHTML(
              item.description || "A custom technology project."
            )}
          </p>

        </div>

      </article>
    `;
  }

  /* ---------------------------------------------------------
     Technology Category Component
     --------------------------------------------------------- */

  function technologyCategory(name, technologies) {
    const list = Array.isArray(technologies) ? technologies : [];

    const technologyHTML = list
      .map(function (technology) {
        return `
          <span class="tech-item">
            ${escapeHTML(technology)}
          </span>
        `;
      })
      .join("");

    return `
      <div class="tech-category reveal-ready">

        <h3>
          ${escapeHTML(name || "Technology")}
        </h3>

        <div class="tech-list">
          ${technologyHTML}
        </div>

      </div>
    `;
  }

  /* ---------------------------------------------------------
     Social Link Component
     --------------------------------------------------------- */

  function socialLink(options) {
    const settings = options || {};

    const label = escapeHTML(settings.label || "Social");
    const href = safeURL(settings.href || "#");

    return `
      <a
        class="social-link"
        href="${href}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${label}"
      >
        ${label}
      </a>
    `;
  }

  /* ---------------------------------------------------------
     Empty State Component
     --------------------------------------------------------- */

  function emptyState(options) {
    const settings = options || {};

    return `
      <div class="component-empty-state">
        <h3>
          ${escapeHTML(settings.title || "Nothing here yet")}
        </h3>

        <p>
          ${escapeHTML(
            settings.description ||
              "Content for this section will be added soon."
          )}
        </p>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     Loading Component
     --------------------------------------------------------- */

  function loadingState(label) {
    return `
      <div class="component-loading" role="status" aria-live="polite">
        <span class="component-loading-spinner"></span>
        <span>
          ${escapeHTML(label || "Loading...")}
        </span>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     Mobile Menu Button
     --------------------------------------------------------- */

  function mobileMenuButton() {
    return `
      <button
        type="button"
        class="mobile-menu-toggle"
        aria-label="Open navigation menu"
        aria-expanded="false"
      >
        ${icon("menu")}
      </button>
    `;
  }

  /* ---------------------------------------------------------
     CTA Component
     --------------------------------------------------------- */

  function cta(options) {
    const settings = options || {};

    const title =
      settings.title ||
      "Have a project in mind?";

    const description =
      settings.description ||
      "Let's discuss how technology can help your business.";

    const buttonText =
      settings.buttonText ||
      "Start a Conversation";

    const buttonHref =
      settings.buttonHref ||
      "#contact";

    return `
      <section class="cta-section">

        <div class="container">

          <div class="cta-inner">

            <div class="cta-content">

              <span class="section-eyebrow">
                ${escapeHTML(settings.eyebrow || "Let's Build")}
              </span>

              <h2>
                ${escapeHTML(title)}
              </h2>

              <p>
                ${escapeHTML(description)}
              </p>

            </div>

            <div class="cta-action">
              ${button({
                text: buttonText,
                href: buttonHref,
                variant: "primary",
                icon: "arrow"
              })}
            </div>

          </div>

        </div>

      </section>
    `;
  }

  /* ---------------------------------------------------------
     Public Component API
     --------------------------------------------------------- */

  window.SITE_COMPONENTS = {

    escapeHTML: escapeHTML,

    safeURL: safeURL,

    icon: icon,

    button: button,

    sectionHeading: sectionHeading,

    serviceCard: serviceCard,

    featureCard: featureCard,

    processStep: processStep,

    portfolioCard: portfolioCard,

    technologyCategory: technologyCategory,

    socialLink: socialLink,

    emptyState: emptyState,

    loadingState: loadingState,

    mobileMenuButton: mobileMenuButton,

    cta: cta

  };

})();