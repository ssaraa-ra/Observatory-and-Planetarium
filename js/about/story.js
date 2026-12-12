function startStory() {
  const years = document.querySelectorAll(".years button");
  const moments = document.querySelectorAll(".moment");
  const prev = document.querySelector("#prev");
  const next = document.querySelector("#next");
  let current = 0;

  function show(index) {
    current = index;
    years.forEach((button, i) => {
      button.setAttribute("aria-pressed", i === current);
      moments[i].hidden = i !== current;
    });
    prev.disabled = current === 0;
    next.disabled = current === moments.length - 1;
  }

  years.forEach((button, i) => (button.onclick = () => show(i)));
  prev.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
}
startStory();
