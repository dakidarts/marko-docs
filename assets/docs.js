/* MarkO Documentation interactions. */
(function () {
  'use strict';

  var root = document.documentElement;

  // Theme
  document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
    button.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('marko-docs-theme', next); } catch (e) {}
    });
  });

  // Mobile navigation
  var sidebar = document.getElementById('docsNav');
  var backdrop = document.querySelector('[data-nav-close]');
  document.querySelectorAll('[data-nav-toggle]').forEach(function (button) {
    button.addEventListener('click', function () {
      var open = sidebar.classList.toggle('is-open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (backdrop) backdrop.hidden = !open;
    });
  });
  if (backdrop) {
    backdrop.addEventListener('click', function () {
      sidebar.classList.remove('is-open');
      backdrop.hidden = true;
    });
  }

  // Lightbox
  var lightbox = document.getElementById('lightbox');
  var lightboxImage = document.getElementById('lightboxImage');
  var lightboxCaption = document.getElementById('lightboxCaption');
  document.querySelectorAll('[data-lightbox]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      lightboxImage.src = trigger.getAttribute('data-lightbox');
      lightboxImage.alt = trigger.getAttribute('data-caption') || '';
      lightboxCaption.textContent = trigger.getAttribute('data-caption') || '';
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
    });
  });
  document.querySelectorAll('[data-lightbox-close]').forEach(function (button) {
    button.addEventListener('click', function () { lightbox.close(); });
  });
  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) lightbox.close();
    });
  }

  // Code tabs
  document.querySelectorAll('.code-tabs').forEach(function (tabs) {
    var buttons = tabs.querySelectorAll('.code-tabs-header button');
    var panes = tabs.querySelectorAll('pre');
    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('is-active'); });
        panes.forEach(function (p) { p.hidden = true; });
        button.classList.add('is-active');
        if (panes[index]) panes[index].hidden = false;
      });
    });
  });

  // Search
  var dialog = document.getElementById('searchDialog');
  var input = document.getElementById('searchInput');
  var results = document.getElementById('searchResults');
  var index = null;
  function loadIndex() {
    if (index) return Promise.resolve(index);
    return fetch('search-index.json').then(function (response) { return response.json(); }).then(function (data) {
      index = data;
      return index;
    }).catch(function () { index = []; return index; });
  }
  function openSearch() {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    loadIndex().then(function () { if (input) input.focus(); });
  }
  document.querySelectorAll('[data-search-open]').forEach(function (button) {
    button.addEventListener('click', openSearch);
  });
  document.addEventListener('keydown', function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
  });
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c];
    });
  }
  function search(query) {
    if (!results) return;
    query = (query || '').trim().toLowerCase();
    if (!query) { results.innerHTML = '<div class="search-empty">Type to search the manual, features and guides.</div>'; return; }
    loadIndex().then(function (items) {
      var matches = items.filter(function (item) {
        return (item.title + ' ' + item.description + ' ' + (item.keywords || '')).toLowerCase().indexOf(query) >= 0;
      }).slice(0, 12);
      results.innerHTML = matches.length
        ? matches.map(function (item) {
            return '<a class="search-result" href="' + item.url + '"><div class="search-result-title">' + escapeHtml(item.title) + '</div><div class="search-result-desc">' + escapeHtml(item.description) + '</div></a>';
          }).join('')
        : '<div class="search-empty">No matches for “' + escapeHtml(query) + '”.</div>';
    });
  }
  if (input) input.addEventListener('input', function () { search(input.value); });
  if (dialog) dialog.addEventListener('close', function () { if (input) input.value = ''; });
})();
