// Event listings, filters and detail dialogs, powered by data/events.json.
(async () => {
  const list = document.querySelector('#eventlist');
  const {base, loadData, escapeHTML: esc, eventCard, photo, filterButton, openDialog} = window.CSA;
  let events;
  try {
    events = await loadData('events.json');
  } catch (error) {
    list.textContent = 'Events are temporarily unavailable. Please reload the page.';
    console.error(error);
    return;
  }

  const limit = Number(list.dataset.limit) || Infinity;
  function render(category = 'All') {
    const visible = events.filter(event => category === 'All' || event.category === category).slice(0, limit);
    list.innerHTML = visible.map(eventCard).join('');
    if (!visible.length) list.textContent = 'No events in this category.';
  }

  // Filter categories also come from the event data, so adding a new category needs no code.
  const filters = document.querySelector('[aria-label="Filter event"]');
  if (filters) {
    const categories = ['All', ...new Set(events.map(event => event.category).filter(category => category && category !== 'All'))];
    filters.innerHTML = categories.map((category,index) =>
      '<button type="button" class="filter' + (index === 0 ? ' active' : '') +
      '" data-eventfilter="' + esc(category) + '" aria-pressed="' + (index === 0) + '">' + esc(category) + '</button>'
    ).join('');
    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-eventfilter]');
      if (!button) return;
      filterButton(button);
      render(button.dataset.eventfilter);
    });
  }

  list.addEventListener('click', event => {
    const button = event.target.closest('[data-event]');
    if (!button) return;
    const selected = events.find(item => String(item.id) === button.dataset.event);
    if (!selected) return;
    openDialog(photo(selected.photo, selected.title, 'modalphoto') +
      '<p class="meta">' + esc(selected.category) + ' · SAMPLE EVENT</p>' +
      '<h2 class="modal-title" id="dialog-title">' + esc(selected.title) + '</h2>' +
      '<p><strong>' + esc(selected.date) + '</strong><br>' + esc(selected.place) + '</p>' +
      '<p>' + esc(selected.description) + '</p><p class="note">This event is illustrative and registration is not open.</p>' +
      '<a class="btn red" href="' + base + 'pages/contact.html">Contact the association</a>');
  });

  render();
})();
