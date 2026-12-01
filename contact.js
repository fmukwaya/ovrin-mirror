/* Contact page: do not let a server misconfiguration look like the visitor's mistake.
   The receiver answers GET with X-Contact-Ready: yes|no. When the relay topic is not configured,
   the form is disabled and the page says the fault is ours. No message is stored or sent here. */
(function () {
  'use strict';
  var form = document.querySelector('form[action$="/api/contact"]');
  if (!form) return;
  var sent = document.getElementById('sent');
  var failed = document.getElementById('failed');
  var note = document.getElementById('contact-down');
  function down() {
    if (form) form.hidden = true;
    if (sent) sent.hidden = true;
    if (failed) failed.hidden = true;
    if (note) note.hidden = false;
  }
  if (!window.fetch) return;
  fetch('/api/contact', { method: 'GET', headers: { 'Accept': 'text/plain' } })
    .then(function (r) {
      var ready = (r.headers.get('x-contact-ready') || '').toLowerCase();
      if (ready !== 'yes') down();
    })
    .catch(down);
  form.addEventListener('submit', function () {
    if (form.hidden) return false;
  });
}());
