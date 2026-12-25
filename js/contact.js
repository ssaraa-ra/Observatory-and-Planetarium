// Contact messages and authenticated Observatory member ratings.
document.addEventListener("DOMContentLoaded", function () {
  const app = window.Observatory;
  const contactForm = document.getElementById("contact-form");
  if (!app) return;

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = contactForm.elements["name"].value.trim();
      const email = contactForm.elements["email"].value.trim();
      const subject = contactForm.elements["subject"].value.trim();
      const message = contactForm.elements["message"].value.trim();

      if (!name || !email || !subject || !message) {
        app.showMessage(contactForm, "Please complete every field.", false);
        return;
      }
      if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
        app.showMessage(contactForm, "Please enter a valid email address.", false);
        return;
      }
      app.addMessage({ name: name, email: email, subject: subject, message: message });
      app.showMessage(contactForm, "Thank you! Your message has been sent successfully.", true);
      contactForm.reset();
    });
  }

  const ratingForm = document.getElementById("rating-form");
  const loginPrompt = document.getElementById("rating-login-prompt");
  const reviewsContainer = document.getElementById("rating-reviews");
  if (!ratingForm || !reviewsContainer) return;

  const user = app.getCurrentUser();
  const session = app.getSession();
  if (user && session && session.role === "member") {
    ratingForm.hidden = false;
    const existing = app.getData().ratings.find(function (rating) { return rating.userId === user.id; });
    if (existing) {
      ratingForm.querySelector('input[name="stars"][value="' + existing.stars + '"]').checked = true;
      ratingForm.elements.comment.value = existing.comment;
      ratingForm.querySelector('button[type="submit"]').textContent = "Update review";
      document.getElementById("rating-value-label").textContent = existing.stars + " out of 5 stars";
    }
  } else {
    loginPrompt.hidden = false;
  }

  function updateStars(selectedValue) {
    ratingForm.querySelectorAll(".star-rating label").forEach(function (label) {
      const input = label.querySelector("input");
      label.classList.toggle("is-active", Number(input.value) <= Number(selectedValue));
    });
  }

  ratingForm.querySelectorAll('input[name="stars"]').forEach(function (input) {
    input.addEventListener("change", function () {
      document.getElementById("rating-value-label").textContent = input.value + " out of 5 stars";
      updateStars(input.value);
    });
  });

  const preselected = ratingForm.querySelector('input[name="stars"]:checked');
  if (preselected) updateStars(preselected.value);

  ratingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const activeUser = app.getCurrentUser();
    const stars = Number(ratingForm.querySelector('input[name="stars"]:checked')?.value);
    const comment = ratingForm.elements.comment.value.trim();

    if (!activeUser) {
      app.showMessage(ratingForm, "Please sign in before submitting a review.", false);
      return;
    }
    if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
      app.showMessage(ratingForm, "Please choose between 1 and 5 stars.", false);
      return;
    }
    if (comment.length < 10) {
      app.showMessage(ratingForm, "Please write at least 10 characters explaining your rating.", false);
      return;
    }

    app.addRating({
      userId: activeUser.id,
      userName: activeUser.firstName + " " + activeUser.lastName.charAt(0) + ".",
      stars: stars,
      comment: comment
    });
    app.showMessage(ratingForm, "Thank you! Your review has been saved.", true);
    renderReviews();
  });

  function renderReviews() {
    const ratings = app.getData().ratings || [];
    if (!ratings.length) {
      reviewsContainer.innerHTML = '<p class="empty-state">Be the first member to share an Observatory review.</p>';
      document.getElementById("rating-average").textContent = "No ratings yet";
      return;
    }
    const average = ratings.reduce(function (total, item) { return total + Number(item.stars); }, 0) / ratings.length;
    document.getElementById("rating-average").textContent = average.toFixed(1) + " / 5 · " + ratings.length + (ratings.length === 1 ? " review" : " reviews");
    reviewsContainer.innerHTML = ratings.slice().sort(function (a, b) { return b.created.localeCompare(a.created); }).map(function (item) {
      const stars = Math.max(1, Math.min(5, Number(item.stars)));
      return '<article class="rating-review"><div class="rating-review-top"><strong>' + app.escapeHTML(item.userName) + '</strong><span class="review-stars" aria-label="' + stars + ' out of 5 stars">' + "★".repeat(stars) + '<span class="empty-stars">' + "★".repeat(5 - stars) + '</span></span></div><p>' + app.escapeHTML(item.comment) + '</p><small>' + app.formatDate(item.created) + '</small></article>';
    }).join("");
  }

  renderReviews();
});
