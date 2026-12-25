// Member profile editing and account preferences.
document.addEventListener("DOMContentLoaded", function () {
  const app = window.Observatory;
  const profileForm = document.getElementById("profile-form");
  const passwordForm = document.getElementById("password-form");
  if (!app || !profileForm || !passwordForm) return;

  let user = app.getCurrentUser();
  if (!user || user.active === false) {
    app.clearSession();
    window.location.replace("login.html");
    return;
  }

  const initials = (user.firstName.charAt(0) + user.lastName.charAt(0)).toUpperCase();
  document.getElementById("profile-initials").textContent = initials;
  document.getElementById("profile-display-name").textContent = user.firstName + " " + user.lastName;
  document.getElementById("profile-member-since").textContent = "Member since " + app.formatDate(user.joined);
  document.getElementById("profile-member-id").textContent = user.id;
  const memberIdSecondary = document.getElementById("profile-member-id-secondary");
  if (memberIdSecondary) memberIdSecondary.textContent = user.id;
  const memberSinceSecondary = document.getElementById("profile-member-since-secondary");
  if (memberSinceSecondary) memberSinceSecondary.textContent = app.formatDate(user.joined);

  function populateProfile() {
    user = app.getCurrentUser();
    profileForm.elements.firstName.value = user.firstName || "";
    profileForm.elements.lastName.value = user.lastName || "";
    profileForm.elements.email.value = user.email || "";
  }

  function validName(value) {
    return /^[\p{L}][\p{L}\s'-]{0,39}$/u.test(value);
  }

  profileForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const firstName = profileForm.elements.firstName.value.trim();
    const lastName = profileForm.elements.lastName.value.trim();
    const email = profileForm.elements.email.value.trim().toLowerCase();
    const data = app.getData();

    if (!validName(firstName) || !validName(lastName)) {
      app.showMessage(profileForm, "Use valid names containing letters, spaces, apostrophes or hyphens.", false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      app.showMessage(profileForm, "Please enter a valid email address.", false);
      return;
    }
    const duplicate = data.users.some(function (item) {
      return item.id !== user.id && item.email.toLowerCase() === email;
    });
    if (duplicate) {
      app.showMessage(profileForm, "That email address is already associated with another account.", false);
      return;
    }

    const savedUser = data.users.find(function (item) { return item.id === user.id; });
    if (!savedUser) return;
    savedUser.firstName = firstName;
    savedUser.lastName = lastName;
    savedUser.email = email;
    app.saveData(data);
    user = savedUser;
    document.getElementById("profile-initials").textContent = (firstName.charAt(0) + lastName.charAt(0)).toUpperCase();
    document.getElementById("profile-display-name").textContent = firstName + " " + lastName;
    app.showMessage(profileForm, "Your profile details have been updated.", true);
  });

  passwordForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const currentPassword = passwordForm.elements.currentPassword.value;
    const newPassword = passwordForm.elements.newPassword.value;
    const confirmPassword = passwordForm.elements.confirmPassword.value;

    if (currentPassword !== user.password) {
      app.showMessage(passwordForm, "Your current password is incorrect.", false);
      return;
    }
    if (newPassword.length < 8 || !/\d/.test(newPassword)) {
      app.showMessage(passwordForm, "Use at least 8 characters and include a number.", false);
      return;
    }
    if (newPassword === currentPassword) {
      app.showMessage(passwordForm, "Choose a password different from your current one.", false);
      return;
    }
    if (newPassword !== confirmPassword) {
      app.showMessage(passwordForm, "The new passwords do not match.", false);
      return;
    }

    const data = app.getData();
    const savedUser = data.users.find(function (item) { return item.id === user.id; });
    if (!savedUser) return;
    savedUser.password = newPassword;
    app.saveData(data);
    user = savedUser;
    passwordForm.reset();
    app.showMessage(passwordForm, "Your password has been updated.", true);
  });

  document.querySelector("[data-profile-logout]").addEventListener("click", function () {
    app.clearSession();
    window.location.href = "login.html";
  });

  populateProfile();
});
