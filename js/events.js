// ===================================================
// FAQJA E EVENTEVE
// Gjeneron kartelat e eventeve nga te dhanat e perbashketa (window.Observatory,
// prej js/storage.js), dhe implementon kerkimin/filtrimin (detyra 09).
// Çmimi sipas kategorise (detyra 11 per çmimin vazhdon ne booking.html,
// se events.js veç e TREGON çmimin ketu).
// ===================================================

document.addEventListener('DOMContentLoaded', function () {
  const app = window.Observatory;
  if (!app) return; // storage.js s'u ngarkua — s'ka çka me render-u

  // Eventet ne storage.js s'kan çmim, kshtu qe e llogarisim sipas kategorise.
  const PRICE_MAP = {
    'Telescope observation': 8,
    'Planetarium': 6,
    'Solar astronomy': 8,
    'Workshop': 5
  };
  function priceFor(category) {
    return PRICE_MAP[category] || 10;
  }

  function getBookedPlaces(data, eventId) {
    return data.bookings
      .filter(function (booking) {
        return booking.eventId === eventId &&
          ['Pending', 'Confirmed'].includes(booking.status);
      })
      .reduce(function (total, booking) {
        return total + booking.visitors;
      }, 0);
  }

  const grid = document.getElementById('events-grid');
  const emptyState = document.getElementById('events-empty-state');
  const searchInput = document.getElementById('event-search');
  const categoryFilter = document.getElementById('event-category-filter');
  const dateFilter = document.getElementById('event-date-filter');
  const resetBtn = document.getElementById('event-filter-reset');

  if (!grid) return; // s'jem ne faqen e eventeve

  function cardHTML(event, data) {
    const reserved = getBookedPlaces(data, event.id);
    const seatsLeft = Math.max(0, event.capacity - reserved);
    const price = priceFor(event.category);
    const isFull = seatsLeft === 0;

    return (
      '<article class="experience-card" data-id="' + app.escapeHTML(event.id) + '" ' +
      'data-category="' + app.escapeHTML(event.category) + '" ' +
      'data-date="' + app.escapeHTML(event.date) + '" ' +
      'data-title="' + app.escapeHTML(event.title.toLowerCase()) + '">' +
        '<a class="experience-image event-card-image" data-category="' + app.escapeHTML(event.category) + '" ' +
          'href="booking.html?event=' + encodeURIComponent(event.id) + '" ' +
          'aria-label="Reserve ' + app.escapeHTML(event.title) + '">' +
          '<span class="image-number">' + app.escapeHTML(event.id) + '</span>' +
          '<span class="experience-label">' + app.escapeHTML(event.category.toUpperCase()) + '</span>' +
          '<span class="image-arrow" aria-hidden="true">↗</span>' +
        '</a>' +
        '<div class="experience-info">' +
          '<p class="card-overline">' + app.formatDate(event.date) + '</p>' +
          '<h3>' + app.escapeHTML(event.title) + '</h3>' +
          '<p class="experience-description">' + app.escapeHTML(event.description) + '</p>' +
          '<div class="event-card-meta">' +
            '<span class="event-card-price">€' + price + ' / person</span>' +
            '<span class="event-card-seats' + (isFull ? ' event-card-seats-full' : '') + '">' +
              (isFull ? 'Fully booked' : seatsLeft + ' of ' + event.capacity + ' seats left') +
            '</span>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function applyFilters() {
    const term = (searchInput.value || '').toLowerCase().trim();
    const category = categoryFilter.value;
    const date = dateFilter.value;
    let visible = 0;

    grid.querySelectorAll('.experience-card').forEach(function (card) {
      const matchesSearch = card.dataset.title.includes(term);
      const matchesCategory = category === 'all' || card.dataset.category === category;
      const matchesDate = !date || card.dataset.date === date;
      const show = matchesSearch && matchesCategory && matchesDate;
      card.hidden = !show;
      if (show) visible++;
    });

    emptyState.hidden = visible !== 0;
  }

  function render() {
    const data = app.getData();
    const events = data.events.filter(function (event) {
      return event.active;
    });

    grid.innerHTML = events.map(function (event) {
      return cardHTML(event, data);
    }).join('');

    applyFilters();
  }

  searchInput.addEventListener('input', applyFilters);
  categoryFilter.addEventListener('change', applyFilters);
  dateFilter.addEventListener('change', applyFilters);
  resetBtn.addEventListener('click', function () {
    searchInput.value = '';
    categoryFilter.value = 'all';
    dateFilter.value = '';
    applyFilters();
  });

  render();
});