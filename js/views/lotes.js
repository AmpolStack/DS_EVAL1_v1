import { store } from '../store.js';

export function renderLotes(root) {
    const lotes = store.getLotes();

    root.innerHTML = `
        <div class="fade-in">
            <div class="flex-between mb-md">
                <h1>Lotes</h1>
                <button class="btn btn--primary" onclick="alert('Registro de Lote en desarrollo')">Registrar Lote</button>
            </div>
            
            <div class="card">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Variedad</th>
                                <th>Finca ID</th>
                                <th>Área (Ha)</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${lotes.length > 0 ? lotes.map(l => `
                                <tr>
                                    <td>${l.id}</td>
                                    <td><strong>${l.name}</strong></td>
                                    <td>${l.variety}</td>
                                    <td>${l.fincaId}</td>
                                    <td>${l.area}</td>
                                    <td><span class="badge" style="color: ${l.status.includes('Alerta') ? 'var(--color-warning)' : 'var(--color-success)'}; font-weight: bold;">${l.status}</span></td>
                                    <td>
                                        <button class="btn btn--primary" onclick="alert('Funcionalidad Detalle de Lote ID ${l.id}')">Ver Lote</button>
                                    </td>
                                </tr>
                            `).join('') : '<tr><td colspan="7" style="text-align:center;">No hay lotes</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div class="card">
                <h3>Detalle de Lote (Modelo)</h3>
                <p style="margin-top:var(--spacing-sm); color:var(--color-text-muted);">Al acceder al detalle de cada lote podrás visualizar las variedades cultivadas, su histórico de producción individual, estado fitosanitario actual y el respectivo registro de incidencias/tratamientos.</p>
            </div>
        </div>
    `;
}
