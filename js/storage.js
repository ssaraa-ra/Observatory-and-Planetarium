// Shared demo data for the member and admin pages.
(function () {
  const DATA_KEY = "observatoryDemoData";
  const SESSION_KEY = "observatoryDemoSession";

  function getDate(daysFromToday) {
    const date = new Date();
    date.setDate(date.getDate() + daysFromToday);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function makeId(prefix) {
    return `${prefix}-${Date.now().toString().slice(-6)}`;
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
          active: true
        },
        {
          id: "EV-002",
          title: "Planetarium Experience",
          category: "Planetarium",
          description: "A guided journey through stars, galaxies and the scale of the universe.",
          date: getDate(8),
          capacity: 30,
          active: true
        },
        {
          id: "EV-003",
          title: "Solar Observation",
          category: "Solar astronomy",
          description: "Discover our nearest star using specialist solar-observation equipment.",
          date: getDate(12),
          capacity: 20,
          active: true
        },
        {
          id: "EV-004",
          title: "Introduction to Astronomy",
          category: "Workshop",
          description: "An accessible introduction to the night sky and observing basics.",
          date: getDate(17),
          capacity: 22,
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
          status: "Confirmed",
          created: getDate(-22)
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

  function formatDate(value) {
    if (!value) return "Date not set";

    return new Date(`${value}T12:00:00`).toLocaleDateString("en-GB", {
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
    formatDate,
    escapeHTML,
    showMessage
  };
})();
