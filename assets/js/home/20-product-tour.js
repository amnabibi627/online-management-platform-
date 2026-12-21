// ============================================================
// Home page - 20-product-tour.js
// Accessible tab switching for the real software screenshots.
// ============================================================

(function () {
  const tabs = Array.from(document.querySelectorAll("[data-tour-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-tour-panel]"));
  if (!tabs.length || !panels.length) return;

  const activate = (targetKey, focusTab) => {
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.tourTab === targetKey;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
      tab.setAttribute("tabindex", isMatch ? "0" : "-1");
      if (isMatch && focusTab) tab.focus();
    });

    panels.forEach((panel) => {
      const isMatch = panel.dataset.tourPanel === targetKey;
      panel.classList.toggle("is-active", isMatch);
      panel.hidden = !isMatch;
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab.dataset.tourTab, false));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(index + step + tabs.length) % tabs.length];
      activate(next.dataset.tourTab, true);
    });
  });

  // Wire secondary "Start 5-Day Free Trial" buttons inside the tour and pricing section
  document.querySelectorAll("[data-tour-signup]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const headerBtn = document.getElementById("userSignupHeaderBtn");
      if (headerBtn) headerBtn.click();
    });
  });

  // Close the free trial modal cleanly when jumping to the separate #pricing section
  document.querySelectorAll("[data-tour-pricing]").forEach((link) => {
    link.addEventListener("click", () => {
      const userModalEl = document.getElementById("userModal");
      if (userModalEl) {
        userModalEl.classList.remove("open");
        userModalEl.setAttribute("aria-hidden", "true");
      }
    });
  });
})();
