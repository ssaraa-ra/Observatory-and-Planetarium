// Shared navigation, account state and small page interactions.
document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  const header = document.querySelector(".site-header");

  // Keep the account links in sync with the current authenticated session on every page.
  let mobileAccountLink = navigation?.querySelector(".mobile-account-link");
  if (navigation && !mobileAccountLink) {
    mobileAccountLink = document.createElement("a");
    mobileAccountLink.className = "nav-link mobile-account-link";
    mobileAccountLink.hidden = true;
    navigation.append(mobileAccountLink);
  }

  function updateAccountNavigation() {
    const accountLink = document.querySelector(".login-link");
    const app = window.Observatory;
    if (!app) return;

    const session = app.getSession();
    const user = app.getCurrentUser();
    const pagePrefix = window.location.pathname.includes("/pages/") ? "" : "pages/";

    if (session && session.role === "admin") {
      if (accountLink) {
        accountLink.textContent = "Admin Panel";
        accountLink.setAttribute("href", pagePrefix + "admin.html");
        accountLink.setAttribute("aria-label", "Open administrator panel");
      }
      if (mobileAccountLink) {
        mobileAccountLink.textContent = "Admin Panel";
        mobileAccountLink.href = pagePrefix + "admin.html";
        mobileAccountLink.hidden = false;
      }
      return;
    }

    if (session && session.role === "member" && user && user.active !== false) {
      if (accountLink) {
        accountLink.textContent = "My Profile";
        accountLink.setAttribute("href", pagePrefix + "my-profile.html");
        accountLink.setAttribute("aria-label", "Open your profile");
      }
      if (mobileAccountLink) {
        mobileAccountLink.textContent = "My Profile";
        mobileAccountLink.href = pagePrefix + "my-profile.html";
        mobileAccountLink.hidden = false;
      }
      return;
    }

    if (accountLink) {
      accountLink.textContent = "Log in";
      accountLink.setAttribute("href", pagePrefix + "login.html");
      accountLink.removeAttribute("aria-label");
    }
    if (mobileAccountLink) {
      mobileAccountLink.textContent = "Log in";
      mobileAccountLink.href = pagePrefix + "login.html";
      mobileAccountLink.hidden = false;
    }
  }


  // Shared About-page rocket scroll-to-top button, available across the site.
  if (!document.getElementById("aok-top")) {
    const topButton = document.createElement("button");
    topButton.id = "aok-top";
    topButton.type = "button";
    topButton.setAttribute("aria-label", "Back to top");
    topButton.title = "Back to top";
    topButton.hidden = true;
    topButton.innerHTML =
      '<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M11 22C9 13 12 6 16 3C20 6 23 13 21 22ZM10 15L6 20V25L11 22M22 15L26 20V25L21 22M14 25L16 30L18 25"/><circle cx="16" cy="13" r="2.4"/></svg>';
    document.body.append(topButton);

    function updateTopButton() {
      topButton.hidden = window.scrollY < Math.min(600, window.innerHeight * 0.68);
    }
    window.addEventListener("scroll", updateTopButton, { passive: true });
    updateTopButton();
    topButton.addEventListener("click", () => {
      document.querySelector(".site-header .brand")?.focus({ preventScroll: true });
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    });
  }

  updateAccountNavigation();
  window.addEventListener("storage", updateAccountNavigation);
  window.addEventListener("pageshow", updateAccountNavigation);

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
      function () { window.jQuery(this).stop(true).animate({ paddingLeft: "4px" }, 120); },
      function () { window.jQuery(this).stop(true).animate({ paddingLeft: "0" }, 120); }
    );
  } else if (menuButton && navigation) {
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

  function updateHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 30);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
});
