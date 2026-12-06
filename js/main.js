// Shared navigation and small page interactions.
document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  const header = document.querySelector(".site-header");

  // Use jQuery for the menu and footer hover effect when it is loaded.
  if (window.jQuery && menuButton && navigation) {
    const $menu = window.jQuery(menuButton);
    const $navigation = window.jQuery(navigation);

    $menu.on("click", function () {
      const isOpen = $menu.attr("aria-expanded") !== "true";

      $menu.attr("aria-expanded", String(isOpen));
      $menu.attr("aria-label", isOpen ? "Close navigation" : "Open navigation");
      $navigation.toggleClass("is-open", isOpen);
    });

    $navigation.find("a").on("click", function () {
      $menu.attr("aria-expanded", "false");
      $menu.attr("aria-label", "Open navigation");
      $navigation.removeClass("is-open");
    });

    window.jQuery(".footer-column a").hover(
      function () {
        window.jQuery(this).stop(true).animate({ paddingLeft: "4px" }, 120);
      },
      function () {
        window.jQuery(this).stop(true).animate({ paddingLeft: "0" }, 120);
      }
    );
  } else if (menuButton && navigation) {
    // A simple fallback for pages that do not load jQuery.
    menuButton.addEventListener("click", function () {
      const isOpen = menuButton.getAttribute("aria-expanded") !== "true";

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      navigation.classList.toggle("is-open", isOpen);
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
      });
    });
  }

  // The header changes slightly after scrolling.
  function updateHeader() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 30);
    }
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
});
