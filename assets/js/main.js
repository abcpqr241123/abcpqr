/**
 * ============================================================
 * ABUCER PREQUER TECH
 * MAIN JAVASCRIPT
 * ============================================================
 *
 * This file handles:
 * - Dynamic website content
 * - Navigation
 * - Services
 * - Why Us
 * - Solutions / Expertise
 * - Process
 * - Technology stack
 * - Portfolio
 * - Footer
 * - Social links
 * - Mobile menu
 * - Smooth scrolling
 * - Active navigation
 * - Header scroll effects
 * - Hero visual
 *
 * IMPORTANT:
 * config.js must load before this file.
 * ============================================================
*/

"use strict";


/* ============================================================
   GLOBAL CONFIG
============================================================ */

const CONFIG = window.SITE_CONFIG;


/* ============================================================
   SAFETY CHECK
============================================================ */

if (!CONFIG) {
    console.error(
        "SITE_CONFIG was not found. Make sure config.js loads before main.js."
    );
}


/* ============================================================
   DOM HELPERS
============================================================ */

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    Array.from(parent.querySelectorAll(selector));


/* ============================================================
   GENERAL HELPERS
============================================================ */

/**
 * Safely set text content.
*/
function setText(selector, value) {
    const element = $(selector);

    if (!element || value === undefined || value === null) {
        return;
    }

    element.textContent = String(value);
}


/**
 * Safely set an attribute.
*/
function setAttribute(selector, attribute, value) {
    const element = $(selector);

    if (!element || value === undefined || value === null) {
        return;
    }

    element.setAttribute(attribute, String(value));
}


/**
 * Create an element with optional class.
*/
function createElement(tag, className = "") {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    return element;
}


/**
 * Clear an element.
*/
function clearElement(element) {
    if (!element) return;

    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }
}


/**
 * Check whether URL is external.
*/
function isExternalURL(url) {
    if (!url) return false;

    return (
        url.startsWith("http://") ||
        url.startsWith("https://") ||
        url.startsWith("//")
    );
}


/**
 * Set link safely.
*/
function setLink(element, url) {
    if (!element || !url) return;

    element.href = url;

    if (isExternalURL(url)) {
        element.target = "_blank";
        element.rel = "noopener noreferrer";
    }
}


/**
 * Capitalize first letter.
*/
function capitalize(value) {
    if (!value) return "";

    return value.charAt(0).toUpperCase() + value.slice(1);
}


/* ============================================================
   ICONS
============================================================ */

