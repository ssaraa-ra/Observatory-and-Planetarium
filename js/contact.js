// Trajton dergimin e formes se Contact: validon fushat, ruan mesazhin dhe shfaq konfirmim.
document.addEventListener("DOMContentLoaded", function () {
  const app = window.Observatory;
  const form = document.getElementById("contact-form");

  if (!app || !form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      app.showMessage(form, "Ju lutem plotsoni t'gjitha fushat.", false);
      return;
    }

    if (!emailPattern.test(email)) {
      app.showMessage(form, "Ju lutem shkruani nji email valid.", false);
      return;
    }

    app.addMessage({
      name: name,
      email: email,
      subject: subject,
      message: message
    });

    app.showMessage(form, "Faleminderit! Mesazhi juaj u dergua me sukses.", true);
    form.reset();
  });
});