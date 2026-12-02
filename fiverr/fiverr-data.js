/* © 2026 Maharaj Karna Beera. All rights reserved. Unauthorised copying or reuse is prohibited. See LICENSE. */
/* ============================================================
   Fiverr-only version of the portfolio (served at /fiverr/).
   Share ONLY this page on Fiverr. Fiverr does not allow sharing
   contact details or ways to contact you outside Fiverr, so
   this page removes:
     - the email address and the email contact form
     - the Résumé button (the PDF contains phone and email)
     - LinkedIn / GitHub / email links
   and adds an "Available on Fiverr" badge + contact link
   (see fiverr/index.html).
   Everything else (about, skills, projects, experience) still
   comes from ../data.js, so editing that file updates both pages.
   ============================================================ */

Object.assign(window.PORTFOLIO, {
  email: "",
  resume: "",
  socials: [],
  contact: {
    heading: "Let's work together on Fiverr.",
    text: "To discuss your project or place an order, please message me on Fiverr. All communication and payments stay on Fiverr."
  }
});
