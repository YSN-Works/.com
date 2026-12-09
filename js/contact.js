/**
 * YSN Works — Contact Form Validation & WhatsApp Brief Builder
 */
(function () {
  'use strict';

  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var utils = window.YSN.utils;

    var fields = {
      name: {
        input: document.getElementById('contactName'),
        error: document.getElementById('errorName'),
        validate: function (val) {
          if (!val.trim()) return 'Please enter your full name.';
          if (val.trim().length < 2) return 'Name must be at least 2 characters.';
          return '';
        }
      },
      email: {
        input: document.getElementById('contactEmail'),
        error: document.getElementById('errorEmail'),
        validate: function (val) {
          if (!val.trim()) return 'Please enter your email address.';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())) {
            return 'Please enter a valid email address.';
          }
          return '';
        }
      },
      phone: {
        input: document.getElementById('contactPhone'),
        error: document.getElementById('errorPhone'),
        validate: function (val) {
          var digits = val.replace(/\D/g, '');
          if (!val.trim()) return 'Please enter your phone or WhatsApp number.';
          if (digits.length < 7) return 'Please enter a valid phone number.';
          return '';
        }
      },
      business: {
        input: document.getElementById('contactBusiness'),
        error: document.getElementById('errorBusiness'),
        validate: function () {
          return '';
        }
      },
      service: {
        input: document.getElementById('contactService'),
        error: document.getElementById('errorService'),
        validate: function (val) {
          if (!val.trim()) return 'Please select a service.';
          return '';
        }
      },
      budget: {
        input: document.getElementById('contactBudget'),
        error: document.getElementById('errorBudget'),
        validate: function (val) {
          if (!val.trim()) return 'Please select an estimated budget.';
          return '';
        }
      },
      deadline: {
        input: document.getElementById('contactDeadline'),
        error: document.getElementById('errorDeadline'),
        validate: function () {
          return '';
        }
      },
      details: {
        input: document.getElementById('contactDetails'),
        error: document.getElementById('errorDetails'),
        validate: function (val) {
          if (!val.trim()) return 'Please describe your project requirements.';
          if (val.trim().length < 10) return 'Please provide at least a short sentence about your project.';
          return '';
        }
      }
    };

    var feedbackBox = document.getElementById('contactFeedback');
    var feedbackTitle = document.getElementById('contactFeedbackTitle');
    var feedbackText = document.getElementById('contactFeedbackText');
    var fallbackLink = document.getElementById('contactFallbackLink');
    var copyBtn = document.getElementById('contactCopyBtn');
    var lastFormattedMessage = '';

    function setFieldError(fieldObj, message) {
      if (!fieldObj || !fieldObj.input) return;
      if (message) {
        fieldObj.input.setAttribute('aria-invalid', 'true');
        if (fieldObj.error) fieldObj.error.textContent = message;
      } else {
        fieldObj.input.removeAttribute('aria-invalid');
        if (fieldObj.error) fieldObj.error.textContent = '';
      }
    }

    // Clear inline errors as user edits
    Object.keys(fields).forEach(function (key) {
      var f = fields[key];
      if (!f.input) return;
      var evt = f.input.tagName === 'SELECT' ? 'change' : 'input';
      f.input.addEventListener(evt, function () {
        if (f.input.getAttribute('aria-invalid') === 'true') {
          setFieldError(f, f.validate(f.input.value));
        }
      });
    });

    function formatWhatsAppBrief() {
      var lines = [
        'Hello YSN Works! I would like to discuss a new project:',
        '',
        '*Full Name:* ' + fields.name.input.value.trim(),
        '*Email:* ' + fields.email.input.value.trim(),
        '*Phone:* ' + fields.phone.input.value.trim(),
        '*Business Name:* ' + (fields.business.input.value.trim() || 'Not specified'),
        '*Service Required:* ' + fields.service.input.value.trim(),
        '*Budget:* ' + fields.budget.input.value.trim(),
        '*Project Deadline:* ' + (fields.deadline.input.value.trim() || 'Flexible'),
        '',
        '*Project Details:*',
        fields.details.input.value.trim()
      ];
      return lines.join('\n');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var firstInvalid = null;
      Object.keys(fields).forEach(function (key) {
        var f = fields[key];
        if (!f.input) return;
        var msg = f.validate(f.input.value);
        setFieldError(f, msg);
        if (msg && !firstInvalid) {
          firstInvalid = f.input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      lastFormattedMessage = formatWhatsAppBrief();
      var waUrl = utils.buildWhatsAppUrl(lastFormattedMessage);

      if (fallbackLink) fallbackLink.href = waUrl;
      if (feedbackBox) feedbackBox.hidden = false;

      var opened = null;
      try {
        opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
      } catch (err) {
        opened = null;
      }

      if (opened) {
        if (feedbackTitle) feedbackTitle.textContent = 'WhatsApp Opened for Review';
        if (feedbackText) {
          feedbackText.textContent =
            'WhatsApp has opened in a new tab with your full project brief pre-filled so you can review and send it directly. If you did not see it, use the button below.';
        }
      } else {
        if (feedbackTitle) feedbackTitle.textContent = 'Open WhatsApp to Send Your Brief';
        if (feedbackText) {
          feedbackText.textContent =
            'Your browser prevented automatic popup opening. Click "Open WhatsApp Manually" below or copy your formatted brief to send it to +92 3079649008.';
        }
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!lastFormattedMessage) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastFormattedMessage).then(
            function () {
              copyBtn.textContent = 'Copied!';
              setTimeout(function () {
                copyBtn.textContent = 'Copy Brief';
              }, 2000);
            },
            function () {
              copyBtn.textContent = 'Copy Manually';
            }
          );
        }
      });
    }
  }

  window.YSN = window.YSN || {};
  window.YSN.contact = {
    init: initContactForm
  };
})();
