/* St Leonards Dental Practice - site behaviour
   Mobile navigation, treatments dropdown, language selector, and the static
   forms. There is no server: the forms hand the message to the visitor's own
   email application via mailto. */
(function () {
  "use strict";

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- dropdown menus ---------- */
  var ddParents = [].slice.call(document.querySelectorAll(".has-dd"));
  ddParents.forEach(function (li) {
    var btn = li.querySelector("button.top-link");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = li.classList.contains("open");
      ddParents.forEach(function (other) {
        other.classList.remove("open");
        var b = other.querySelector("button.top-link");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        li.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-dd")) {
      ddParents.forEach(function (li) {
        li.classList.remove("open");
        var b = li.querySelector("button.top-link");
        if (b) b.setAttribute("aria-expanded", "false");
      });
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    ddParents.forEach(function (li) {
      li.classList.remove("open");
      var b = li.querySelector("button.top-link");
      if (b) b.setAttribute("aria-expanded", "false");
    });
    if (nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      if (burger) burger.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- language selector (Google Translate, no account needed) ---------- */
  var lang = document.getElementById("lang");
  if (lang) {
    lang.addEventListener("change", function () {
      if (!lang.value) return;
      window.location.href = "https://translate.google.com/translate?sl=en&tl=" +
        encodeURIComponent(lang.value) + "&u=" + encodeURIComponent(window.location.href);
    });
  }

  /* ---------- static forms -> mailto ---------- */
  function collect(form) {
    var data = [];
    [].slice.call(form.elements).forEach(function (el) {
      if (!el.name || el.disabled) return;
      var label = el.id ? form.querySelector('label[for="' + el.id + '"]') : null;
      var name = label ? label.textContent.replace(/\*/g, "").trim() : el.name;
      if (el.type === "checkbox") {
        if (el.name === "consent" || el.name === "marketing") {
          data.push(name + ": " + (el.checked ? "yes" : "no"));
        }
        return;
      }
      if (el.value && el.value !== "Please choose") data.push(name + ": " + el.value);
    });
    return data.join("\n");
  }

  function wire(formId, statusId, subject) {
    var form = document.getElementById(formId);
    var status = document.getElementById(statusId);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var to = form.getAttribute("data-mailto");
      var body = collect(form);
      var href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body + "\n\nSent from the St Leonards Dental Practice website.");
      window.location.href = href;
      if (status) {
        status.textContent = "Your email application should open with this message ready to send. " +
          "If it does not, please email " + to + " directly, or call 01208 76611.";
        status.classList.add("on");
      }
    });
  }

  wire("contact-form", "contact-status", "Website enquiry - St Leonards Dental Practice");
  wire("feedback-form", "feedback-status", "Website feedback - St Leonards Dental Practice");
})();
