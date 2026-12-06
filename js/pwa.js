/*
 * PWA bootstrap: registers the service worker and wires up an optional
 * "Install Portfolio" button using the beforeinstallprompt event.
 *
 * This script intentionally does nothing if the browser doesn't support
 * service workers / installability - it just degrades to a normal website.
 */
(function () {
  "use strict";

  // ---- Service worker registration -----------------------------------
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      // register() is idempotent for the same script URL/scope, so this
      // never creates duplicate registrations even across repeat page loads.
      navigator.serviceWorker.register("/sw.js").catch(function (err) {
        console.warn("Service worker registration failed:", err);
      });
    });
  }

  // ---- Install prompt handling -----------------------------------------
  var deferredInstallPrompt = null;
  var installBtn = document.getElementById("pwa-install-btn");

  function isStandalone() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function hideInstallButton() {
    if (installBtn) {
      installBtn.hidden = true;
    }
  }

  function showInstallButton() {
    if (installBtn && !isStandalone()) {
      installBtn.hidden = false;
    }
  }

  // Never show the button if the app is already installed/running standalone.
  if (isStandalone()) {
    hideInstallButton();
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    // Chrome controls if/when this fires; we just stash the event so we can
    // trigger it later from our own UI instead of a native mini-infobar.
    event.preventDefault();
    deferredInstallPrompt = event;
    showInstallButton();
  });

  if (installBtn) {
    installBtn.addEventListener("click", function () {
      if (!deferredInstallPrompt) {
        return;
      }
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.finally(function () {
        deferredInstallPrompt = null;
        hideInstallButton();
      });
    });
  }

  window.addEventListener("appinstalled", function () {
    deferredInstallPrompt = null;
    hideInstallButton();
  });
})();
