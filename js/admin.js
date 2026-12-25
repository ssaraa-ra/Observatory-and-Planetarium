// Funksionet e faqes se administratorit.
document.addEventListener("DOMContentLoaded", function () {
  const app = window.Observatory;
  const adminContent = document.getElementById("admin-content");

  if (!adminContent) return;

  // Admin protection.
  // Only authenticated administrators can access the admin dashboard.
  const session = app.getSession();

  if (!session || session.role !== "admin") {
    app.clearSession();
    window.location.href = "admin-login.html";
    return;
  }

  const tabs = document.querySelectorAll("[data-admin-tab]");
  const views = document.querySelectorAll("[data-admin-view]");
  const pageTitle = document.getElementById("admin-page-title");

  function openTab(tabName) {
    tabs.forEach(function (button) {
      button.classList.toggle("is-current", button.dataset.adminTab === tabName);
    });

    views.forEach(function (view) {
      view.classList.toggle("is-visible", view.dataset.adminView === tabName);
    });

    const titles = {
      overview: "Overview",
      bookings: "Bookings",
      events: "Events",
      visitors: "Visitors",
      messages: "Messages"
    };

    pageTitle.textContent = titles[tabName] || "Overview";
  }

  tabs.forEach(function (button) {
    button.addEventListener("click", function () {
      openTab(button.dataset.adminTab);
    });
  });

  document.querySelectorAll("[data-jump-tab]").forEach(function (button) {
    button.addEventListener("click", function () {
      openTab(button.dataset.jumpTab);
    });
  });

  // Shfaq numrat kryesore ne faqen Overview.
  function showOverview(data) {
    const pending = data.bookings.filter(function (booking) {
      return booking.status === "Pending";
    }).length;

    const visitorPlaces = data.bookings.reduce(function (total, booking) {
      return total + booking.visitors;
    }, 0);

    const stats = [
      [data.bookings.length, "Total bookings"],
      [pending, "Waiting for approval"],
      [data.events.filter(function (event) {
        return event.active;
      }).length, "Active events"],
      [visitorPlaces, "Visitor places booked"]
    ];

    document.getElementById("admin-stats").innerHTML = stats.map(function (stat) {
      return `
        <div class="admin-stat">
          <span>${stat[1]}</span>
          <strong>${stat[0]}</strong>
          <small>Current records</small>
        </div>
      `;
    }).join("");

    document.getElementById("pending-count").textContent = pending;
    const unreadMessages = (data.messages || []).filter(function (message) {
      return message.status === "New";
    }).length;
    document.getElementById("messages-count").textContent = unreadMessages;
    document.getElementById("messages-count").hidden = unreadMessages === 0;

    const recentBookings = data.bookings.slice(0, 5);

    document.getElementById("admin-recent-bookings").innerHTML =
      recentBookings.map(function (booking) {
        const user = data.users.find(function (item) {
          return item.id === booking.userId;
        });
        const event = data.events.find(function (item) {
          return item.id === booking.eventId;
        });

        const visitorName = user
          ? `${user.firstName} ${user.lastName}`
          : "Unknown visitor";

        return `
          <div class="profile-line">
            <span>
              ${app.escapeHTML(visitorName)}
              <small class="table-sub">${app.escapeHTML(booking.id)}</small>
            </span>
            <b>
              ${app.escapeHTML(event ? event.title : "Removed event")}
              <small class="table-sub">${app.formatDate(booking.date)}</small>
            </b>
          </div>
        `;
      }).join("") || '<p class="empty-state">No bookings yet.</p>';

    const upcomingEvents = data.events
      .filter(function (event) {
        return event.active && event.date >= app.getDate(0);
      })
      .sort(function (first, second) {
        return first.date.localeCompare(second.date);
      })
      .slice(0, 5);

    document.getElementById("admin-upcoming-events").innerHTML =
      upcomingEvents.map(function (event) {
        return `
          <div class="profile-line">
            <span>${app.escapeHTML(event.title)}</span>
            <b>${app.formatDate(event.date)}</b>
          </div>
        `;
      }).join("") || '<p class="empty-state">No upcoming events.</p>';

  }

  // Shfaq rezervimet dhe lejon kerkimin sipas emrit ose references.
  function showBookings() {
    const data = app.getData();
    const search = document.getElementById("booking-search").value.trim().toLowerCase();
    const status = document.getElementById("booking-status-filter").value;

    const bookings = data.bookings.filter(function (booking) {
      const user = data.users.find(function (item) {
        return item.id === booking.userId;
      });
      const event = data.events.find(function (item) {
        return item.id === booking.eventId;
      });

      const details = [
        booking.id,
        user ? user.firstName : "",
        user ? user.lastName : "",
        event ? event.title : ""
      ].join(" ").toLowerCase();

      const matchesSearch = details.includes(search);
      const matchesStatus = status === "all" || booking.status === status;

      return matchesSearch && matchesStatus;
    });

    const rows = bookings.map(function (booking) {
      const user = data.users.find(function (item) {
        return item.id === booking.userId;
      });
      const event = data.events.find(function (item) {
        return item.id === booking.eventId;
      });

      const visitorName = user
        ? `${user.firstName} ${user.lastName}`
        : "Unknown visitor";

      const eventName = event ? event.title : "Removed event";
      const statusClass = `status-${booking.status.toLowerCase()}`;

      let actionButtons = "";

      if (booking.status === "Pending") {
        actionButtons = `
          <button type="button" data-booking-action="Confirmed" data-booking-id="${app.escapeHTML(booking.id)}">Confirm</button>
          <button type="button" class="danger" data-booking-action="Cancelled" data-booking-id="${app.escapeHTML(booking.id)}">Cancel</button>
        `;
      } else if (booking.status === "Confirmed") {
        actionButtons = `
          <button type="button" class="danger" data-booking-action="Cancelled" data-booking-id="${app.escapeHTML(booking.id)}">Cancel</button>
        `;
      } else {
        actionButtons = '<span class="table-sub">No actions</span>';
      }

      return `
        <tr>
          <td>${app.escapeHTML(booking.id)}</td>
          <td>${app.escapeHTML(visitorName)}</td>
          <td>${app.escapeHTML(eventName)}</td>
          <td>${app.formatDate(booking.date)}<span class="table-sub">${app.escapeHTML(booking.time)}</span></td>
          <td>${Number(booking.visitors) || 0}<span class="table-sub">€${Number(booking.totalPrice || 0).toFixed(2)} total</span></td>
          <td><span class="status-pill ${statusClass}">${app.escapeHTML(booking.status)}</span></td>
          <td><div class="table-actions">${actionButtons}</div></td>
        </tr>
      `;
    });

    document.getElementById("admin-bookings-table").innerHTML =
      rows.join("") || '<tr><td colspan="7">No bookings found.</td></tr>';

    const pending = data.bookings.filter(function (booking) {
      return booking.status === "Pending";
    }).length;

    document.getElementById("pending-count").textContent = pending;
  }

  // Shfaq eventet. Administratori mund t'i ndryshoje ose t'i fshije.
  function showEvents() {
    const data = app.getData();
    const events = data.events.map(function (event) {
      const buttonText = event.active ? "Hide event" : "Publish event";
      const statusText = event.active ? "PUBLISHED" : "HIDDEN";

      return `
        <article class="admin-event-card">
          <span class="auth-index">${app.escapeHTML(statusText)}</span>
          <h3>${app.escapeHTML(event.title)}</h3>
          <p>${app.escapeHTML(event.description)}</p>
          <div class="booking-meta">
            <span>${app.formatDate(event.date)}</span>
            <span>${event.capacity} places</span>
            <span>€${Number(app.getEventPrice(event)).toFixed(2)} / person</span>
          </div>
          <div class="event-actions">
            <button type="button" data-edit-event="${app.escapeHTML(event.id)}">Edit</button>
            <button type="button" data-toggle-event="${app.escapeHTML(event.id)}">${buttonText}</button>
            <button type="button" class="danger" data-delete-event="${app.escapeHTML(event.id)}">Delete</button>
          </div>
        </article>
      `;
    });

    document.getElementById("admin-events-grid").innerHTML =
      events.join("") || '<p class="empty-state">No events have been added.</p>';
  }

  // Shfaq llogarite e anetareve.
  function showVisitors() {
    const data = app.getData();
    const search = document.getElementById("visitor-search").value.trim().toLowerCase();

    const visitors = data.users.filter(function (user) {
      const name = `${user.firstName} ${user.lastName} ${user.email}`.toLowerCase();
      return name.includes(search);
    });

    const rows = visitors.map(function (user) {
      const bookingCount = data.bookings.filter(function (booking) {
        return booking.userId === user.id;
      }).length;

      return `
        <tr>
          <td>${app.escapeHTML(user.firstName)} ${app.escapeHTML(user.lastName)}</td>
          <td>${app.escapeHTML(user.email)}</td>
          <td>${app.formatDate(user.joined)}</td>
          <td>${bookingCount}</td>
        </tr>
      `;
    });

    document.getElementById("admin-visitors-table").innerHTML =
      rows.join("") || '<tr><td colspan="4">No visitors found.</td></tr>';
  }

  function showMessages() {
    const data = app.getData();
    const container = document.getElementById("admin-messages-list");
    const term = document.getElementById("message-search").value.trim().toLowerCase();
    const status = document.getElementById("message-status-filter").value;
    const messages = (data.messages || []).filter(function (message) {
      const searchable = [message.name, message.email, message.subject, message.message].join(" ").toLowerCase();
      return searchable.includes(term) && (status === "all" || message.status === status);
    }).slice().sort(function (a, b) {
      return new Date(b.created).getTime() - new Date(a.created).getTime();
    });

    container.innerHTML = messages.map(function (message) {
      const safeId = app.escapeHTML(message.id);
      const statusClass = "message-status-" + String(message.status || "New").toLowerCase();
      const replySubject = "Re: " + message.subject;
      const replyBody = "\n\n--- Original message ---\n" + message.message;
      const replyHref = "mailto:" + encodeURIComponent(message.email) +
        "?subject=" + encodeURIComponent(replySubject) + "&body=" + encodeURIComponent(replyBody);
      return `
        <article class="admin-message-card ${message.status === "New" ? "is-unread" : ""}">
          <div class="admin-message-top">
            <div><span class="auth-index">${app.escapeHTML(message.id)}</span><h3>${app.escapeHTML(message.subject)}</h3></div>
            <span class="message-status ${statusClass}">${app.escapeHTML(message.status || "New")}</span>
          </div>
          <div class="admin-message-meta"><strong>${app.escapeHTML(message.name)}</strong><a href="mailto:${app.escapeHTML(message.email)}">${app.escapeHTML(message.email)}</a><time datetime="${app.escapeHTML(message.created)}">${app.formatDate(message.created)}</time></div>
          <p class="admin-message-body">${app.escapeHTML(message.message)}</p>
          <div class="admin-message-actions">
            <a class="message-reply-link" href="${replyHref}">Reply by email ↗</a>
            ${message.status !== "Read" && message.status !== "Replied" ? `<button type="button" data-message-action="Read" data-message-id="${safeId}">Mark as read</button>` : ""}
            ${message.status !== "Replied" ? `<button type="button" data-message-action="Replied" data-message-id="${safeId}">Mark replied</button>` : ""}
            <button class="message-delete" type="button" data-message-action="Delete" data-message-id="${safeId}">Delete</button>
          </div>
        </article>
      `;
    }).join("") || '<div class="admin-panel"><p class="empty-state">No messages match this filter.</p></div>';

    const unread = (data.messages || []).filter(function (message) { return message.status === "New"; }).length;
    const count = document.getElementById("messages-count");
    count.textContent = unread;
    count.hidden = unread === 0;
  }

  function refreshPage() {
    const data = app.getData();

    showOverview(data);
    showBookings();
    showEvents();
    showVisitors();
    showMessages();
  }

  const eventForm = document.getElementById("admin-event-form");

  function clearEventForm() {
    eventForm.reset();
    eventForm.elements.eventId.value = "";
    eventForm.elements.price.value = "5";
    updateEventImagePreview();
    document.getElementById("event-form-title").textContent = "Add an event";
    eventForm.querySelector("button[type='submit']").textContent = "Save event";
  }

  document.getElementById("show-event-form").addEventListener("click", function () {
    clearEventForm();
    eventForm.hidden = false;
    eventForm.elements.date.min = app.getDate(0);
  });

  document.getElementById("hide-event-form").addEventListener("click", function () {
    eventForm.hidden = true;
    clearEventForm();
  });

  const eventImageInput = eventForm.elements.image;
  const eventImageTrigger = document.getElementById("event-image-trigger");
  const eventImageName = document.getElementById("event-image-name");
  const eventImagePreview = document.getElementById("event-image-preview");
  const eventImagePreviewText = document.getElementById("event-image-preview-text");

  function updateEventImagePreview(imageSource) {
    const file = eventImageInput.files[0];

    if (!imageSource && file) {
      eventImageName.textContent = file.name;
      const reader = new FileReader();
      reader.onload = function () {
        eventImagePreview.src = reader.result;
        eventImagePreview.hidden = false;
        eventImagePreviewText.hidden = true;
      };
      reader.readAsDataURL(file);
      return;
    }

    if (imageSource) {
      eventImageName.textContent = "Current image";
      eventImagePreview.src = imageSource;
      eventImagePreview.hidden = false;
      eventImagePreviewText.hidden = true;
    } else {
      eventImageName.textContent = "No file chosen";
      eventImagePreview.removeAttribute("src");
      eventImagePreview.hidden = true;
      eventImagePreviewText.hidden = false;
    }
  }

  eventImageTrigger.addEventListener("click", function () {
    eventImageInput.click();
  });

  eventImageInput.addEventListener("change", function () {
    updateEventImagePreview();
  });

  eventForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const title = eventForm.elements.title.value.trim();
    const category = eventForm.elements.category.value.trim();
    const description = eventForm.elements.description.value.trim();
    const date = eventForm.elements.date.value;
    const capacity = Number(eventForm.elements.capacity.value);
    const price = Number(eventForm.elements.price.value);
    const eventId = eventForm.elements.eventId.value;
    const data = app.getData();

    if (!title || !category || !description || date < app.getDate(0)) {
      app.showMessage(eventForm, "Please complete the fields and choose a future date.", false);
      return;
    }

    if (!Number.isInteger(capacity) || capacity < 1 || capacity > 200) {
      app.showMessage(eventForm, "Capacity must be between 1 and 200.", false);
      return;
    }

    if (!Number.isFinite(price) || price < 0 || price > 500) {
      app.showMessage(eventForm, "Price must be between €0 and €500.", false);
      return;
    }

    const imageFile = eventImageInput.files[0];

    if (imageFile && (!imageFile.type.startsWith("image/") || imageFile.size > 2 * 1024 * 1024)) {
      app.showMessage(eventForm, "Choose an image smaller than 2 MB.", false);
      return;
    }

    let uploadedImage = "";

    if (imageFile) {
      uploadedImage = await new Promise(function (resolve, reject) {
        const reader = new FileReader();
        reader.onload = function () { resolve(reader.result); };
        reader.onerror = function () { reject(new Error("Could not read the selected image.")); };
        reader.readAsDataURL(imageFile);
      }).catch(function (error) {
        app.showMessage(eventForm, error.message, false);
        return "";
      });

      if (!uploadedImage) return;
    }

    if (eventId) {
      const eventToEdit = data.events.find(function (item) {
        return item.id === eventId;
      });

      if (eventToEdit) {
        const alreadyReserved = app.getReservedPlaces(eventId);
        if (capacity < alreadyReserved) {
          app.showMessage(eventForm, "Capacity cannot be lower than the " + alreadyReserved + " places already reserved.", false);
          return;
        }
        eventToEdit.title = title;
        eventToEdit.category = category;
        eventToEdit.description = description;
        eventToEdit.date = date;
        eventToEdit.capacity = capacity;
        eventToEdit.price = price;
        if (uploadedImage) eventToEdit.image = uploadedImage;
      }
    } else {
      data.events.push({
        id: app.makeId("EV"),
        title: title,
        category: category,
        description: description,
        date: date,
        capacity: capacity,
        price: price,
        image: uploadedImage || undefined,
        active: true
      });
    }

    app.saveData(data);
    eventForm.hidden = true;
    clearEventForm();
    refreshPage();
  });

  // Veprimet e tabelave dhe kartave trajtohen ne nje vend.
  adminContent.addEventListener("click", function (event) {
    const messageButton = event.target.closest("[data-message-action]");
    if (messageButton) {
      const data = app.getData();
      const message = data.messages.find(function (item) { return item.id === messageButton.dataset.messageId; });
      if (!message) return;
      if (messageButton.dataset.messageAction === "Delete") {
        if (!confirm("Delete this contact message?")) return;
        data.messages = data.messages.filter(function (item) { return item.id !== message.id; });
      } else {
        message.status = messageButton.dataset.messageAction;
        message.updatedAt = new Date().toISOString();
      }
      app.saveData(data);
      refreshPage();
      return;
    }

    const bookingButton = event.target.closest("[data-booking-action]");

    if (bookingButton) {
      const data = app.getData();
      const booking = data.bookings.find(function (item) {
        return item.id === bookingButton.dataset.bookingId;
      });

      if (booking) {
        const nextStatus = bookingButton.dataset.bookingAction;
        if (nextStatus === "Cancelled" && !confirm("Cancel this reservation?")) return;
        if (nextStatus === "Confirmed") {
          const eventRecord = data.events.find(function (item) { return item.id === booking.eventId; });
          if (!eventRecord) {
            alert("This event no longer exists. The booking cannot be confirmed.");
            return;
          }
          if (eventRecord.date < app.getDate(0)) {
            alert("This event has already taken place. The booking cannot be confirmed.");
            return;
          }
          const reservedWithoutThis = data.bookings
            .filter(function (item) { return item.eventId === booking.eventId && item.id !== booking.id && ["Pending", "Confirmed"].includes(item.status); })
            .reduce(function (total, item) { return total + (Number(item.visitors) || 0); }, 0);
          if (reservedWithoutThis + Number(booking.visitors) > Number(eventRecord.capacity)) {
            alert("There are not enough places available to confirm this booking.");
            return;
          }
        }
        booking.status = nextStatus;
        app.saveData(data);
        refreshPage();
      }

      return;
    }

    const editButton = event.target.closest("[data-edit-event]");

    if (editButton) {
      const data = app.getData();
      const eventToEdit = data.events.find(function (item) {
        return item.id === editButton.dataset.editEvent;
      });

      if (!eventToEdit) return;

      eventForm.elements.eventId.value = eventToEdit.id;
      eventForm.elements.title.value = eventToEdit.title;
      eventForm.elements.category.value = eventToEdit.category;
      eventForm.elements.description.value = eventToEdit.description;
      eventForm.elements.date.value = eventToEdit.date;
      eventForm.elements.capacity.value = eventToEdit.capacity;
      eventForm.elements.price.value = eventToEdit.price ?? app.getEventPrice(eventToEdit);
      updateEventImagePreview(app.getEventImage(eventToEdit));

      document.getElementById("event-form-title").textContent = "Edit event";
      eventForm.querySelector("button[type='submit']").textContent = "Save changes";
      eventForm.hidden = false;
      openTab("events");
      return;
    }

    const toggleButton = event.target.closest("[data-toggle-event]");

    if (toggleButton) {
      const data = app.getData();
      const eventToChange = data.events.find(function (item) {
        return item.id === toggleButton.dataset.toggleEvent;
      });

      if (eventToChange) {
        eventToChange.active = !eventToChange.active;
        app.saveData(data);
        refreshPage();
      }

      return;
    }

    const deleteButton = event.target.closest("[data-delete-event]");

    if (deleteButton && confirm("Delete this event? Existing bookings will stay in the records.")) {
      const data = app.getData();
      data.events = data.events.filter(function (item) {
        return item.id !== deleteButton.dataset.deleteEvent;
      });

      app.saveData(data);
      refreshPage();
    }
  });

  document.getElementById("booking-search").addEventListener("input", showBookings);
  document.getElementById("booking-status-filter").addEventListener("change", showBookings);
  document.getElementById("visitor-search").addEventListener("input", showVisitors);
  document.getElementById("message-search").addEventListener("input", showMessages);
  document.getElementById("message-status-filter").addEventListener("change", showMessages);

  document.querySelector("[data-admin-logout]").addEventListener("click", function () {
    app.clearSession();
    window.location.href = "admin-login.html";
  });

  refreshPage();
});
