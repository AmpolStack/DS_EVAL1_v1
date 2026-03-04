import { store } from '../store.js';

export function renderProduccion(root) {
    const produccion = store.getProduccion();

    root.innerHTML = `
        <div class="fade-in">
            <div class="flex-between mb-md">
                <h1>Producción</h1>
                <button class="btn btn--primary" onclick="alert('Apertura de formulario registro de producción')">Registrar Producción</button>
            </div>
            
            <div class="card">
                <h2 class="mb-sm">Consulta Histórica de Producción</h2>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Fecha Cosecha</th>
                                <th>Lote ID</th>
                                <th>Cantidad (Kgs)</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${produccion.length > 0 ? produccion.map(p => `
                                <tr>
                                    <td>${p.date}</td>
                                    <td>${p.loteId}</td>
                                    <td><strong>${p.amountKgs}</strong></td>
                                </tr>
                            `).join('') : '<tr><td colspan="3" style="text-align:center;">No hay registros</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="card">
                <h3>Reportes de Rendimiento</h3>
                <p style="margin-top:var(--spacing-sm); color:var(--color-text-muted);">Módulo de agrupación y promedios de cosecha por variedad, lote y fecha.</p>
            </div>
        </div>
    `;
}
