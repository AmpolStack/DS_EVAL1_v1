import { Router } from './router.js';
import { renderDashboard } from './views/dashboard.js';
import { renderFincas } from './views/fincas.js';
import { renderLotes } from './views/lotes.js';
import { renderVariedades } from './views/variedades.js';
import { renderProduccion } from './views/produccion.js';
import { renderFitosanitario } from './views/fitosanitario.js';
import { renderUsuarios } from './views/usuarios.js';
import { renderReportes } from './views/reportes.js';
import { renderAyuda } from './views/ayuda.js';

// Rutas de la SPA
const routes = {
    '/': renderDashboard,
    '/fincas': renderFincas,
    '/lotes': renderLotes,
    '/variedades': renderVariedades,
    '/produccion': renderProduccion,
    '/fitosanitario': renderFitosanitario,
    '/usuarios': renderUsuarios,
    '/reportes': renderReportes,
    '/ayuda': renderAyuda
};

// Inicializador
document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Configuration
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlObj = document.documentElement;

    // Check user preference in localStorage
    const savedTheme = localStorage.getItem('appTheme') || 'light';
    htmlObj.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlObj.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlObj.setAttribute('data-theme', newTheme);
        localStorage.setItem('appTheme', newTheme);

        // Disparador manual para refrescar estilos que dependen de JS (e.g., Chart.js)
        // Por MVP, recargamos el route actual
        window.dispatchEvent(new Event('hashchange'));
    });

    // 2. Init Router
    const rootElement = document.getElementById('app-root');
    new Router(routes, rootElement);
});
