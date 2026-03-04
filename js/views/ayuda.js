export function renderAyuda(root) {
    root.innerHTML = `
        <div class="fade-in">
            <h1 class="mb-md">Ayuda y Soporte</h1>
            
            <div class="card">
                <h2 class="mb-sm">Manual de Usuario</h2>
                <p class="mb-sm">Consulta la documentación operativa de cada módulo del sistema.</p>
                <ul style="list-style-position: inside; margin-bottom: 1.5rem; color:var(--color-text-muted);">
                    <li><a href="#" style="color:var(--color-accent); font-weight:500; text-decoration:none;">Gestión de Fincas y Lotes</a></li>
                    <li><a href="#" style="color:var(--color-accent); font-weight:500; text-decoration:none;">Registro de Producción Histórica</a></li>
                    <li><a href="#" style="color:var(--color-accent); font-weight:500; text-decoration:none;">Interpretación de Alertas Fitosanitarias</a></li>
                    <li><a href="#" style="color:var(--color-accent); font-weight:500; text-decoration:none;">Roles y Privilegios en Usuarios</a></li>
                </ul>
                <button class="btn btn--primary" onclick="alert('Descargando PDF del Manual de Usuario...')">Descargar Guía Completa PDF</button>
            </div>

            <div class="card">
                <h2 class="mb-sm">Contacto con Soporte Técnico</h2>
                <p style="color:var(--color-text-muted);">En caso de requerir asistencia técnica experta o reportar un error crítico:</p>
                <div style="margin-top: 1rem; line-height: 2;">
                    <p>📧 <strong>Email:</strong> soporte@gestioncafetera.com</p>
                    <p>📞 <strong>Teléfono:</strong> +57 01 8000 123456</p>
                    <p>🕒 <strong>Horario:</strong> Lunes a Viernes (8:00 AM - 6:00 PM)</p>
                </div>
            </div>
        </div>
    `;
}
