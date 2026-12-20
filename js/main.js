// Shared helpers and behaviors. Page-specific code lives in events.js and gallery.js.
(() => {
  const page = document.body.dataset.page;
  const base = page === 'home' ? '' : '../';
  const dialog = document.querySelector('#dialog');
  const dialogContent = document.querySelector('#dialogcontent');

  // Keep bookmarked links from the original single-page prototype working.
  const oldRoute = location.hash.slice(1);
  const routes = ['about', 'events', 'culture', 'gallery', 'membership', 'contact'];
  if (page === 'home' && routes.includes(oldRoute)) {
    location.replace('pages/' + oldRoute + '.html');
  }

  // Data is inserted into templates as text, not executable HTML.
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  const photo = (key, description, extra = '') => {
    const allowed = ['rockies', 'community', 'textile', 'losar', 'picnic', 'volunteer'];
    const safeKey = allowed.includes(key) ? key : 'community';
    return '<div class="photo ' + safeKey + (extra === 'modalphoto' ? ' modalphoto' : '') +
      '" role="img" aria-label="' + escapeHTML(description) + '"></div>';
  };

  async function loadData(filename) {
    const response = await fetch(base + 'data/' + filename);
    if (!response.ok) throw new Error('Unable to load ' + filename);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Expected a JSON array in ' + filename);
    return data;
  }

  function filterButton(button) {
    button.parentElement.querySelectorAll('button').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
  }

  function openDialog(html) {
    dialogContent.innerHTML = html;
    if (!dialog.open) dialog.showModal();
  }

  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  });

  document.querySelectorAll('.demoform').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      form.reset();
      form.querySelector('.success').classList.add('show');
    });
  });

  const committee = document.querySelector('#committee-list');
  if (committee) {
    loadData('committee.json').then(members => {
      committee.innerHTML = members.map(member => '<div class="detail"><h3>' +
        escapeHTML(member.role) + '</h3><p>' + escapeHTML(member.name) + '</p></div>').join('');
      if (!members.length) committee.textContent = 'Committee information to be confirmed.';
    }).catch(() => {
      committee.textContent = 'Committee information is unavailable. Please reload the page.';
    });
  }

  window.CSA = {base, escapeHTML, photo, loadData, filterButton, openDialog};
})();
