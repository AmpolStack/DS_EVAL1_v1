import { store } from '../store.js';

export function renderDashboard(root) {
    const data = store.getData();

    // Cálculos de resumen
    const totalArea = data.fincas.reduce((acc, f) => acc + f.area, 0);
    const totalProd = data.produccion.reduce((acc, p) => acc + p.amountKgs, 0);
    const activeAlerts = data.alertas.length;

    root.innerHTML = `
        <div class="dashboard fade-in">
            <h1 class="mb-md">Resumen General</h1>
            
            <div class="kpi-grid">
                <div class="kpi-card card">
                    <h3>Fincas Registradas</h3>
                    <div class="value">${data.fincas.length}</div>
                </div>
                <div class="kpi-card card">
                    <h3>Área Total (Ha)</h3>
                    <div class="value">${totalArea}</div>
                </div>
                <div class="kpi-card card">
                    <h3>Producción (Kgs)</h3>
                    <div class="value">${totalProd}</div>
                </div>
                <div class="kpi-card card">
                    <h3>Alertas Activas</h3>
                    <div class="value" style="color: var(--color-danger);">${activeAlerts}</div>
                </div>
            </div>

            <div class="card">
                <h2 class="mb-sm">Producción Histórica</h2>
                <div style="height: 300px; width: 100%;">
                    <!-- Canvas para Chart.js -->
                    <canvas id="prodChart"></canvas>
                </div>
            </div>
            
            <div class="card">
                <h2 class="mb-sm">Alertas Fitosanitarias Recientes</h2>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Lote ID</th>
                                <th>Tipo</th>
                                <th>Severidad</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${data.alertas.length > 0 ? data.alertas.map(a => `
                                <tr>
                                    <td>${a.date}</td>
                                    <td>${a.loteId}</td>
                                    <td>${a.type}</td>
                                    <td><span style="font-weight: bold; color: ${a.severity === 'Alta' ? 'var(--color-danger)' : 'var(--color-warning)'}">${a.severity}</span></td>
                                </tr>
                            `).join('') : '<tr><td colspan="4" style="text-align:center;">No hay alertas activas</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    // Renderizar gráfico después de montar en DOM (timeout mínimo)
    setTimeout(() => {
        const ctx = document.getElementById('prodChart');
        if (ctx && window.Chart) {

            // Agrupar produccion por fecha para la métrica
            const prodData = data.produccion;
            const labels = prodData.map(p => p.date);
            const dataValues = prodData.map(p => p.amountKgs);

            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Kgs Producidos',
                        data: dataValues,
                        backgroundColor: '#8B5A2B',
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { labels: { color: isDark ? '#fff' : '#000' } }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { color: isDark ? '#fff' : '#000' }
                        },
                        x: {
                            ticks: { color: isDark ? '#fff' : '#000' }
                        }
                    }
                }
            });
        }
    }, 50);
}
