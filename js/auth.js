// Login, registration and administrator access.
document.addEventListener("DOMContentLoaded", function () {
  const app = window.Observatory;
  const registerForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");
  const adminForm = document.getElementById("admin-login-form");
  const requestedNext = new URLSearchParams(window.location.search).get("next");

  // Only allow the local booking page as a post-authentication return target.
  function getPostAuthDestination() {
    if (!requestedNext) return "my-bookings.html";
    try {
      const target = new URL(requestedNext, window.location.href);
      if (target.origin === window.location.origin && target.pathname.endsWith("/my-bookings.html")) {
        return target.pathname.split("/").pop() + target.search;
      }
    } catch (error) {
      // Fall back to the member dashboard for malformed destinations.
    }
    return "my-bookings.html";
  }

  // Preserve the booking destination if a visitor switches between sign-in and registration.
  if (requestedNext) {
    document.querySelectorAll(".auth-switch a").forEach(function (link) {
      const destination = link.getAttribute("href");
      if (destination && !destination.includes("?next=")) {
        link.setAttribute("href", destination + "?next=" + encodeURIComponent(requestedNext));
      }
    });
  }

  // Redirect users who already have a valid session to the correct dashboard.
  const session = app.getSession();
  const currentUser = app.getCurrentUser();
  if (session && session.role === "member" && currentUser) {
    window.location.replace("my-bookings.html");
    return;
  }

  if (session && session.role === "admin") {
    window.location.replace("admin.html");
    return;
  }

  if (session) app.clearSession();

  // Show or hide password fields.
  document.querySelectorAll("[data-toggle-password]").forEach(function (button) {
    button.addEventListener("click", function () {
      const input = button.parentElement.querySelector("input");
      if (!input) return;

      const showPassword = input.type === "password";
      input.type = showPassword ? "text" : "password";
      button.textContent = showPassword ? "Hide" : "Show";
      button.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
    });
  });
  
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPassword(password) {
    return password.length >= 8 && /\d/.test(password);
  }

  // Member registration with required-field, format, password and duplicate checks.
  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const form = event.currentTarget;
      const firstName = form.elements.firstName.value.trim();
      const lastName = form.elements.lastName.value.trim();
      const email = form.elements.email.value.trim().toLowerCase();
      const password = form.elements.password.value;
      const confirmPassword = form.elements.confirmPassword.value;
      const acceptedTerms = form.elements.terms.checked;
      const data = app.getData();

      if (!firstName || !lastName || !email || !password || !confirmPassword) {
        app.showMessage(form, "Please complete every field.", false);
        return;
      }

      if (!/^[\p{L}][\p{L}\s'-]{0,39}$/u.test(firstName) ||
          !/^[\p{L}][\p{L}\s'-]{0,39}$/u.test(lastName)) {
        app.showMessage(form, "Names may contain letters, spaces, apostrophes or hyphens only.", false);
        return;
      }

      if (!isValidEmail(email)) {
        app.showMessage(form, "Please enter a valid email address.", false);
        return;
      }

       if (!isValidPassword(password)) {
        app.showMessage(form, "Use at least 8 characters and include a number.", false);
        return;
      }

      if (password !== confirmPassword) {
        app.showMessage(form, "The passwords do not match.", false);
        return;
      }

      if (!acceptedTerms) {
        app.showMessage(form, "Please accept the demo terms to continue.", false);
        return;
      }

      const emailExists = data.users.some(function (user) {
        return user.email.toLowerCase() === email;
      });

      if (emailExists) {
        app.showMessage(form, "This email is already registered. Please sign in.", false);
        return;
      }

    
      const newUser = {
        id: app.makeId("USR"),
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password,
        joined: app.getDate(0),
        active: true
      };

      data.users.push(newUser);
      app.saveData(data);
      app.setSession({ role: "member", userId: newUser.id });
      window.location.href = getPostAuthDestination();
    });
  }

// Member login.
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const form = event.currentTarget;
      const email = form.elements.email.value.trim().toLowerCase();
      const password = form.elements.password.value;

      if (!email || !password) {
        app.showMessage(form, "Enter your email address and password.", false);
        return;
      }

      if (!isValidEmail(email)) {
        app.showMessage(form, "Please enter a valid email address.", false);
        return;
      }

      const data = app.getData();
      const user = data.users.find(function (item) {
        return item.email.toLowerCase() === email && item.password === password && item.active;
      });

      if (!user) {
        app.showMessage(form, "The email or password is incorrect.", false);
        return;
      }

      app.setSession({ role: "member", userId: user.id });
      window.location.href = getPostAuthDestination();
    });
  }

    // Administrator login uses a separate role and destination.
  if (adminForm) {
    adminForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const email = adminForm.elements.email.value.trim().toLowerCase();
      const password = adminForm.elements.password.value;

      if (!email || !password) {
        app.showMessage(adminForm, "Enter the administrator email and password.", false);
        return;
      }

      if (email !== "admin@aok-ks.org" || password !== "OrbitAdmin26!") {
        app.showMessage(adminForm, "The administrator details are incorrect.", false);
        return;
      }

      app.setSession({ role: "admin" });
      window.location.href = "admin.html";
    });
  }

});
