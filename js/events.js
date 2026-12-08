// Shfaq eventet e ardhshme, filtron listen, dhe hap detajet e eventit.
document.addEventListener("DOMContentLoaded", function () {
  const app = window.Observatory;
  const grid = document.getElementById("events-grid");

  if (!app || !grid) return;

  const emptyState = document.getElementById("events-empty-state");
  const searchInput = document.getElementById("event-search");
  const categoryFilter = document.getElementById("event-category-filter");
  const dateFilter = document.getElementById("event-date-filter");
  const resetButton = document.getElementById("event-filter-reset");
  const resultsCount = document.getElementById("events-results-count");
  const dialog = document.getElementById("event-dialog");

  const dialogImage = document.getElementById("event-dialog-image");
  const dialogCategory = document.getElementById("event-dialog-category");
  const dialogDate = document.getElementById("event-dialog-date");
  const dialogTitle = document.getElementById("event-dialog-title");
  const dialogDescription = document.getElementById("event-dialog-description");
  const dialogAvailability = document.getElementById("event-dialog-availability");
  const dialogPrice = document.getElementById("event-dialog-price");
  const dialogBookButton = document.getElementById("event-dialog-book");
  const dialogBookLabel = document.getElementById("event-dialog-book-label");

  if (!emptyState || !searchInput || !categoryFilter || !dateFilter ||
      !resetButton || !dialog || !dialogBookButton || !dialogBookLabel) return;

  let currentEventId = "";

  function getBookedPlaces(data, eventId) {
    return data.bookings
      .filter(function (booking) {
        const status = String(booking.status || "").toLowerCase();

        return booking.eventId === eventId &&
          (status === "pending" || status === "confirmed");
      })
      .reduce(function (total, booking) {
        return total + (Number(booking.visitors) || 0);
      }, 0);
  }

  // Kontroll i sigurt i kapacitetit - trajton rastin kur capacity mungon.
  function getPlacesLeft(event, data) {
    const capacity = Number(event.capacity);
    const safeCapacity = Number.isFinite(capacity) ? Math.max(0, capacity) : 0;

    return Math.max(0, safeCapacity - getBookedPlaces(data, event.id));
  }

  function formatPrice(event) {
    return "€" + app.getEventPrice(event).toFixed(2);
  }

  // Veç evente aktive dhe t'ardhshme, renditun sipas dates.
  function getUpcomingEvents(data) {
    return data.events
      .filter(function (event) {
        return event.active && event.date >= app.getDate(0);
      })
      .sort(function (first, second) {
        return first.date.localeCompare(second.date);
      });
  }

  // Kategorite gjenerohen dinamikisht nga te dhanat reale.
  function populateCategories(events) {
    const selectedCategory = categoryFilter.value || "all";
    const categories = Array.from(new Set(events.map(function (event) {
      return event.category;
    }).filter(Boolean))).sort();

    categoryFilter.innerHTML = '<option value="all">All categories</option>' +
      categories.map(function (category) {
        return '<option value="' + app.escapeHTML(category) + '">' +
          app.escapeHTML(category) + '</option>';
      }).join("");

    categoryFilter.value = categories.includes(selectedCategory) ? selectedCategory : "all";
  }

  function createEventCard(event, data) {
    const placesLeft = getPlacesLeft(event, data);
    const isFull = placesLeft === 0;
    const image = app.getEventImage(event);

    return `
      <article class="experience-card event-card">
        <div class="experience-image event-card-image" data-category="${app.escapeHTML(event.category)}">
          <img src="${app.escapeHTML(image)}" alt="${app.escapeHTML(event.title)}" loading="lazy">
          <span class="experience-label">${app.escapeHTML(event.category.toUpperCase())}</span>
          <span class="image-arrow" aria-hidden="true">↗</span>
        </div>
        <div class="experience-info">
          <p class="card-overline">${app.formatDate(event.date)}</p>
          <h3>${app.escapeHTML(event.title)}</h3>
          <p class="experience-description">${app.escapeHTML(event.description)}</p>
          <div class="event-card-meta">
            <span class="event-card-price">${formatPrice(event)} <small>/ person</small></span>
            <span class="event-card-seats${isFull ? " event-card-seats-full" : ""}">
              ${isFull ? "Fully booked" : placesLeft + " places left"}
            </span>
          </div>
          <button class="text-link event-details-button" type="button" data-event-details="${app.escapeHTML(event.id)}">
            View details <span aria-hidden="true">↗</span>
          </button>
        </div>
      </article>
    `;
  }

  // Kerkimi dhe filtrimi (detyra 09).
  function applyFilters() {
    const data = app.getData();
    const term = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const date = dateFilter.value;
    const upcomingEvents = getUpcomingEvents(data);

    const filteredEvents = upcomingEvents.filter(function (event) {
      const searchableText = [event.title, event.category, event.description]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(term) &&
        (category === "all" || event.category === category) &&
        (!date || event.date === date);
    });

    grid.innerHTML = filteredEvents.map(function (event) {
      return createEventCard(event, data);
    }).join("");

    emptyState.hidden = filteredEvents.length > 0;

    if (resultsCount) {
      resultsCount.textContent = filteredEvents.length +
        (filteredEvents.length === 1 ? " experience" : " experiences");
    }
  }

  // Hapja e popup-it me detaje t'eventit.
  function openDetails(eventId) {
    const data = app.getData();
    const selectedEvent = data.events.find(function (event) {
      return event.id === eventId && event.active && event.date >= app.getDate(0);
    });

    if (!selectedEvent) return;

    currentEventId = selectedEvent.id;
    const placesLeft = getPlacesLeft(selectedEvent, data);
    const isFull = placesLeft === 0;

    dialogImage.src = app.getEventImage(selectedEvent);
    dialogImage.alt = selectedEvent.title;
    dialogCategory.textContent = selectedEvent.category;
    dialogDate.textContent = app.formatDate(selectedEvent.date);
    dialogTitle.textContent = selectedEvent.title;
    dialogDescription.textContent = selectedEvent.description;
    dialogAvailability.textContent = placesLeft + " places available";
    dialogPrice.textContent = formatPrice(selectedEvent) + " per person";
    dialogBookButton.disabled = isFull;
    dialogBookLabel.textContent = isFull ? "Fully booked" : "Continue to booking";

    dialog.showModal();
  }

  // Kerkon login para se me vazhdu ne rezervim (vendim i ekipit).
  function goToBooking(eventId) {
    const nextPage = "my-bookings.html?event=" + encodeURIComponent(eventId);
    const user = app.getCurrentUser();

    if (user) {
      window.location.href = nextPage;
    } else {
      window.location.href = "login.html?next=" + encodeURIComponent(nextPage);
    }
  }

  grid.addEventListener("click", function (event) {
    const detailsButton = event.target.closest("[data-event-details]");

    if (detailsButton) {
      openDetails(detailsButton.dataset.eventDetails);
    }
  });

  dialogBookButton.addEventListener("click", function () {
    if (currentEventId && !dialogBookButton.disabled) {
      goToBooking(currentEventId);
    }
  });

  dialog.querySelector("[data-dialog-close]").addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  searchInput.addEventListener("input", applyFilters);
  categoryFilter.addEventListener("change", applyFilters);
  dateFilter.addEventListener("change", applyFilters);

  resetButton.addEventListener("click", function () {
    searchInput.value = "";
    categoryFilter.value = "all";
    dateFilter.value = "";
    applyFilters();
  });

  const upcomingEvents = getUpcomingEvents(app.getData());
  populateCategories(upcomingEvents);
  applyFilters();
});