const ICONS = {

    browser: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2"></rect>
      <path d="M3 9h18"></path>
      <path d="M7 6.5h.01"></path>
      <path d="M10 6.5h.01"></path>
      <path d="M13 6.5h.01"></path>
    </svg>
  `,

    layers: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z"></path>
      <path d="m3 12 9 5 9-5"></path>
      <path d="m3 16 9 5 9-5"></path>
    </svg>
  `,

    device: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6" y="2.5" width="12" height="19" rx="2"></rect>
      <path d="M10 18.5h4"></path>
    </svg>
  `,

    spark: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"></path>
      <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"></path>
    </svg>
  `,

    flow: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="6" cy="6" r="2.5"></circle>
      <circle cx="18" cy="6" r="2.5"></circle>
      <circle cx="12" cy="18" r="2.5"></circle>
      <path d="M8.5 6h7"></path>
      <path d="m7.8 8 2.7 7"></path>
      <path d="m16.2 8-2.7 7"></path>
    </svg>
  `,

    code: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m8 8-4 4 4 4"></path>
      <path d="m16 8 4 4-4 4"></path>
      <path d="m14 4-4 16"></path>
    </svg>
  `,

    stack: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z"></path>
      <path d="m3 12 9 4.5 9-4.5"></path>
      <path d="m3 16.5 9 4.5 9-4.5"></path>
    </svg>
  `,

    api: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="5" cy="12" r="2.5"></circle>
      <circle cx="19" cy="6" r="2.5"></circle>
      <circle cx="19" cy="18" r="2.5"></circle>
      <path d="m7.5 11 9-4"></path>
      <path d="m7.5 13 9 4"></path>
    </svg>
  `,

    arrow: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14"></path>
      <path d="m13 6 6 6-6 6"></path>
    </svg>
  `,

    external: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 4h6v6"></path>
      <path d="M20 4 11 13"></path>
      <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"></path>
    </svg>
  `,

    linkedin: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 9v9"></path>
      <path d="M6 6.5v.01"></path>
      <path d="M10 18v-5a4 4 0 0 1 8 0v5"></path>
      <path d="M10 9v9"></path>
    </svg>
  `,

    facebook: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9c0-.6.4-1 1-1Z"></path>
    </svg>
  `,

    youtube: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="3"></rect>
      <path d="m10 9 5 3-5 3V9Z"></path>
    </svg>
  `,

    whatsapp: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z"></path>
      <path d="M9 8.5c.3 1.7 1.8 3.4 3.5 4.1"></path>
      <path d="M8.5 8.5c.2-.5.6-.7 1-.4l1 .8c.3.2.3.6.1.9l-.5.7"></path>
      <path d="M15.5 14.5c-.3.4-.7.6-1.1.4l-1.1-.5"></path>
    </svg>
  `,

    email: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2"></rect>
      <path d="m4 7 8 6 8-6"></path>
    </svg>
  `
};


/* ============================================================
   RENDER NAVIGATION
============================================================ */

function renderNavigation() {

    const navList = $("#nav-list");

    if (!navList || !CONFIG?.nav) return;

    clearElement(navList);

    CONFIG.nav.forEach((item) => {

        if (!item || !item.label || !item.href) return;

        const li = createElement("li");

        const link = createElement("a");

        link.textContent = item.label;

        setLink(link, item.href);

        li.appendChild(link);

        navList.appendChild(li);
    });
}


/* ============================================================
   RENDER SERVICES
============================================================ */

function renderServices() {
    const container = document.getElementById("services-grid");

    if (!container || !window.SITE_CONFIG) {
        return;
    }

    const services = window.SITE_CONFIG.services || [];

    if (!services.length) {
        container.innerHTML = `
      <div class="empty-state">
        <p>No services available.</p>
      </div>
    `;
        return;
    }

    const escapeHTML = (value) => {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    };

    container.innerHTML = services.map((service) => {

        const title = escapeHTML(service.title);
        const description = escapeHTML(service.description);
        const image = escapeHTML(service.image || "");

        // REPLACE: हर service के लिए unique URL-friendly ID बनाएँ
        const serviceId = String(service.title || "")
            .toLowerCase()
            .trim()
            .replace(/&/g, "and")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");

        return `
        <article class="service-card" id="${serviceId}">

        ${image
                ? `
              <div class="service-card-image-wrap">
                <img
                  src="${image}"
                  alt="${title}"
                  class="service-card-image"
                  loading="lazy"
                >
              </div>
            `
                : ""
            }

        <div class="service-card-content">

          <div class="service-card-icon">
            ${typeof service.icon === "function"
                ? icon(service.icon)
                : ""
            }
          </div>

          <h3>
            ${title}
          </h3>

          <p>
            ${description}
          </p>

        </div>

      </article>
    `;

    }).join("");
}

// REPLACE: URL hash वाली service को render होने के बाद सही जगह पर scroll करें

function setupServiceHashNavigation() {

    const hash =
        window.location.hash;

    if (
        !hash ||
        hash === "#top"
    ) {
        return;
    }

    /*
     * Services dynamic JavaScript से render होती हैं,
     * इसलिए थोड़ी देर बाद target element खोजते हैं।
     */

    const targetId =
        decodeURIComponent(
            hash.substring(1)
        );

    const scrollToService =
        () => {

            const target =
                document.getElementById(
                    targetId
                );

            if (!target) {
                return false;
            }

            const header =
                document.getElementById(
                    "site-header"
                );

            const headerHeight =
                header
                    ? header.offsetHeight
                    : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                15;

            window.scrollTo({
                top: Math.max(
                    0,
                    targetPosition
                ),
                behavior: "smooth"
            });

            return true;
        };

    /*
     * पहले तुरंत try करें।
     */

    if (scrollToService()) {
        return;
    }

    /*
     * Dynamic content render होने के बाद
     * दोबारा try करें।
     */

    requestAnimationFrame(() => {

        if (scrollToService()) {
            return;
        }

        setTimeout(
            scrollToService,
            100
        );

    });
}

/* ============================================================
   RENDER WHY US
============================================================ */

function renderWhyUs() {

    const container = $("#why-grid");

    if (!container || !CONFIG?.whyUs) return;

    clearElement(container);

    CONFIG.whyUs.forEach((item, index) => {

        if (!item) return;

        const article = createElement(
            "article",
            "why-item"
        );

        const number = createElement(
            "span",
            "why-number"
        );

        number.textContent =
            String(index + 1).padStart(2, "0");

        const content = createElement(
            "div",
            "why-content"
        );

        const title = createElement("h3");

        title.textContent =
            item.title || "Why choose us";

        const description = createElement("p");

        description.textContent =
            item.description || "";

        content.appendChild(title);
        content.appendChild(description);

        article.appendChild(number);
        article.appendChild(content);

        container.appendChild(article);
    });
}


/* ============================================================
   RENDER EXPERTISE / SOLUTIONS
============================================================ */

function renderExpertise() {

    const container = $("#expertise-grid");

    if (!container) return;

    clearElement(container);

    /*
     * These are general business solution categories.
     * They are intentionally kept here rather than inventing
     * fake company-specific claims.
    */

    const solutions = [
        {
            icon: "layers",
            title: "Business Software",
            description:
                "Custom systems, dashboards and tools designed around the way your business operates."
        },

        {
            icon: "flow",
            title: "Business Automation",
            description:
                "Automate repetitive workflows and connect the tools your team already uses."
        },

        {
            icon: "spark",
            title: "AI Solutions",
            description:
                "Practical AI features and intelligent workflows designed around specific business problems."
        },

        {
            icon: "browser",
            title: "Digital Presence",
            description:
                "Professional websites and digital experiences built for modern businesses."
        },

        {
            icon: "device",
            title: "Mobile Solutions",
            description:
                "Mobile applications designed for customers, teams and business workflows."
        },

        {
            icon: "api",
            title: "Systems & Integrations",
            description:
                "APIs and integrations that allow different systems and services to work together."
        }
    ];

    solutions.forEach((solution, index) => {

        const card = createElement(
            "article",
            "expertise-card"
        );

        const icon = createElement(
            "div",
            "expertise-icon"
        );

        icon.innerHTML =
            ICONS[solution.icon] || ICONS.code;

        const number = createElement(
            "span",
            "expertise-number"
        );

        number.textContent =
            String(index + 1).padStart(2, "0");

        const title = createElement("h3");

        title.textContent =
            solution.title;

        const description = createElement("p");

        description.textContent =
            solution.description;

        card.appendChild(icon);
        card.appendChild(number);
        card.appendChild(title);
        card.appendChild(description);

        container.appendChild(card);
    });
}


/* ============================================================
   RENDER PROCESS
============================================================ */

function renderProcess() {

    const container = $("#process-list");

    if (!container || !CONFIG?.process) return;

    clearElement(container);

    CONFIG.process.forEach((item, index) => {

        if (!item) return;

        const article = createElement(
            "article",
            "process-step"
        );

        const step = createElement(
            "div",
            "process-number"
        );

        step.textContent =
            item.step ||
            String(index + 1).padStart(2, "0");

        const content = createElement(
            "div",
            "process-content"
        );

        const title = createElement("h3");

        title.textContent =
            item.title || "Step";

        const description = createElement("p");

        description.textContent =
            item.description || "";

        content.appendChild(title);
        content.appendChild(description);

        article.appendChild(step);
        article.appendChild(content);

        container.appendChild(article);
    });
}


/* ============================================================
   RENDER TECHNOLOGY STACK
============================================================ */

function renderTechStack() {

    const container = $("#tech-stack");

    if (!container || !CONFIG?.techStack) return;

    clearElement(container);

    Object.entries(CONFIG.techStack).forEach(
        ([category, technologies]) => {

            const article = createElement(
                "article",
                "tech-category"
            );

            const heading = createElement("h3");

            heading.textContent =
                category;

            const list = createElement(
                "ul",
                "tech-list"
            );

            if (Array.isArray(technologies)) {

                technologies.forEach((technology) => {

                    const li = createElement("li");

                    li.textContent =
                        technology;

                    list.appendChild(li);
                });
            }

            article.appendChild(heading);
            article.appendChild(list);

            container.appendChild(article);
        }
    );
}


function setupPortfolioFilters() {
    const grid = document.getElementById("portfolio-grid");
    const buttons = document.querySelectorAll(".portfolio-filter-btn");

    if (!grid || !buttons.length) {
        return;
    }

    const projects = window.SITE_PORTFOLIO || [];

    function escapeHTML(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function renderFilteredProjects(filter) {
        const normalizedFilter = String(filter || "all").toLowerCase();

        const filteredProjects =
            normalizedFilter === "all"
                ? projects
                : projects.filter(function (project) {
                    return (
                        String(project.categoryId || "").toLowerCase() ===
                        normalizedFilter
                    );
                });

        if (!filteredProjects.length) {
            grid.innerHTML = `
        <div class="empty-state">
          <p>No projects found in this category.</p>
        </div>
      `;
            return;
        }

        grid.innerHTML = filteredProjects
            .map(function (project) {
                const name = escapeHTML(project.name);
                const category = escapeHTML(project.category);
                const description = escapeHTML(project.description);
                const image = escapeHTML(project.image || "");

                return `
          <article class="portfolio-card">
            ${image
                        ? `
                  <div class="portfolio-media">
                    <img
                      src="${image}"
                      alt="${name}"
                      class="portfolio-image"
                      loading="lazy"
                    >
                  </div>
                `
                        : `
                  <div class="portfolio-media portfolio-media-placeholder">
                    <span>Concept Project</span>
                  </div>
                `
                    }

            <div class="portfolio-body">
              <p class="portfolio-category">
                ${category}
              </p>

              <h3>
                ${name}
              </h3>

              <p>
                ${description}
              </p>

              <span class="portfolio-status">
                ${escapeHTML(project.status || "Concept")}
              </span>
            </div>
          </article>
        `;
            })
            .join("");
    }

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const filter = button.getAttribute("data-filter") || "all";

            buttons.forEach(function (btn) {
                btn.classList.remove("active");
                btn.setAttribute("aria-selected", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-selected", "true");

            renderFilteredProjects(filter);
        });
    });

    // Initial state
    renderFilteredProjects("all");
}

/* ============================================================
   COMPANY INFORMATION
============================================================ */

function renderCompanyInfo() {

    const company =
        CONFIG?.company;

    if (!company) return;


    /* Logo */

    setText(
        "#site-logo-name",
        company.shortName ||
        company.name
    );

    setText(
        "#footer-logo-name",
        company.shortName ||
        company.name
    );


    /* Hero */

    if (company.description) {

        setText(
            "#hero-description",
            company.description
        );
    }


    /* Footer */

    setText(
        "#footer-description",
        company.description
    );

    setText(
        "#footer-company-name",
        company.name
    );


    /* Email */

    if (company.email) {

        const emailLink =
            $("#footer-email");

        if (emailLink) {

            emailLink.textContent =
                company.email;

            emailLink.href =
                `mailto:${company.email}`;
        }


        const emailButton =
            $("#contact-email-btn");

        if (emailButton) {

            emailButton.href =
                `mailto:${company.email}?subject=${encodeURIComponent(
                    "Project Enquiry - " +
                    (company.shortName ||
                        company.name)
                )}`;
        }
    }


    /* Phone */

    if (company.phone) {

        const phoneLink =
            $("#footer-phone");

        if (phoneLink) {

            phoneLink.textContent =
                company.phone;

            phoneLink.href =
                `tel:${company.phone.replace(
                    /[^+\d]/g,
                    ""
                )}`;
        }
    }


    /* WhatsApp */

    if (company.whatsapp) {

        const whatsappButton =
            $("#contact-whatsapp-btn");

        if (whatsappButton) {

            setLink(
                whatsappButton,
                company.whatsapp
            );
        }
    }
}


/* ============================================================
   SOCIAL LINKS
============================================================ */

function renderSocialLinks() {

    const container =
        $("#footer-social");

    if (!container || !CONFIG?.social) return;

    clearElement(container);


    const socialConfig = [
        {
            key: "linkedin",
            label: "LinkedIn",
            icon: "linkedin"
        },

        {
            key: "facebook",
            label: "Facebook",
            icon: "facebook"
        },

        {
            key: "youtube",
            label: "YouTube",
            icon: "youtube"
        },

        {
            key: "whatsapp",
            label: "WhatsApp",
            icon: "whatsapp"
        },

        {
            key: "email",
            label: "Email",
            icon: "email"
        }
    ];


    socialConfig.forEach((social) => {

        const url =
            CONFIG.social[social.key];

        if (!url) return;


        const link =
            createElement(
                "a",
                "social-link"
            );

        link.setAttribute(
            "aria-label",
            social.label
        );

        link.title =
            social.label;

        link.innerHTML =
            ICONS[social.icon] ||
            ICONS.email;

        setLink(
            link,
            url
        );

        container.appendChild(link);
    });
}


/* ============================================================
   FOOTER NAVIGATION
============================================================ */

function renderFooterNavigation() {

    const container =
        $("#footer-nav");

    if (!container || !CONFIG?.nav) return;

    clearElement(container);

    CONFIG.nav.forEach((item) => {

        if (!item?.label || !item?.href) {
            return;
        }

        const li =
            createElement("li");

        const link =
            createElement("a");

        link.textContent =
            item.label;

        setLink(
            link,
            item.href
        );

        li.appendChild(link);

        container.appendChild(li);
    });
}


/* ============================================================
   FOOTER SERVICES
============================================================ */

function renderFooterServices() {

    const container =
        $("#footer-services");

    if (
        !container ||
        !CONFIG?.services
    ) {
        return;
    }

    clearElement(container);


    /*
     * Show first 6 services in footer
     * to keep footer compact.
     */

    CONFIG.services
        .slice(0, 6)
        .forEach((service) => {

            if (!service?.title) return;

            const li =
                createElement("li");

            const link =
                createElement("a");

            const serviceId = String(service.title || "")
                .toLowerCase()
                .trim()
                .replace(/&/g, "and")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "");

            link.href =
                `services.html#${serviceId}`;

            link.textContent =
                service.title;

            li.appendChild(link);

            container.appendChild(li);
        });
}


