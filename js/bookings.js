// The member page lets a visitor create and manage their bookings.
document.addEventListener("DOMContentLoaded", function () {
  const list = document.getElementById("member-all-bookings");

  // This script is only needed on My Bookings.
  if (!list) return;

  // Member protection.
  const app = window.Observatory;
  const session = app.getSession();
  const user = app.getCurrentUser();

  if (!session || session.role !== "member" || !user) {
    app.clearSession();
    window.location.href = "login.html";
    return;
  }

  const form = document.getElementById("booking-form");
  const eventSelect = document.getElementById("booking-event");
  const eventInfo = document.getElementById("selected-event-info");
  const filter = document.getElementById("member-booking-filter");
  const requestedEventId = new URLSearchParams(window.location.search).get("event");
  const requestedTickets = Number(new URLSearchParams(window.location.search).get("tickets"));
  let lastBookingAt = 0;

  document.getElementById("member-name").textContent = user.firstName;

  function getBookedPlaces(eventId) {
    const data = app.getData();

    return data.bookings
      .filter(function (booking) {
        return booking.eventId === eventId &&
          ["Pending", "Confirmed"].includes(booking.status);
      })
      .reduce(function (total, booking) {
        return total + (Number(booking.visitors) || 0);
      }, 0);
  }

  function loadEvents() {
    const data = app.getData();

    const availableEvents = data.events.filter(function (item) {
      return item.active && item.date >= app.getDate(0);
    });

    eventSelect.innerHTML = availableEvents.map(function (item) {
      return `<option value="${app.escapeHTML(item.id)}">${app.escapeHTML(item.title)}</option>`;
    }).join("");

    if (requestedEventId && availableEvents.some(function (item) { return item.id === requestedEventId; })) {
      eventSelect.value = requestedEventId;
    }
    if (Number.isInteger(requestedTickets) && requestedTickets > 0) {
      form.elements.visitors.value = Math.min(requestedTickets, 200);
    }

    if (availableEvents.length === 0) {
      eventSelect.innerHTML = '<option value="">No upcoming events available</option>';
      form.querySelector("button[type='submit']").disabled = true;
    }

    updateEventInfo();
  }

  function updateEventInfo() {
    const data = app.getData();
    const selectedEvent = data.events.find(function (item) {
      return item.id === eventSelect.value;
    });

    if (!selectedEvent) {
      eventInfo.textContent = "There are no upcoming events to book right now.";
      return;
    }

    const reservedPlaces = getBookedPlaces(selectedEvent.id);
    const placesLeft = Math.max(0, selectedEvent.capacity - reservedPlaces);

    const price = app.getEventPrice(selectedEvent);
    eventInfo.textContent =
      `${app.formatDate(selectedEvent.date)} · ${placesLeft} places available · €${price.toFixed(2)} per visitor`;
    form.elements.visitors.max = Math.max(1, placesLeft);
    if (Number(form.elements.visitors.value) > placesLeft && placesLeft > 0) {
      form.elements.visitors.value = placesLeft;
    }
    form.querySelector("button[type='submit']").disabled = placesLeft === 0;
  }

  function bookingCard(booking, data) {
    const event = data.events.find(function (item) {
      return item.id === booking.eventId;
    });

    const title = event ? event.title : "Event no longer available";
    const statusClass = `status-${booking.status.toLowerCase()}`;
    const cancelButton = ["Pending", "Confirmed"].includes(booking.status)
      ? `<button class="mini-action" type="button" data-cancel-booking="${app.escapeHTML(booking.id)}">Cancel booking</button>`
      : "";

    return `
      <article class="booking-item">
        <div>
          <h3>${app.escapeHTML(title)}</h3>
          <p>${app.formatDate(booking.date)} · ${app.escapeHTML(booking.time)} · ${booking.visitors} visitor(s)</p>
          <div class="booking-meta">
            <span>REFERENCE: ${app.escapeHTML(booking.id)}</span>
            <span>${Number(booking.visitors) || 0} × €${Number(booking.pricePerPerson || 0).toFixed(2)}</span>
            <strong>€${Number(booking.totalPrice || 0).toFixed(2)} total</strong>
          </div>
          <div class="booking-actions">${cancelButton}</div>
        </div>
        <span class="status-pill ${statusClass}">${app.escapeHTML(booking.status)}</span>
      </article>
    `;
  }

  function showBookings() {
    const data = app.getData();
    let bookings = data.bookings.filter(function (booking) {
      return booking.userId === user.id;
    });

    if (filter.value === "upcoming") {
      bookings = bookings.filter(function (booking) {
        return booking.date >= app.getDate(0) &&
          !["Cancelled"].includes(booking.status);
      });
    } else if (filter.value === "past") {
      bookings = bookings.filter(function (booking) {
        return booking.date < app.getDate(0);
      });
    } else if (filter.value === "cancelled") {
      bookings = bookings.filter(function (booking) {
        return booking.status === "Cancelled";
      });
    }

    bookings.sort(function (first, second) {
      return second.date.localeCompare(first.date);
    });

    if (bookings.length === 0) {
      list.innerHTML = '<p class="empty-state">You do not have any bookings in this list.</p>';
      return;
    }

    list.innerHTML = bookings.map(function (booking) {
      return bookingCard(booking, data);
    }).join("");
  }

  eventSelect.addEventListener("change", updateEventInfo);
  filter.addEventListener("change", showBookings);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (Date.now() - lastBookingAt < 1200) {
      app.showMessage(form, "Please wait a moment before submitting another reservation.", false);
      return;
    }

    const data = app.getData();
    const selectedEvent = data.events.find(function (item) {
      return item.id === eventSelect.value;
    });
    const visitors = Number(form.elements.visitors.value);
    const time = form.elements.time.value;

    if (!selectedEvent || !selectedEvent.active) {
      app.showMessage(form, "Please choose an available event.", false);
      return;
    }

    if (!Number.isInteger(visitors) || visitors < 1 || visitors > 200) {
      app.showMessage(form, "Choose a time and between 1 and 200 visitors.", false);
      return;
    }

    const reservedPlaces = getBookedPlaces(selectedEvent.id);

    if (reservedPlaces + visitors > selectedEvent.capacity) {
      app.showMessage(form, "There are not enough places left for this booking.", false);
      updateEventInfo();
      return;
    }

    const booking = {
      id: app.makeId("AOK"),
      userId: user.id,
      eventId: selectedEvent.id,
      date: selectedEvent.date,
      time: time,
      visitors: visitors,
      pricePerPerson: app.getEventPrice(selectedEvent),
      totalPrice: app.getEventPrice(selectedEvent) * visitors,
      status: "Pending",
      created: new Date().toISOString()
    };

    data.bookings.unshift(booking);
    app.saveData(data);
    lastBookingAt = Date.now();

    app.showMessage(form, "Your booking request has been saved. Reference: " + booking.id + " · Total: €" + booking.totalPrice.toFixed(2), true);
    form.reset();
    requestedEventId && (eventSelect.value = requestedEventId);
    requestedEventId && (form.elements.visitors.value = "1");
    loadEvents();
    showBookings();
  });

  // Cancel a booking from the list.
  list.addEventListener("click", function (event) {
    const button = event.target.closest("[data-cancel-booking]");

    if (!button) return;

    const data = app.getData();
    const booking = data.bookings.find(function (item) {
      return item.id === button.dataset.cancelBooking &&
        item.userId === user.id;
    });

    if (!booking || !confirm("Do you want to cancel this booking?")) {
      return;
    }

    booking.status = "Cancelled";
    app.saveData(data);
    const feedback = document.getElementById("booking-history-feedback");
    feedback.textContent = "Booking " + booking.id + " has been cancelled.";
    feedback.classList.add("is-visible");
    loadEvents();
    showBookings();
  });

  loadEvents();
  showBookings();
});
