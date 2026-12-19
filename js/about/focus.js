(() => {
  const dial = document.querySelector("#focus-dial");
  const moon = document.querySelector(".eye-ring .lunar-disc");
  const message = document.querySelector(".focus-feedback strong");
  let target = 67;
  function adjust() {
    const distance = Math.abs(dial.valueAsNumber - target);
    if (distance <= 2) document.dispatchEvent(new CustomEvent("aok:stamp", { detail: "focus" }));
    const blur = Math.max(0, distance - 2) * 0.22;
    moon.style.filter = "blur(" + blur + "px)";
    const report =
      distance <= 2
        ? "In focus ✓"
        : distance < 10
          ? "Almost sharp"
          : distance < 24
            ? "Getting clearer"
            : "Out of focus";
    if (message.textContent !== report) message.textContent = report;
    dial.setAttribute("aria-valuetext", dial.value + " · " + report);
  }
  dial.oninput = adjust;
  document.querySelector("#refocus").onclick = () => {
    target = target >= 50 ? 20 + Math.floor(Math.random() * 21) : 60 + Math.floor(Math.random() * 21);
    dial.value = target >= 50 ? 10 : 90;
    adjust();
    dial.focus();
  };
  adjust();
})();
