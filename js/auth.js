// Login, registration and administrator access.
document.addEventListener("DOMContentLoaded", function () {
  const app = window.Observatory;

  // Show or hide password fields.
  document.querySelectorAll("[data-toggle-password]").forEach(function (button) {
    button.addEventListener("click", function () {
      const input = button.parentElement.querySelector("input");

      if (!input) return;

      const showPassword = input.type === "password";
      input.type = showPassword ? "text" : "password";
      button.textContent = showPassword ? "Hide" : "Show";
      button.setAttribute(
        "aria-label",
        showPassword ? "Hide password" : "Show password"
      );
    });
  });

  // Member registration.
  const registerForm = document.getElementById("register-form");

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

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        app.showMessage(form, "Please enter a valid email address.", false);
        return;
      }

      if (password.length < 8 || !/\d/.test(password)) {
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

      window.location.href = "my-bookings.html";
    });
  }

  // Member login.
  const loginForm = document.getElementById("login-form");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const form = event.currentTarget;
      const email = form.elements.email.value.trim().toLowerCase();
      const password = form.elements.password.value;
      const data = app.getData();

      const user = data.users.find(function (item) {
        return item.email.toLowerCase() === email &&
          item.password === password &&
          item.active;
      });

      if (!user) {
        app.showMessage(form, "The email or password is incorrect.", false);
        return;
      }

      app.setSession({ role: "member", userId: user.id });
      window.location.href = "my-bookings.html";
    });
  }

  // Demo administrator login.
  const adminForm = document.getElementById("admin-login-form");

  if (adminForm) {
    adminForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const email = adminForm.elements.email.value.trim().toLowerCase();
      const password = adminForm.elements.password.value;

      if (
        email !== "admin@observatory.demo" ||
        password !== "OrbitAdmin26!"
      ) {
        app.showMessage(adminForm, "The administrator details are incorrect.", false);
        return;
      }

      app.setSession({ role: "admin" });
      window.location.href = "admin.html";
    });
  }
});