/* ============================================================
   PAGE TITLE & SEO
============================================================ */

function updateSEO() {

    const company =
        CONFIG?.company;

    if (!company) return;


    const name =
        company.name ||
        "Abucer Prequer Tech Pvt. Ltd.";

    const shortName =
        company.shortName ||
        name;

    const tagline =
        company.tagline ||
        "Digital & AI solutions for growing businesses";


    document.title =
        `${shortName} — ${tagline}`;


    /* Meta description */

    const descriptionMeta =
        $('meta[name="description"]');

    if (
        descriptionMeta &&
        company.description
    ) {

        descriptionMeta.setAttribute(
            "content",
            company.description
        );
    }


    /* Author */

    const authorMeta =
        $('meta[name="author"]');

    if (authorMeta) {

        authorMeta.setAttribute(
            "content",
            name
        );
    }


    /* Open Graph */

    const ogTitle =
        $('meta[property="og:title"]');

    if (ogTitle) {

        ogTitle.setAttribute(
            "content",
            `${shortName} — ${tagline}`
        );
    }


    const ogDescription =
        $('meta[property="og:description"]');

    if (
        ogDescription &&
        company.description
    ) {

        ogDescription.setAttribute(
            "content",
            company.description
        );
    }
}


/* ============================================================
   HERO VISUAL
============================================================ */

