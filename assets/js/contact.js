/* =========================================================
   ABUCER PREQUER TECH
   Contact Form Controller
   File: assets/js/contact.js
   ========================================================= */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     Wait until DOM is ready
     --------------------------------------------------------- */

  document.addEventListener("DOMContentLoaded", function () {
    initContactForm();
  });

  /* ---------------------------------------------------------
     Main Contact Form Initializer
     --------------------------------------------------------- */

  function initContactForm() {
    const form = document.querySelector("#contact-form");

    // Contact form is not present on every page.
    if (!form) {
      return;
    }

    form.addEventListener("submit", handleSubmit);

    setupFieldValidation(form);
  }

  /* ---------------------------------------------------------
     Submit Handler
     --------------------------------------------------------- */

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    clearFormMessages(form);

    const formData = new FormData(form);

    const data = {
      name: getValue(formData, "name"),
      email: getValue(formData, "email"),
      phone: getValue(formData, "phone"),
      service: getValue(formData, "service"),
      message: getValue(formData, "message")
    };

    const validation = validateForm(data);

    if (!validation.valid) {
      showFormMessage(
        form,
        validation.message,
        "error"
      );

      focusFirstInvalidField(form, validation.field);

      return;
    }

    setFormLoading(form, true);

    /*
      We are not sending the form to a backend yet.

      For the current website version, the form opens
      the user's email application with the collected
      project details.

      A real backend/API can be connected later without
      changing the form UI.
    */

    sendViaEmail(form, data);
  }

  /* ---------------------------------------------------------
     Get Form Value Safely
     --------------------------------------------------------- */

  function getValue(formData, fieldName) {
    const value = formData.get(fieldName);

    if (value === null || value === undefined) {
      return "";
    }

    return String(value).trim();
  }

  /* ---------------------------------------------------------
     Form Validation
     --------------------------------------------------------- */

  function validateForm(data) {
    if (!data.name) {
      return {
        valid: false,
        field: "name",
        message: "Please enter your name."
      };
    }

    if (data.name.length < 2) {
      return {
        valid: false,
        field: "name",
        message: "Please enter a valid name."
      };
    }

    if (!data.email) {
      return {
        valid: false,
        field: "email",
        message: "Please enter your email address."
      };
    }

    if (!isValidEmail(data.email)) {
      return {
        valid: false,
        field: "email",
        message: "Please enter a valid email address."
      };
    }

    if (data.phone && !isValidPhone(data.phone)) {
      return {
        valid: false,
        field: "phone",
        message: "Please enter a valid phone number."
      };
    }

    if (!data.service) {
      return {
        valid: false,
        field: "service",
        message: "Please select a service."
      };
    }

    if (!data.message) {
      return {
        valid: false,
        field: "message",
        message: "Please describe your project or requirement."
      };
    }

    if (data.message.length < 10) {
      return {
        valid: false,
        field: "message",
        message:
          "Please provide a little more detail about your requirement."
      };
    }

    return {
      valid: true,
      field: null,
      message: ""
    };
  }

  /* ---------------------------------------------------------
     Email Validation
     --------------------------------------------------------- */

  function isValidEmail(email) {
    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return emailPattern.test(email);
  }

  /* ---------------------------------------------------------
     Phone Validation
     --------------------------------------------------------- */

  function isValidPhone(phone) {
    /*
      Allows:
      - Indian numbers
      - International numbers
      - spaces
      - + sign
      - hyphens
      - brackets

      We intentionally keep this validation flexible.
    */

    const digitsOnly = phone.replace(/\D/g, "");

    return (
      digitsOnly.length >= 7 &&
      digitsOnly.length <= 15
    );
  }

  /* ---------------------------------------------------------
     Send Form Through Email
     --------------------------------------------------------- */

  function sendViaEmail(form, data) {
    const config = window.SITE_CONFIG || {};

    const company =
      config.company || {};

    const destination =
      company.email ||
      "abucerprequer241123@gmail.com";

    const subject =
      "New Project Enquiry - " +
      data.name;

    const body = [
      "Hello Abucer Prequer Tech,",
      "",
      "I would like to discuss a project.",
      "",
      "Name: " + data.name,
      "Email: " + data.email,
      "Phone: " + (data.phone || "Not provided"),
      "Service: " + data.service,
      "",
      "Project Requirement:",
      data.message,
      "",
      "Sent from the Abucer Prequer Tech website."
    ].join("\n");

    const mailtoURL =
      "mailto:" +
      encodeURIComponent(destination) +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    /*
      Open the user's default email application.
    */

    window.location.href = mailtoURL;

    /*
      Show success message after opening email client.
    */

    setTimeout(function () {
      setFormLoading(form, false);

      showFormMessage(
        form,
        "Your email application has been opened. Please review the message and send it.",
        "success"
      );
    }, 700);
  }

  /* ---------------------------------------------------------
     Field Validation
     --------------------------------------------------------- */

  function setupFieldValidation(form) {
    const fields =
      form.querySelectorAll(
        "input, textarea, select"
      );

    fields.forEach(function (field) {
      field.addEventListener(
        "input",
        function () {
          clearFieldError(field);
        }
      );

      field.addEventListener(
        "change",
        function () {
          clearFieldError(field);
        }
      );
    });
  }

  /* ---------------------------------------------------------
     Clear Field Error
     --------------------------------------------------------- */

  function clearFieldError(field) {
    if (!field) {
      return;
    }

    field.classList.remove(
      "is-invalid"
    );

    field.removeAttribute(
      "aria-invalid"
    );

    const error =
      field.parentElement
        ? field.parentElement.querySelector(
            ".field-error"
          )
        : null;

    if (error) {
      error.remove();
    }
  }

  /* ---------------------------------------------------------
     Focus First Invalid Field
     --------------------------------------------------------- */

  function focusFirstInvalidField(
    form,
    fieldName
  ) {
    if (!fieldName) {
      return;
    }

    const field =
      form.elements[fieldName];

    if (!field) {
      return;
    }

    field.classList.add(
      "is-invalid"
    );

    field.setAttribute(
      "aria-invalid",
      "true"
    );

    field.focus();
  }

  /* ---------------------------------------------------------
     Show Form Message
     --------------------------------------------------------- */

  function showFormMessage(
    form,
    message,
    type
  ) {
    let messageBox =
      form.querySelector(
        ".form-message"
      );

    if (!messageBox) {
      messageBox =
        document.createElement(
          "div"
        );

      messageBox.className =
        "form-message";

      form.prepend(
        messageBox
      );
    }

    messageBox.className =
      "form-message form-message-" +
      type;

    messageBox.textContent =
      message;

    messageBox.setAttribute(
      "role",
      "alert"
    );
  }

  /* ---------------------------------------------------------
     Clear Form Messages
     --------------------------------------------------------- */

  function clearFormMessages(form) {
    const messageBox =
      form.querySelector(
        ".form-message"
      );

    if (messageBox) {
      messageBox.remove();
    }

    const invalidFields =
      form.querySelectorAll(
        ".is-invalid"
      );

    invalidFields.forEach(
      function (field) {
        clearFieldError(field);
      }
    );
  }

  /* ---------------------------------------------------------
     Loading State
     --------------------------------------------------------- */

  function setFormLoading(
    form,
    loading
  ) {
    const submitButton =
      form.querySelector(
        'button[type="submit"], input[type="submit"]'
      );

    if (!submitButton) {
      return;
    }

    if (loading) {
      if (
        !submitButton.dataset.originalText
      ) {
        submitButton.dataset.originalText =
          submitButton.textContent;
      }

      submitButton.disabled =
        true;

      submitButton.setAttribute(
        "aria-busy",
        "true"
      );

      submitButton.textContent =
        "Opening...";
    } else {
      submitButton.disabled =
        false;

      submitButton.removeAttribute(
        "aria-busy"
      );

      if (
        submitButton.dataset.originalText
      ) {
        submitButton.textContent =
          submitButton.dataset.originalText;
      }
    }
  }

})();