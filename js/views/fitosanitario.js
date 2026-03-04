import { store } from '../store.js';

export function renderFitosanitario(root) {
    const alertas = store.getAlertas();

    root.innerHTML = `
        <div class="fade-in">
            <div class="flex-between mb-md">
                <h1>Control Fitosanitario</h1>
                <button class="btn btn--primary" onclick="alert('Nuevo registro y evaluación fitosanitaria')">Reportar Estado</button>
            </div>
            
            <div class="card">
                <h2 class="mb-sm">Alertas de Plagas y Enfermedades</h2>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Fecha Reporte</th>
                                <th>Lote Afectado</th>
                                <th>Enfermedad/Plaga</th>
                                <th>Severidad</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${alertas.length > 0 ? alertas.map(a => `
                                <tr style="background-color: ${a.severity === 'Alta' ? 'rgba(178, 34, 34, 0.05)' : 'transparent'}">
                                    <td>${a.date}</td>
                                    <td>Lote #${a.loteId}</td>
                                    <td>${a.type}</td>
                                    <td style="font-weight: bold; color: ${a.severity === 'Alta' ? 'var(--color-danger)' : 'var(--color-warning)'}">${a.severity}</td>
                                    <td><button class="btn btn--primary" onclick="alert('Crear plan de tratamiento para Lote ${a.loteId}')">Tratar</button></td>
                                </tr>
                            `).join('') : '<tr><td colspan="5" style="text-align:center;">No hay alertas</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="card">
                <h3>Historial de Tratamientos</h3>
                <p style="margin-top:var(--spacing-sm); color:var(--color-text-muted);">Histórico de las aplicaciones fitosanitarias, agroquímicos usados y avance de su efectividad.</p>
            </div>
        </div>
    `;
}
