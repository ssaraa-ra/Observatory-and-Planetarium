
// T'dhana demo t'perbashketa per faqet e anetareve dhe adminit.
(function () {
  const DATA_KEY = "observatoryDemoData";
  const SESSION_KEY = "observatoryDemoSession";

  // Cmimet jane shembull per demonstrimin e projektit, jo tarifa zyrtare.
  function getEventPrice(event) {
    if (event && event.price !== undefined && event.price !== null &&
        Number.isFinite(Number(event.price)) && Number(event.price) >= 0) {
      return Number(event.price);
    }

    const prices = {
      "Telescope observation": 8,
      "Planetarium": 6,
      "Solar astronomy": 8,
      "Workshop": 5
    };

    return prices[event ? event.category : ""] ?? 10;
  }

  function getEventImage(event) {
    if (event && event.image) {
      return event.image;
    }

    const images = {
      "Telescope observation": "../assets/images/events/night-observation.svg",
      "Planetarium": "../assets/images/events/planetarium.svg",
      "Solar astronomy": "../assets/images/events/solar-observation.svg",
      "Workshop": "../assets/images/events/astronomy-workshop.svg"
    };

    return images[event ? event.category : ""] || "../assets/images/galaxy-poster.jpg";
  }

  function getDate(daysFromToday) {
    const date = new Date();
    date.setDate(date.getDate() + daysFromToday);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function makeId(prefix) {
    const timePart = Date.now().toString(36).toUpperCase();
    const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
    return `${prefix}-${timePart}-${randomPart}`;
  }

  function makeSampleData() {
    return {
      users: [
        {
          id: "USR-001",
          firstName: "Mira",
          lastName: "Krasniqi",
          email: "mira@example.com",
          password: "SkyDemo123!",
          joined: getDate(-25),
          active: true
        },
        {
          id: "USR-002",
          firstName: "Arben",
          lastName: "Berisha",
          email: "arben@example.com",
          password: "Stars2026!",
          joined: getDate(-18),
          active: true
        },
        {
          id: "USR-003",
          firstName: "Elira",
          lastName: "Gashi",
          email: "elira@example.com",
          password: "Cosmos123!",
          joined: getDate(-11),
          active: true
        }
      ],

      events: [
        {
          id: "EV-001",
          title: "Night Sky Observation",
          category: "Telescope observation",
          description: "Explore the Moon, planets and visible objects with guided telescope observations.",
          date: getDate(4),
          capacity: 25,
          price: 8,
          active: true
        },
        {
          id: "EV-002",
          title: "Planetarium Experience",
          category: "Planetarium",
          description: "A guided journey through stars, galaxies and the scale of the universe.",
          date: getDate(8),
          capacity: 30,
          price: 6,
          active: true
        },
        {
          id: "EV-003",
          title: "Solar Observation",
          category: "Solar astronomy",
          description: "Discover our nearest star using specialist solar-observation equipment.",
          date: getDate(12),
          capacity: 20,
          price: 8,
          active: true
        },
        {
          id: "EV-004",
          title: "Introduction to Astronomy",
          category: "Workshop",
          description: "An accessible introduction to the night sky and observing basics.",
          date: getDate(17),
          capacity: 22,
          price: 5,
          active: true
        }
      ],

      bookings: [
        {
          id: "AOK-2026-00125",
          userId: "USR-001",
          eventId: "EV-001",
          date: getDate(4),
          time: "19:00",
          visitors: 2,
          pricePerPerson: 8,
          totalPrice: 16,
          status: "Confirmed",
          created: getDate(-2)
        },
        {
          id: "AOK-2026-00126",
          userId: "USR-002",
          eventId: "EV-002",
          date: getDate(8),
          time: "17:30",
          visitors: 3,
          pricePerPerson: 6,
          totalPrice: 18,
          status: "Pending",
          created: getDate(-1)
        },
        {
          id: "AOK-2026-00127",
          userId: "USR-003",
          eventId: "EV-003",
          date: getDate(12),
          time: "16:00",
          visitors: 2,
          pricePerPerson: 8,
          totalPrice: 16,
          status: "Confirmed",
          created: getDate(-1)
        },
        {
          id: "AOK-2026-00098",
          userId: "USR-001",
          eventId: "EV-004",
          date: getDate(-14),
          time: "16:00",
          visitors: 1,
          pricePerPerson: 5,
          totalPrice: 5,
          status: "Confirmed",
          created: getDate(-22)
        }
      ],

      messages: [
        {
          id: "MSG-100045",
          name: "Dren Hoxha",
          email: "dren@example.com",
          subject: "Group visit",
          message: "Hello, we are a group of 15 students and would like to arrange a visit.",
          created: getDate(-3),
          status: "New",
          updatedAt: null
        }
      ],

      // Member ratings are attached to the same member records used by the account system.
      ratings: [
        {
          id: "RATING-001",
          userId: "USR-001",
          userName: "Mira K.",
          stars: 5,
          comment: "The planetarium presentation made the scale of the solar system much easier to understand. The team was welcoming and took time to answer our questions.",
          created: getDate(-8)
        },
        {
          id: "RATING-002",
          userId: "USR-002",
          userName: "Arben B.",
          stars: 5,
          comment: "A lovely evening for anyone curious about the night sky. Seeing the Moon through the telescope was a highlight, and the explanations were clear without feeling rushed.",
          created: getDate(-5)
        },
        {
          id: "RATING-003",
          userId: "USR-003",
          userName: "Elira G.",
          stars: 4,
          comment: "I enjoyed the hands-on approach and how approachable the astronomy topics were. It would be great to have even more observing sessions during the year.",
          created: getDate(-2)
        }
      ]
    };
  }

  function saveData(data) {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
  }

  function getData() {
    const savedData = localStorage.getItem(DATA_KEY);

    if (!savedData) {
      const sampleData = makeSampleData();
      saveData(sampleData);
      return sampleData;
    }

    try {
      const data = JSON.parse(savedData);

      if (data && data.users && data.events && data.bookings) {
        let changed = false;

        if (!Array.isArray(data.messages)) {
          data.messages = [];
          changed = true;
        }

        data.messages.forEach(function (message) {
          if (!message.status) { message.status = "New"; changed = true; }
          if (message.updatedAt === undefined) { message.updatedAt = null; changed = true; }
        });

        // Normalize legacy booking records so old and new reservations share one shape.
        data.bookings.forEach(function (booking) {
          const event = data.events.find(function (item) { return item.id === booking.eventId; });
          const unitPrice = booking.pricePerPerson !== undefined && booking.pricePerPerson !== null &&
            Number.isFinite(Number(booking.pricePerPerson))
            ? Number(booking.pricePerPerson)
            : getEventPrice(event);
          if (booking.pricePerPerson === undefined || booking.pricePerPerson === null) {
            booking.pricePerPerson = unitPrice;
            changed = true;
          }
          if (booking.totalPrice === undefined || booking.totalPrice === null) {
            booking.totalPrice = unitPrice * (Number(booking.visitors) || 0);
            changed = true;
          }
          if (!booking.created) { booking.created = booking.date || getDate(0); changed = true; }
        });

        // Siguron qe perdoruesit ekzistues te kene edhe ratings.
        if (!Array.isArray(data.ratings)) {
          data.ratings = [];
          changed = true;
        }

        // Populate the initial member accounts with starter feedback only when no reviews exist.
        // These records use the same user IDs and shape as reviews submitted through Contact.
        if (data.ratings.length === 0) {
          const starterReviews = [
            {
              id: "RATING-001",
              userId: "USR-001",
              userName: "Mira K.",
              stars: 5,
              comment: "The planetarium presentation made the scale of the solar system much easier to understand. The team was welcoming and took time to answer our questions.",
              created: getDate(-8)
            },
            {
              id: "RATING-002",
              userId: "USR-002",
              userName: "Arben B.",
              stars: 5,
              comment: "A lovely evening for anyone curious about the night sky. Seeing the Moon through the telescope was a highlight, and the explanations were clear without feeling rushed.",
              created: getDate(-5)
            },
            {
              id: "RATING-003",
              userId: "USR-003",
              userName: "Elira G.",
              stars: 4,
              comment: "I enjoyed the hands-on approach and how approachable the astronomy topics were. It would be great to have even more observing sessions during the year.",
              created: getDate(-2)
            }
          ];
          const knownMemberIds = data.users.map(function (user) { return user.id; });
          const matchingStarterReviews = starterReviews.filter(function (review) {
            return knownMemberIds.includes(review.userId);
          });
          if (matchingStarterReviews.length) {
            data.ratings = matchingStarterReviews;
            changed = true;
          }
        }

        data.events.forEach(function (event) {
          if (event.price === undefined || event.price === null ||
              !Number.isFinite(Number(event.price))) {
            event.price = getEventPrice(event);
            changed = true;
          }
        });

        if (changed) saveData(data);
        return data;
      }
    } catch (error) {
      // Nese te dhenat jane demtuar, krijojme te dhena prove perseri.
    }

    const sampleData = makeSampleData();
    saveData(sampleData);
    return sampleData;
  }

  function getSession() {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY));
    } catch (error) {
      return null;
    }
  }

  function setSession(session) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function getCurrentUser() {
    const session = getSession();

    if (!session || session.role !== "member") {
      return null;
    }

    return getData().users.find(function (user) {
      return user.id === session.userId;
    }) || null;
  }

  // Ruan ose perditeson vleresimin e nje anetari.
  function addRating(rating) {
    const data = getData();

    const existingIndex = data.ratings.findIndex(function (item) {
      return item.userId === rating.userId;
    });

    const newRating = {
      id: makeId("RATING"),
      userId: rating.userId,
      userName: rating.userName,
      stars: Number(rating.stars),
      comment: rating.comment.trim(),
      created: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      newRating.id = data.ratings[existingIndex].id;
      data.ratings[existingIndex] = newRating;
    } else {
      data.ratings.unshift(newRating);
    }

    saveData(data);
    return newRating;
  }

  // Ruan nje mesazh te ri nga forma e Contact.
  function addMessage(message) {
    const data = getData();

    const newMessage = {
      id: makeId("MSG"),
      name: message.name,
      email: message.email,
      subject: message.subject,
      message: message.message,
      created: new Date().toISOString(),
      status: "New",
      updatedAt: null
    };

    data.messages.push(newMessage);
    saveData(data);

    return newMessage;
  }

  function getReservedPlaces(eventId, excludeBookingId) {
    return getData().bookings
      .filter(function (booking) {
        return booking.eventId === eventId && booking.id !== excludeBookingId &&
          ["Pending", "Confirmed"].includes(booking.status);
      })
      .reduce(function (total, booking) {
        return total + (Number(booking.visitors) || 0);
      }, 0);
  }

  function formatDate(value) {
    if (!value) return "Date not set";

    return new Date(value.includes("T") ? value : `${value}T12:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
      const characters = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };

      return characters[character];
    });
  }

  function showMessage(form, message, isSuccess) {
    const messageBox = form.querySelector(".form-message");

    if (!messageBox) return;

    messageBox.textContent = message;
    messageBox.classList.toggle("success", Boolean(isSuccess));

    // Mesazhi largohet pas disa sekondash.
    setTimeout(function () {
      messageBox.textContent = "";
      messageBox.classList.remove("success");
    }, 5000);
  }

  window.Observatory = {
    getDate,
    makeId,
    getData,
    saveData,
    getSession,
    setSession,
    clearSession,
    getCurrentUser,
    addMessage,
    addRating,
    formatDate,
    getEventPrice,
    getEventImage,
    getReservedPlaces,
    escapeHTML,
    showMessage
  };
})();
