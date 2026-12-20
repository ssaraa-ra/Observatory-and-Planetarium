jQuery(function ($) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const speed = reduced ? 0 : 180;

  const stats = $(".aok-stats strong").map(function () {
    return { node: this.firstChild, value: parseInt(this.textContent, 10) };
  }).get();
  const counter = $({ progress: 0 });

  function countUp() {
    counter.stop().prop("progress", 0).animate({ progress: 1 }, {
      duration: reduced ? 0 : 1400,
      step: function (progress) {
        stats.forEach(function (stat) {
          stat.node.nodeValue = Math.round(stat.value * progress) + " ";
        });
      }
    });
  }

  if (!reduced && "IntersectionObserver" in window) {
    $("#replay-numbers").prop("hidden", false).on("click", countUp);
    const observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        countUp();
        observer.disconnect();
      }
    });
    observer.observe($(".aok-stats")[0]);
  }

  const items = $(".questions details");
  const search = $("#faq-query");
  $("#faq-tools").prop("hidden", false);

  function filterQuestions() {
    const term = search.val().trim().toLowerCase();
    const matches = items.filter(function () {
      return $(this).text().replace(/\s+/g, " ").toLowerCase().includes(term);
    });
    items.find("p").stop(true, true);
    items.hide();
    matches.show();
    if (term && matches.length === 1) {
      items.prop("open", false);
      matches.prop("open", true);
    }
    $("#faq-count").text(matches.length === 0 ? "No questions found" :
      matches.length + (matches.length === 1 ? " question" : " questions"));
    $("#faq-clear").prop("hidden", !search.val());
  }

  search.on("input", filterQuestions);
  $("#faq-clear").on("click", function () {
    search.val("").trigger("input").trigger("focus");
  });
  search.on("keydown", function (event) {
    if (event.key === "Escape") $("#faq-clear").trigger("click");
  });
  filterQuestions();

  items.find("summary").on("click", function (event) {
    event.preventDefault();
    items.find("p").stop(true, true);
    const current = $(this).parent();
    const closing = current.prop("open");
    items.not(current).prop("open", false);
    const answer = current.find("p");
    if (closing) {
      answer.slideUp(speed, function () {
        current.prop("open", false);
        answer.show();
      });
    } else {
      current.prop("open", true);
      answer.hide().slideDown(speed);
    }
  });

  const key = "aok.virtualVisit.rating.v1";
  const stars = $("#visit-stars button");
  const comment = $("#visit-comment");
  const remove = $("#visit-delete");
  let rating = 0;

  function message(text, error = false) {
    $("#visit-message").toggleClass("error", error).text(text);
  }

  function rate(value) {
    rating = value;
    stars.each(function (index) {
      const active = index < rating;
      $(this).text(active ? "★" : "☆").toggleClass("lit", active)
        .attr("aria-pressed", index + 1 === rating);
    });
  }

  $(".aok-review").prop("hidden", false);
  stars.on("click", function () {
    rate(stars.index(this) + 1);
    message(rating + " / 5");
  });
  comment.on("input", function () {
    $("#visit-length").text(comment.val().length + " / 300");
    message("");
  });

  $("#aok-review-form").on("submit", function (event) {
    event.preventDefault();
    const text = comment.val().trim();
    if (!rating) {
      message("Choose a star rating.", true);
      stars.first().trigger("focus");
      return;
    }
    if (!text || text.length > 300) {
      message("Write a comment of 1 to 300 characters.", true);
      comment.trigger("focus");
      return;
    }
    try {
      localStorage.setItem(key, JSON.stringify({ rating, text }));
      remove.prop("hidden", false);
      message("Saved in this browser. Save again to update your rating.");
    } catch {
      message("Could not save. Check browser storage settings.", true);
    }
  });

  remove.on("click", function () {
    try {
      localStorage.removeItem(key);
      rate(0);
      comment.val("").trigger("input");
      remove.prop("hidden", true);
      message("Saved rating deleted.");
    } catch {
      message("Could not delete the saved rating.", true);
    }
  });

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && Number.isInteger(saved.rating) && saved.rating >= 1 && saved.rating <= 5 &&
        typeof saved.text === "string" && saved.text.length <= 300) {
      rate(saved.rating);
      comment.val(saved.text).trigger("input");
      remove.prop("hidden", false);
      message("Your saved rating in this browser.");
    }
  } catch {
    message("Could not read the saved rating.", true);
  }
});
