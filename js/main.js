document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  const header = document.querySelector(".site-header");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      navigation.classList.toggle("is-open", open);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
      });
    });
  }

  // qetu headeri merr pak ma shume ngjyre kur zbret poshte
  const updateHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 30);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // jQuery e kemi perdor per kete efekt te vogel te footer-it
  if (window.jQuery) {
    $(".footer-column a").on("mouseenter", function () {
      $(this).stop(true).animate({ paddingLeft: "4px" }, 120);
    }).on("mouseleave", function () {
      $(this).stop(true).animate({ paddingLeft: "0px" }, 120);
    });
  }
});
