/* =========================================================
   ABUCER PREQUER TECH
   Portfolio Data
   File: data/portfolio.js
   ========================================================= */

window.SITE_PORTFOLIO = [
  {
    id: "business-website",
    name: "Business Website",
    category: "Website",
    categoryId: "website",
    description: "Professional business website designed around the company's brand, services, information, and customer experience.",
    status: "Concept",
    placeholder: true,
    image: "assets/images/portfolio/business-website.jpg",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    link: ""
  },

  {
    id: "business-management-platform",
    name: "Business Management Platform",
    category: "Web Application",
    categoryId: "web-application",
    description:
      "A custom platform concept for managing business information, workflows, and day-to-day operations.",
    status: "Concept",
    placeholder: true,
    image: "assets/images/portfolio/management-platform.jpg",
    technologies: [
      "JavaScript",
      "Node.js",
      "Database"
    ],
    link: ""
  },

  {
    id: "ai-workflow-automation",
    name: "AI Workflow Automation",
    category: "AI Automation",
    categoryId: "ai-automation",
    description: "An automation concept combining business workflows with AI-powered processing and integrations.",
    status: "Concept",
    placeholder: true,
    image: "assets/images/portfolio/ai-automation.jpg",
    technologies: [
      "AI",
      "APIs",
      "Automation"
    ],
    link: ""
  },

  {
    id: "mobile-business-application",
    name: "Mobile Business Application",
    category: "Mobile App",
    categoryId: "mobile-app",
    description: "A mobile application concept designed around customer or business workflow requirements.",
    status: "Concept",
    placeholder: true,
    image: "assets/images/portfolio/mobile-app.jpg",
    technologies: [
      "React Native",
      "API",
      "Mobile UI"
    ],
    link: ""
  }
];

/* =========================================================
   Portfolio Categories
   ========================================================= */

window.PORTFOLIO_CATEGORIES = [
  {
    id: "all",
    label: "All"
  },

  {
    id: "website",
    label: "Websites"
  },

  {
    id: "web-application",
    label: "Web Applications"
  },

  {
    id: "mobile-app",
    label: "Mobile Apps"
  },

  {
    id: "ai-automation",
    label: "AI & Automation"
  }
];

/* =========================================================
   Portfolio Helper Functions
   ========================================================= */

window.PORTFOLIO_HELPERS = {

  getAll: function () {
    return Array.isArray(window.SITE_PORTFOLIO)
      ? window.SITE_PORTFOLIO
      : [];
  },

  getByCategory: function (categoryId) {
    const projects = this.getAll();

    if (!categoryId || categoryId === "all") {
      return projects;
    }

    return projects.filter(function (project) {
      return project.categoryId === categoryId;
    });
  },

  getById: function (projectId) {
    const projects = this.getAll();

    return (
      projects.find(function (project) {
        return project.id === projectId;
      }) || null
    );
  }

};