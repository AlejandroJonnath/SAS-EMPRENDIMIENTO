// ... existing code ...
// Redirección (cámbialo por tu ruta deseada)
const REDIRECT_URL = 'http://localhost:4200/';

// Cargar credenciales desde el JSON embebido en el HTML
const AUTH = (() => {
  const el = document.getElementById('auth-data');
  try {
    return JSON.parse(el?.textContent || '{}');
  } catch {
    return {};
  }
})();

const qs = (sel, ctx = document) => ctx.querySelector(sel);
const on = (el, ev, fn) => el && el.addEventListener(ev, fn);

document.addEventListener('DOMContentLoaded', async () => {
  // Año en footer
  const yearEl = qs('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Toggle menú móvil (usa .show como en index.css)
  const navToggle = qs('.nav__toggle');
  const navMenu = qs('#nav-menu');
  on(navToggle, 'click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('show', !expanded);
  });

  // Login
  const form = qs('#login-form');
  const email = qs('#email');
  const password = qs('#password');
  const remember = qs('#remember');
  const alertBox = qs('#login-alert');
  const loginBtn = qs('#login-btn');
  const loginCard = qs('.login-card');

  // Mostrar/ocultar contraseña
  const togglePassword = qs('#toggle-password');
  on(togglePassword, 'click', () => {
    const isText = password.type === 'text';
    password.type = isText ? 'password' : 'text';
    togglePassword.textContent = isText ? '👁️' : '🙈';
    togglePassword.setAttribute('aria-label', isText ? 'Mostrar contraseña' : 'Ocultar contraseña');
    password.focus();
  });

  // Enviar
  on(form, 'submit', async (e) => {
    e.preventDefault();

    // Deshabilitar botón mientras valida
    loginBtn.disabled = true;
    loginBtn.textContent = 'Verificando...';

    // Animación ligera para UX
    await new Promise(r => setTimeout(r, 350));

    const emailVal = (email.value || '').trim().toLowerCase();
    const passVal = (password.value || '').trim();

    const canValidate = AUTH && AUTH.email && AUTH.password;
    const ok = canValidate && emailVal === AUTH.email.toLowerCase() && passVal === AUTH.password;

    // Reset alert clases
    alertBox.className = 'alert';

    if (ok) {
      // Guardar sesión simple si se marcó "Recordarme"
      if (remember && remember.checked) {
        try {
          localStorage.setItem('dentalist_auth', JSON.stringify({ email: AUTH.email, ts: Date.now() }));
        } catch {}
      }

      alertBox.textContent = 'Ingreso exitoso. Redirigiendo...';
      alertBox.classList.add('alert--success', 'alert--show');

      // Espacio para tu href: cambia REDIRECT_URL arriba
      setTimeout(() => { window.location.href = REDIRECT_URL; }, 800);
    } else {
      alertBox.textContent = canValidate ? 'Credenciales incorrectas.' : 'No se pudo validar.';
      alertBox.classList.add('alert--error', 'alert--show');

      // Shake card para feedback
      loginCard.classList.add('login-card--shake');
      setTimeout(() => loginCard.classList.remove('login-card--shake'), 450);

      loginBtn.disabled = false;
      loginBtn.textContent = 'Iniciar sesión';
    }
  });

  // Reiniciar botón si se cambia cualquier campo
  ['input', 'change'].forEach(ev => {
    on(form, ev, () => {
      loginBtn.disabled = false;
      loginBtn.textContent = 'Iniciar sesión';
    });
  });
});