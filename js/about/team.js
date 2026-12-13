function startTeam() {
  document.querySelectorAll(".badge").forEach((card) => {
    const dialog = card.querySelector("dialog");
    card.querySelector(".profile").onclick = () => dialog.showModal();
    dialog.onclick = (event) => {
      if (event.target === dialog && !dialog.matches(":hover")) dialog.close();
    };
  });
}
startTeam();
