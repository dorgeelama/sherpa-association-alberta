// Reusable event card for the homepage and the events page.
window.CSA.eventCard = function eventCard(event) {
  const {escapeHTML: esc, photo} = window.CSA;
  return '<article class="event-card">' +
    photo(event.photo, event.title + ' – illustrative image') +
    '<div class="content"><div class="meta">' + esc(event.category) + ' · ' +
    esc(event.date) + '</div><h3>' + esc(event.title) + '</h3><p>' +
    esc(event.description) + '</p><button type="button" class="subtle" data-event="' +
    esc(event.id) + '">Event details</button></div></article>';
};
