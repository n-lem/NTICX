// GESTIÓN GLOBAL DE TEMA, SESIÓN Y NAVEGACIÓN
// Plataforma NTICx 2026 • EES N° 33 "16 de septiembre"
(() => {
  const THEME_KEY = "nticx-theme";
  const AUTH_KEY = "nticx_auth_token";
  const AUTH_HASH = "0bcae3312f35706863a35699527d76706ad4223ee1905b188233f1d9a8e372fc";
  const isPortableCopy = window.location.protocol === "file:";

  function safeRead(storage, key) {
    try { return storage.getItem(key); } catch (err) { return null; }
  }

  function safeWrite(storage, key, value) {
    try { storage.setItem(key, value); } catch (err) {}
  }

  function safeRemove(storage, key) {
    try { storage.removeItem(key); } catch (err) {}
  }

  // Verificación de autenticación para visor de documentos
  const path = window.location.pathname.toLowerCase();
  const isDocumento = path.includes("documento.html");
  const isAuth = isPortableCopy || safeRead(sessionStorage, AUTH_KEY) === AUTH_HASH;

  if (isDocumento && !isAuth) {
    window.location.replace("index.html");
    return;
  }

  function aplicarTema(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (!isPortableCopy) safeWrite(localStorage, THEME_KEY, theme);
    const buttons = document.querySelectorAll("#theme-toggle-btn, .theme-toggle-btn");
    buttons.forEach(btn => {
      const dark = theme === "dark";
      btn.setAttribute("aria-pressed", String(dark));
      btn.innerHTML = dark
        ? '<span class="theme-icon">☀️</span> <span class="control-text">Modo Claro</span>'
        : '<span class="theme-icon">🌙</span> <span class="control-text">Modo Oscuro</span>';
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    // 1. Inicializar tema
    const savedTheme = isPortableCopy ? "light" : safeRead(localStorage, THEME_KEY) || "light";
    aplicarTema(savedTheme);

    const buttons = document.querySelectorAll("#theme-toggle-btn, .theme-toggle-btn");
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        aplicarTema(currentTheme === "dark" ? "light" : "dark");
      });
    });

    // 2. Control de Bloqueo de Sesión (unificado)
    const lockButtons = document.querySelectorAll("#lock-session-btn, .lock-session-btn");
    lockButtons.forEach(btn => {
      if (isPortableCopy) {
        btn.title = "La copia USB es de acceso local y no utiliza bloqueo de sesión";
      }
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (isPortableCopy) {
          const status = document.getElementById("offline-status");
          if (status) {
            status.textContent = "La copia USB es de acceso local y no utiliza bloqueo de sesión.";
            status.dataset.state = "ready";
            status.hidden = false;
          }
          return;
        }
        safeRemove(sessionStorage, AUTH_KEY);
        if (isDocumento) {
          window.location.href = "index.html";
        } else {
          const authGate = document.getElementById("auth-gate");
          if (authGate) authGate.classList.remove("unlocked");
          const authInput = document.getElementById("auth-password-input");
          if (authInput) {
            authInput.value = "";
            authInput.focus();
          }
          const authMsg = document.getElementById("auth-error-msg");
          if (authMsg) authMsg.textContent = "🔒 Sesión bloqueada.";
        }
      });
    });
  });
})();
