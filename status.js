/* Status page: read /api/health and say plainly whether the feed is current.
   Fails closed. No tracking, no storage, no third party. */
(function () {
  'use strict';
  var box = document.getElementById('status');
  if (!box || !window.fetch) return;
  var esc = function (v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var when = function (iso) {
    if (!iso) return 'unknown';
    var d = new Date(iso);
    return isNaN(d) ? 'unknown' : d.toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  };
  var age = function (m) {
    if (m == null) return 'unknown';
    if (m < 90) return m + ' min';
    if (m < 2880) return Math.round(m / 60) + ' h';
    return Math.round(m / 1440) + ' d';
  };
  function render(j) {
    var up = j && j.ok === true;
    var colour = up ? 'var(--mint)' : 'var(--flare)';
    var title = up ? 'Up to date' : 'Not verified';
    var why = up
      ? 'The feed is current. Sentinel is at ' + esc(j.level_name) + '.'
      : (j && j.stale ? 'The feed has not updated within the last 90 minutes. Treat the last level as last known, not current.'
        : 'The feed could not be read. This is not an all-clear.');
    var failing = j && j.failing && j.failing.length
      ? '<p class="small">Sources not answering: ' + esc(j.failing.join(', ')) + '.</p>'
      : '<p class="small">Every source the feed counts answered.</p>';
    box.innerHTML =
      '<p style="margin:0 0 6px"><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:' + colour + ';margin-right:8px"></span>' +
      '<strong style="font-size:20px">' + title + '</strong></p>' +
      '<p>' + why + '</p>' +
      '<p class="small">Last scan: ' + esc(when(j && j.updated)) + ' · age ' + esc(age(j && j.age_min)) +
      ' · ' + esc(j && j.signals) + ' signals' + (j && j.level_name ? ' · level ' + esc(j.level_name) : '') + '.</p>' +
      failing +
      '<p class="small">Checked ' + esc(when(j && j.checked_at)) + '.</p>';
  }
  fetch('/api/health', { cache: 'no-store', headers: { Accept: 'application/json' } })
    .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
    .then(function (x) { render(x.j); })
    .catch(function () { render({ ok: false, stale: true }); });
}());
