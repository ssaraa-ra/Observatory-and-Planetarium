document.querySelectorAll(".pick-row").forEach((row) => {
  const buttons = row.querySelectorAll("button");
  const panels = row.parentElement.querySelectorAll(".activity,.choice-text");
  buttons.forEach((button, index) => {
    button.onclick = () => {
      buttons.forEach((item, i) => {
        item.setAttribute("aria-pressed", i === index);
        panels[i].hidden = i !== index;
      });
    };
  });
});