function renderHeroGraphic() {

    const container =
        $("#hero-graphic");

    if (!container) return;

    clearElement(container);


    const wrapper =
        createElement(
            "div",
            "hero-visual-inner"
        );


    wrapper.innerHTML = `
    <svg
      class="hero-svg"
      viewBox="0 0 600 600"
      role="img"
      aria-label="Digital technology illustration"
    >

      <defs>

        <linearGradient
          id="heroGradient"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stop-color="#f0c674"
          />

          <stop
            offset="100%"
            stop-color="#b88635"
          />
        </linearGradient>

        <filter
          id="heroGlow"
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >

          <feGaussianBlur
            stdDeviation="7"
            result="blur"
          />

          <feMerge>
            <feMergeNode
              in="blur"
            />

            <feMergeNode
              in="SourceGraphic"
            />
          </feMerge>

        </filter>

      </defs>


      <!-- Outer rings -->

      <circle
        cx="300"
        cy="300"
        r="205"
        fill="none"
        stroke="url(#heroGradient)"
        stroke-width="1"
        opacity=".18"
      />

      <circle
        cx="300"
        cy="300"
        r="155"
        fill="none"
        stroke="url(#heroGradient)"
        stroke-width="1"
        opacity=".25"
      />

      <circle
        cx="300"
        cy="300"
        r="105"
        fill="none"
        stroke="url(#heroGradient)"
        stroke-width="1"
        opacity=".32"
      />


      <!-- Connecting lines -->

      <path
        d="M300 95V505"
        stroke="url(#heroGradient)"
        stroke-width="1"
        opacity=".12"
      />

      <path
        d="M95 300H505"
        stroke="url(#heroGradient)"
        stroke-width="1"
        opacity=".12"
      />


      <!-- Main core -->

      <circle
        cx="300"
        cy="300"
        r="62"
        fill="#0e141d"
        stroke="url(#heroGradient)"
        stroke-width="2"
        filter="url(#heroGlow)"
      />

      <circle
        cx="300"
        cy="300"
        r="28"
        fill="url(#heroGradient)"
        opacity=".95"
      />


      <!-- Nodes -->

      <g
        fill="url(#heroGradient)"
        filter="url(#heroGlow)"
      >

        <circle
          cx="300"
          cy="95"
          r="6"
        />

        <circle
          cx="505"
          cy="300"
          r="6"
        />

        <circle
          cx="300"
          cy="505"
          r="6"
        />

        <circle
          cx="95"
          cy="300"
          r="6"
        />

        <circle
          cx="154"
          cy="154"
          r="5"
        />

        <circle
          cx="446"
          cy="154"
          r="5"
        />

        <circle
          cx="446"
          cy="446"
          r="5"
        />

        <circle
          cx="154"
          cy="446"
          r="5"
        />

      </g>


      <!-- Network lines -->

      <g
        stroke="url(#heroGradient)"
        stroke-width="1"
        opacity=".35"
      >

        <path
          d="M300 95 154 154"
        />

        <path
          d="M300 95 446 154"
        />

        <path
          d="M505 300 446 154"
        />

        <path
          d="M505 300 446 446"
        />

        <path
          d="M300 505 446 446"
        />

        <path
          d="M300 505 154 446"
        />

        <path
          d="M95 300 154 446"
        />

        <path
          d="M95 300 154 154"
        />

      </g>

    </svg>
  `;


    container.appendChild(
        wrapper
    );
}


