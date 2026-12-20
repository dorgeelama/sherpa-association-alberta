// Gallery collection. Add a record to extend the gallery.
(() => {
  const photos = [
  {
    "title": "Between mountains",
    "category": "Heritage",
    "photo": "rockies",
    "description": "Inspired by the Canadian Rockies, our second home."
  },
  {
    "title": "Gathering together",
    "category": "Community",
    "photo": "community",
    "description": "An illustration of the warmth of a multigenerational community."
  },
  {
    "title": "Threads of tradition",
    "category": "Heritage",
    "photo": "textile",
    "description": "An illustration of Himalayan craftsmanship and cultural identity."
  },
  {
    "title": "Celebrating Losar",
    "category": "Celebrations",
    "photo": "losar",
    "description": "An illustrative scene inspired by new year traditions."
  },
  {
    "title": "Summer outdoors",
    "category": "Community",
    "photo": "picnic",
    "description": "An illustrative community gathering in a city park."
  },
  {
    "title": "The next generation",
    "category": "Community",
    "photo": "volunteer",
    "description": "An illustrative scene of young volunteers planning together."
  }
];
  const list = document.querySelector('#gallerylist');
  const {escapeHTML: esc, photo, filterButton, openDialog} = window.CSA;
  function render(category = 'All') {
    list.innerHTML = photos.map((p, i) => ({...p,index:i})).filter(p => category === 'All' || p.category === category).map(p =>
      '<button class="gallery-item" type="button" data-photo="' + p.index + '">' +
      photo(p.photo,p.title) + '<strong>' + esc(p.title) + '</strong><small>' + esc(p.category) + ' · Illustrative image</small></button>'
    ).join('');
    if (!list.children.length) list.textContent = 'No photos in this category.';
  }
  document.querySelectorAll('[data-galleryfilter]').forEach(button => button.addEventListener('click', () => {
    filterButton(button);
    render(button.dataset.galleryfilter);
  }));
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-photo]');
    if (!button) return;
    const p = photos[Number(button.dataset.photo)];
    if (!p) return;
    openDialog(photo(p.photo,p.title,'modalphoto') + '<p class="meta">Illustrative image</p><h2 class="modal-title" id="dialog-title">' + esc(p.title) + '</h2><p>' + esc(p.description) + '</p>');
  });
  render();
})();
