// Utilidades básicas: navegación, precios, formulario
document.addEventListener('DOMContentLoaded', () => {
    // Año dinámico en footer
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Toggle menú móvil
    const navToggle = document.querySelector('.nav__toggle');
    const navMenu = document.getElementById('nav-menu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('show');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Scroll suave para anclas
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const targetId = a.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                if (navMenu && navMenu.classList.contains('show')) {
                    navMenu.classList.remove('show');
                    navToggle?.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    // Toggle precios mensual/anual
    const togglePrecios = document.getElementById('toggle-precios');
    const priceEls = document.querySelectorAll('.price-card__price');
    if (togglePrecios && priceEls.length) {
        const updatePrices = () => {
            priceEls.forEach(el => {
                const monthly = el.getAttribute('data-monthly');
                const yearly = el.getAttribute('data-yearly');
                const useYearly = togglePrecios.checked;
                const value = useYearly && yearly ? yearly : monthly;
                el.innerHTML = `${value} <span class="price-card__period">/mes</span>`;
            });
        };
        togglePrecios.addEventListener('change', updatePrices);
        updatePrices();
    }

    // Formulario de demo
    const form = document.getElementById('demo-form');
    const statusEl = document.getElementById('form-status');
    if (form && statusEl) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            statusEl.textContent = '';

            const data = {
                clinic: form.clinic.value.trim(),
                email: form.email.value.trim(),
                phone: form.phone.value.trim(),
                size: form.size.value,
                message: form.message.value.trim(),
            };

            // Validación simple
            if (!data.clinic || !data.email) {
                statusEl.textContent = 'Por favor, completa los campos requeridos.';
                statusEl.style.color = '#f97316'; // warning
                return;
            }

            // Simulación de envío (reemplazar por integración real)
            try {
                await new Promise(res => setTimeout(res, 600));
                statusEl.textContent = '¡Gracias! Nos pondremos en contacto para agendar tu demo.';
                statusEl.style.color = '#10b981';
                form.reset();
            } catch (err) {
                statusEl.textContent = 'Hubo un problema al enviar la solicitud. Intenta de nuevo.';
                statusEl.style.color = '#ef4444';
            }
        });
    }
});