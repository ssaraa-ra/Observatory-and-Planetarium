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
});
