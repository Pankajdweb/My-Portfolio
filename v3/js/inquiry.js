/* Start a project section.
   Hooks: [data-inquiry-form] (form; data-endpoint, data-subject,
   data-lead-source), [data-inquiry-submit], [data-inquiry-note],
   [data-inquiry-status], [data-project-type="value"] (any link that
   preselects the "What do you need?" option), [data-copy-email],
   [data-copy-label], [data-copy-status].
   With an empty data-endpoint the form opens an email draft. With an
   endpoint it POSTs JSON and expects {"accepted": true}. */
(function () {
  'use strict';

  const EMAIL = 'hello@pankajbuilds.com';
  const LABELS = {
    name: 'Name',
    email: 'Email',
    project_type: 'Project type',
    project_url: 'Site, design, or app link',
    details: 'Project details'
  };
  const ATTRIBUTION_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'];

  function initProjectType(form) {
    document.querySelectorAll('[data-project-type]').forEach(link => {
      link.addEventListener('click', () => {
        const value = link.dataset.projectType;
        const radio = Array.from(form.elements.project_type || []).find(input => input.value === value);
        if (radio) radio.checked = true;
      });
    });
  }

  function initInquiry() {
    const form = document.querySelector('[data-inquiry-form]');
    if (!form) return;
    const endpoint = (form.dataset.endpoint || '').trim();
    const subjectPrefix = form.dataset.subject || 'Project inquiry';
    const leadSource = form.dataset.leadSource || 'website_inquiry';
    const submit = form.querySelector('[data-inquiry-submit]');
    const note = form.querySelector('[data-inquiry-note]');
    const status = form.querySelector('[data-inquiry-status]');
    const query = new URLSearchParams(window.location.search);

    initProjectType(form);

    if (endpoint) {
      submit.textContent = 'Send my brief →';
      if (note) note.textContent = 'Your details will be used to respond to this inquiry.';
    }

    function fail(message, field) {
      status.textContent = message;
      if (!field) return;
      if (field.classList) field.classList.add('is-invalid');
      field.focus();
    }

    form.addEventListener('input', event => {
      if (event.target.classList) event.target.classList.remove('is-invalid');
    });

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (submit.disabled) return;
      const fields = Object.fromEntries(new FormData(form));
      fields.name = (fields.name || '').trim();
      fields.email = (fields.email || '').trim();

      if (!fields.project_type) {
        fail('Please choose what you need.', form.elements.project_type[0]);
        return;
      }
      if (!fields.name) {
        fail('Please enter your name.', form.elements.name);
        return;
      }
      if (!fields.email || !form.elements.email.checkValidity()) {
        fail('Please enter a valid email address.', form.elements.email);
        return;
      }

      if (!endpoint) {
        const body = Object.entries(LABELS)
          .filter(([key]) => (fields[key] || '').trim())
          .map(([key, label]) => label + ': ' + fields[key].trim())
          .join('\n');
        status.textContent = 'Send the draft from your email app. If nothing opens, email ' + EMAIL + ' directly.';
        window.location.href = 'mailto:' + EMAIL + '?subject=' +
          encodeURIComponent(subjectPrefix + ': ' + fields.project_type) + '&body=' + encodeURIComponent(body);
        return;
      }

      const attribution = Object.fromEntries(ATTRIBUTION_KEYS
        .filter(key => query.has(key))
        .map(key => [key, query.get(key)]));
      submit.disabled = true;
      status.textContent = 'Sending your brief…';
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...fields, attribution }),
          signal: AbortSignal.timeout(12000)
        });
        if (!response.ok || (await response.json()).accepted !== true) {
          throw new Error('Lead was not confirmed');
        }
        form.reset();
        status.textContent = 'Your brief was received. I’ll review it and reply by email.';
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'generate_lead', lead_source: leadSource });
      } catch {
        status.textContent = 'I couldn’t confirm receipt. Try again or email ' + EMAIL + '.';
      } finally {
        submit.disabled = false;
      }
    });
  }

  function initCopyEmail() {
    document.querySelectorAll('[data-copy-email]').forEach(button => {
      const label = button.querySelector('[data-copy-label]');
      const status = document.querySelector('[data-copy-status]');
      const email = button.dataset.copyEmail;
      let timer;
      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          window.location.href = 'mailto:' + email;
          return;
        }
        button.classList.add('is-copied');
        if (label) label.textContent = 'Copied';
        if (status) status.textContent = 'Email address copied.';
        clearTimeout(timer);
        timer = setTimeout(() => {
          button.classList.remove('is-copied');
          if (label) label.textContent = email;
          if (status) status.textContent = '';
        }, 2000);
      });
    });
  }

  function init() {
    initInquiry();
    initCopyEmail();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