/* ============================================================
   MOBILE NAVIGATION
============================================================ */

function setupMobileMenu() {
    const menuToggle =
        document.getElementById("mobile-menu-toggle") ||
        document.getElementById("menu-toggle");

    const navigation =
        document.querySelector(".main-navigation") ||
        document.getElementById("primary-nav");

    if (!menuToggle || !navigation) {
        return;
    }

    menuToggle.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("is-open");

        menuToggle.classList.toggle("is-active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    const navLinks = navigation.querySelectorAll("a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("is-open");
            menuToggle.classList.remove("is-active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", function (event) {
        if (
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navigation.classList.remove("is-open");
            menuToggle.classList.remove("is-active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

/* ============================================================
   HEADER SCROLL EFFECT
============================================================ */

function setupHeaderScroll() {

    const header =
        $("#site-header");

    if (!header) return;


    function updateHeader() {

        if (
            window.scrollY > 30
        ) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );
        }
    }


    updateHeader();


    window.addEventListener(
        "scroll",
        updateHeader,
        {
            passive: true
        }
    );
}


/* ============================================================
   ACTIVE NAVIGATION
============================================================ */

// REPLACE: पुराना setupActiveNavigation() function पूरे का पूरा इस function से replace करें

function setupActiveNavigation() {

    const navLinks = $$("#nav-list a");

    if (!navLinks.length) {
        return;
    }

    // Current HTML page का filename निकालें
    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase() || "index.html";


    navLinks.forEach((link) => {

        const href =
            link.getAttribute("href");

        if (!href) {
            return;
        }

        // पहले सभी active classes हटाएँ
        link.classList.remove("active");


        // सिर्फ internal HTML page links check करें
        if (
            href.endsWith(".html") &&
            !href.includes("#")
        ) {

            const linkPage =
                href
                    .split("/")
                    .pop()
                    .toLowerCase();

            if (linkPage === currentPage) {

                link.classList.add("active");

            }

        }

    });

}


/* ============================================================
   SMOOTH SCROLL
============================================================ */

function setupSmoothScrolling() {

    document.addEventListener(
        "click",
        (event) => {

            const link =
                event.target.closest(
                    'a[href^="#"]'
                );

            if (!link) return;


            const href =
                link.getAttribute(
                    "href"
                );


            if (
                !href ||
                href === "#" ||
                href === "#top"
            ) {

                event.preventDefault();

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

                return;
            }


            const target =
                $(href);

            if (!target) return;


            event.preventDefault();


            const header =
                $("#site-header");

            const headerHeight =
                header
                    ? header.offsetHeight
                    : 0;


            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                15;


            window.scrollTo({
                top:
                    Math.max(
                        0,
                        targetPosition
                    ),
                behavior: "smooth"
            });


            /*
             * Update URL without jumping.
            */

            if (
                history.pushState
            ) {

                history.pushState(
                    null,
                    "",
                    href
                );
            }
        }
    );
}


/* ============================================================
   FOOTER YEAR
============================================================ */

function renderFooterYear() {

    setText(
        "#footer-year",
        new Date().getFullYear()
    );
}


/* ============================================================
   IMAGE ERROR HANDLING
============================================================ */

function setupImageHandling() {

    $$("img").forEach(
        (image) => {

            image.addEventListener(
                "error",
                () => {

                    image.classList.add(
                        "image-error"
                    );
                }
            );
        }
    );
}


/* ============================================================
   SCROLL REVEAL
============================================================ */

function setupRevealAnimation() {

    if (
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    const elements =
        $$(
            ".service-card, .why-item, .expertise-card, .process-step, .tech-category, .portfolio-card"
        );


    if (!elements.length) {
        return;
    }


    elements.forEach(
        (element) => {

            element.classList.add(
                "reveal-ready"
            );
        }
    );


    const observer =
        new IntersectionObserver(
            (entries, obs) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "is-visible"
                            );

                            obs.unobserve(
                                entry.target
                            );
                        }
                    }
                );
            },
            {
                threshold: 0.12
            }
        );


    elements.forEach(
        (element) => {

            observer.observe(
                element
            );
        }
    );
}


/* ============================================================
   REDUCED MOTION SUPPORT
============================================================ */

function setupReducedMotion() {

    const mediaQuery =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );


    if (
        mediaQuery.matches
    ) {

        document.documentElement.classList.add(
            "reduce-motion"
        );
    }
}


/* ============================================================
   INITIALIZE WEBSITE
============================================================ */

function initializeWebsite() {

    if (!CONFIG) {
        return;
    }


    /* Dynamic content */

    renderNavigation();

    renderCompanyInfo();

    renderServices();

    setupServiceHashNavigation();

    renderWhyUs();

    renderExpertise();

    renderProcess();

    renderTechStack();

    renderSocialLinks();

    renderFooterNavigation();

    renderFooterServices();

    renderFooterYear();

    setupPortfolioFilters();


    /* SEO */

    updateSEO();


    /* Visuals */

    renderHeroGraphic();


    /* Interactions */

    setupMobileMenu();

    setupHeaderScroll();

    setupActiveNavigation();

    setupSmoothScrolling();

    setupImageHandling();

    setupRevealAnimation();

    setupReducedMotion();


    /* Website ready */

    document.documentElement.classList.add(
        "js-ready"
    );
}


/* ============================================================
   START
============================================================ */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();
}