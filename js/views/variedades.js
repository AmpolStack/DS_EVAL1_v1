import { store } from '../store.js';

export function renderVariedades(root) {
    const variedades = store.getVariedades();

    root.innerHTML = `
        <div class="fade-in">
            <div class="flex-between mb-md">
                <h1>Variedades de Café</h1>
            </div>
            
            <div class="kpi-grid">
                ${variedades.map(v => `
                    <div class="card kpi-card">
                        <h3 style="color:var(--color-primary); font-size:1.2rem; font-weight:bold; margin-bottom:var(--spacing-xs)">${v.name}</h3>
                        <p style="color: var(--color-text-muted); min-height: 48px;">${v.description}</p>
                        <button class="btn btn--primary" style="margin-top: 1rem;" onclick="alert('Mostrando lotes con variedad ${v.name} y producción acumulada')">Ver Desempeño</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}
