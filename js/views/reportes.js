import { store } from '../store.js';

export function renderReportes(root) {
    const data = store.getData();

    root.innerHTML = `
        <div class="fade-in">
            <h1 class="mb-md">Reportes Avanzados</h1>
            
            <div class="kpi-grid">
                <div class="card kpi-card" style="cursor: pointer;" onclick="alert('Generando PDF Producción por Finca...')">
                    <h3>Producción por Finca</h3>
                    <p style="font-size: 2rem; margin: var(--spacing-sm) 0;">📊</p>
                    <button class="btn btn--primary" style="width:100%">Generar</button>
                </div>
                <div class="card kpi-card" style="cursor: pointer;" onclick="alert('Generando Excel Producción por Lote...')">
                    <h3>Producción por Lote</h3>
                    <p style="font-size: 2rem; margin: var(--spacing-sm) 0;">📈</p>
                    <button class="btn btn--primary" style="width:100%">Generar</button>
                </div>
                <div class="card kpi-card" style="cursor: pointer;" onclick="alert('Generando Reporte Fitosanitario...')">
                    <h3>Estado Fitosanitario General</h3>
                    <p style="font-size: 2rem; margin: var(--spacing-sm) 0;">🦠</p>
                    <button class="btn btn--primary" style="width:100%">Generar</button>
                </div>
                <div class="card kpi-card" style="cursor: pointer;" onclick="alert('Generando Seguimiento de Alertas...')">
                    <h3>Alertas y Seguimiento</h3>
                    <p style="font-size: 2rem; margin: var(--spacing-sm) 0;">⚠️</p>
                    <button class="btn btn--primary" style="width:100%">Generar</button>
                </div>
            </div>
            
            <div class="card">
                <h2 class="mb-sm">Visualización Gráfica (Producción Consolidada)</h2>
                <div style="height: 300px; width: 100%;">
                    <!-- Canvas para Chart.js -->
                    <canvas id="reportChart"></canvas>
                </div>
            </div>
        </div>
    `;

    // Renderizar gráfico después de montar
    setTimeout(() => {
        const ctx = document.getElementById('reportChart');
        if (ctx && window.Chart) {
            const labels = data.produccion.map(p => `Lote ${p.loteId} (${p.date})`);
            const dataValues = data.produccion.map(p => p.amountKgs);
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Tendencia Producción (Kgs)',
                        data: dataValues,
                        borderColor: '#D2691E',
                        backgroundColor: 'rgba(210, 105, 30, 0.2)',
                        fill: true,
                        tension: 0.4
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
