jQuery(function ($) {
  const section = $("#partners");
  const buttons = section.find(".partner-tabs button");
  const panels = section.find("article");
  let current = 0;

  function show(index, animate = true) {
    current = (index + panels.length) % panels.length;
    buttons.attr("aria-pressed", "false").eq(current).attr("aria-pressed", "true");
    panels.stop(true, true).prop("hidden", true);
    const selected = panels.eq(current).prop("hidden", false);
    if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      selected.css("opacity", 0.25).animate({ opacity: 1 }, 220);
    }
  }

  section.find(".partner-controls, .partner-tabs").prop("hidden", false);
  buttons.on("click", function () {
    show(buttons.index(this));
  });
  section.find("[data-step]").on("click", function () {
    show(current + Number(this.dataset.step));
  });
  section.on("keydown", function (event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    show(current + (event.key === "ArrowRight" ? 1 : -1));
    buttons.eq(current).trigger("focus");
  });
  show(0, false);
});
