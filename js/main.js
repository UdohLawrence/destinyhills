// Destiny Hills - Shared JS: hamburger, fade-in, form validation
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('primary-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation',
      );
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth < 768) {
          menu.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }
  var fadeEls = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window && fadeEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    fadeEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }
  var yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  function showError(form, message) {
    var box = form.querySelector('.error');
    if (box) {
      box.textContent = message;
      box.classList.add('show');
      box.setAttribute('role', 'alert');
    }
  }
  function hideError(form) {
    var box = form.querySelector('.error');
    if (box) box.classList.remove('show');
  }
  function showSuccess(form, message) {
    var box = form.querySelector('.form-success');
    if (box) {
      box.textContent = message;
      box.classList.add('show');
      box.setAttribute('role', 'status');
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  function isValidEmail(e) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }
  function isValidPhone(p) {
    return /^[+]?[0-9]{7,15}$/.test(p.replace(/[\s\-()]/g, ''));
  }
  var admissionForm = document.getElementById('admission-form');
  if (admissionForm) {
    admissionForm.addEventListener('submit', function (e) {
      e.preventDefault();
      hideError(admissionForm);
      var pupilName = document.getElementById('pupil-name').value.trim();
      var dob = document.getElementById('dob').value;
      var gender = document.getElementById('gender').value;
      var classApplying = document.getElementById('class-applying').value;
      var parentName = document.getElementById('parent-name').value.trim();
      var phone = document.getElementById('parent-phone').value.trim();
      var email = document.getElementById('parent-email').value.trim();
      if (!pupilName)
        return showError(admissionForm, 'Please enter the pupil’s full name.');
      if (!dob)
        return showError(
          admissionForm,
          'Please select the pupil’s date of birth.',
        );
      if (!gender)
        return showError(admissionForm, 'Please select the pupil’s gender.');
      if (!classApplying)
        return showError(
          admissionForm,
          'Please select the class you are applying for.',
        );
      if (!parentName)
        return showError(
          admissionForm,
          'Please enter the parent / guardian’s full name.',
        );
      if (!phone || !isValidPhone(phone))
        return showError(
          admissionForm,
          'Please enter a valid phone number, for example 0703 879 3060.',
        );
      if (!email || !isValidEmail(email))
        return showError(admissionForm, 'Please enter a valid email address.');
      showSuccess(
        admissionForm,
        'Thank you, ' +
          parentName +
          '! Your admission enquiry for ' +
          pupilName +
          ' (' +
          classApplying +
          ') has been received. Our admissions team will contact you within 2 working days. Please keep ready: 2 passport photos, birth certificate, your passport photo, most recent report and immunisation records.',
      );
      admissionForm.reset();
    });
  }
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      hideError(contactForm);
      var name = document.getElementById('contact-name').value.trim();
      var email = document.getElementById('contact-email').value.trim();
      var phone = document.getElementById('contact-phone').value.trim();
      var subject = document.getElementById('contact-subject').value;
      var message = document.getElementById('contact-message').value.trim();
      if (!name) return showError(contactForm, 'Please enter your full name.');
      if (!email || !isValidEmail(email))
        return showError(contactForm, 'Please enter a valid email address.');
      if (!phone || !isValidPhone(phone))
        return showError(contactForm, 'Please enter a valid phone number.');
      if (!subject) return showError(contactForm, 'Please select a subject.');
      if (!message || message.length < 10)
        return showError(
          contactForm,
          'Please enter your message (at least 10 characters).',
        );
      showSuccess(
        contactForm,
        'Thank you, ' +
          name +
          '! Your message about ' +
          subject +
          ' has been received. We will reply within 1 working day.',
      );
      contactForm.reset();
    });
  }
});
