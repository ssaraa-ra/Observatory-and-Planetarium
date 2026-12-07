// ===================================================
// FAQJA E REZERVIMIT (detyra 10 & 11)
// Forme publike per rezervim — s'kerkohet login. Lexon te dhanat e
// perbashketa Observatory (js/storage.js) qe kontrolli i kapacitetit
// te mbetet konsistent me pjesen tjeter te sajtit (admin, my-bookings).
// Çmimi llogaritet per vend, sipas kategorise se eventit (eventet s'kan
// fushe çmimi ne te dhanat e perbashketa).
// ===================================================

document.addEventListener('DOMContentLoaded', function () {
  const app = window.Observatory;
  const form = document.getElementById('booking-form');
  if (!app || !form) return;

  const eventSelect = document.getElementById('booking-event');
  const nameInput = document.getElementById('booking-name');
  const emailInput = document.getElementById('booking-email');
  const visitorsInput = document.getElementById('booking-visitors');
  const summarySeats = document.getElementById('booking-seats-available');
  const summaryPrice = document.getElementById('booking-total-price');
  const submitBtn = form.querySelector("button[type='submit']");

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

  function loadEvents() {
    const data = app.getData();
    const availableEvents = data.events.filter(function (event) {
      return event.active && event.date >= app.getDate(0);
    });

    eventSelect.innerHTML = availableEvents.map(function (event) {
      return '<option value="' + app.escapeHTML(event.id) + '">' +
        app.escapeHTML(event.title) + ' — ' + app.formatDate(event.date) +
        ' — €' + priceFor(event.category) + '</option>';
    }).join('');

    const params = new URLSearchParams(window.location.search);
    const preselect = params.get('event');
    if (preselect && availableEvents.some(function (e) { return e.id === preselect; })) {
      eventSelect.value = preselect;
    }

    if (availableEvents.length === 0) {
      eventSelect.innerHTML = '<option value="">No upcoming events available</option>';
      submitBtn.disabled = true;
    }

    updateSummary();
  }

  function updateSummary() {
    const data = app.getData();
    const selected = data.events.find(function (event) {
      return event.id === eventSelect.value;
    });

    if (!selected) {
      summarySeats.textContent = '—';
      summaryPrice.textContent = '€0';
      return;
    }

    const reserved = getBookedPlaces(data, selected.id);
    const seatsLeft = Math.max(0, selected.capacity - reserved);
    summarySeats.textContent = seatsLeft + ' seats left';

    const visitors = Math.max(0, parseInt(visitorsInput.value, 10) || 0);
    const total = (visitors * priceFor(selected.category)).toFixed(2);
    summaryPrice.textContent = '€' + total;

    submitBtn.disabled = seatsLeft === 0;
  }

  eventSelect.addEventListener('change', updateSummary);
  visitorsInput.addEventListener('input', updateSummary);

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const data = app.getData();
    const selected = data.events.find(function (e) {
      return e.id === eventSelect.value;
    });
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const visitors = parseInt(visitorsInput.value, 10);

    if (!selected) {
      app.showMessage(form, 'Please choose an event.', false);
      return;
    }
    if (!name || !email) {
      app.showMessage(form, 'Please fill in your name and email.', false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      app.showMessage(form, 'Please enter a valid email address.', false);
      return;
    }
    if (!Number.isInteger(visitors) || visitors < 1 || visitors > 10) {
      app.showMessage(form, 'Choose between 1 and 10 seats.', false);
      return;
    }

    const reserved = getBookedPlaces(data, selected.id);
    const seatsLeft = Math.max(0, selected.capacity - reserved);

    if (visitors > seatsLeft) {
      app.showMessage(form, 'Only ' + seatsLeft + ' seat(s) left for this event.', false);
      updateSummary();
      return;
    }

    const totalPrice = visitors * priceFor(selected.category);

    const booking = {
      id: app.makeId('AOK'),
      userId: null,
      guestName: name,
      guestEmail: email,
      eventId: selected.id,
      date: selected.date,
      visitors: visitors,
      totalPrice: totalPrice,
      status: 'Pending',
      created: app.getDate(0)
    };

    data.bookings.unshift(booking);
    app.saveData(data);

    app.showMessage(
      form,
      'Reservation confirmed for ' + visitors + ' seat(s) — total €' + totalPrice +
        '. A confirmation would be emailed to ' + email + '.',
      true
    );
    form.reset();
    visitorsInput.value = 1;
    loadEvents();
  });

  loadEvents();
});