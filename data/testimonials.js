/* =========================================================
   ABUCER PREQUER TECH
   Testimonials Data
   File: data/testimonials.js
   ========================================================= */

/*
  IMPORTANT:
  इस file में केवल verified / real testimonials add करें.
  Fake customer names, companies, ratings या reviews
  website पर publish न करें.
*/

window.SITE_TESTIMONIALS = [

  /*
  ---------------------------------------------------------
  Example structure
  ---------------------------------------------------------

  {
    id: "testimonial-001",

    name: "Customer Name",

    role: "Founder / Director / Manager",

    company: "Company Name",

    message:
      "Actual customer feedback goes here.",

    image: "",

    verified: true,

    featured: true
  }

  ---------------------------------------------------------
  फिलहाल कोई fake testimonial नहीं है.
  ---------------------------------------------------------
  */

];


/* =========================================================
   Testimonial Helpers
   ========================================================= */

window.TESTIMONIAL_HELPERS = {

  /* -------------------------------------------------------
     Get all testimonials
     ------------------------------------------------------- */

  getAll: function () {

    return Array.isArray(
      window.SITE_TESTIMONIALS
    )
      ? window.SITE_TESTIMONIALS
      : [];

  },


  /* -------------------------------------------------------
     Get only verified testimonials
     ------------------------------------------------------- */

  getVerified: function () {

    return this.getAll().filter(
      function (testimonial) {

        return testimonial.verified === true;

      }
    );

  },


  /* -------------------------------------------------------
     Get featured testimonials
     ------------------------------------------------------- */

  getFeatured: function () {

    return this.getAll().filter(
      function (testimonial) {

        return (
          testimonial.featured === true &&
          testimonial.verified === true
        );

      }
    );

  },


  /* -------------------------------------------------------
     Find testimonial by ID
     ------------------------------------------------------- */

  getById: function (testimonialId) {

    return this.getAll().find(
      function (testimonial) {

        return (
          testimonial.id === testimonialId
        );

      }
    ) || null;

  }

};