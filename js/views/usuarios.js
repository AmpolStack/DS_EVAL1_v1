import { store } from '../store.js';
import { showAlert } from '../components/alerts.js';

export function renderUsuarios(root) {
    let usuarios = store.getUsuarios();

    const render = () => {
        // Agrupación por roles para los KPI
        const tecnicos = usuarios.filter(u => u.role === 'Técnico de Campo');
        const admins = usuarios.filter(u => u.role === 'Administrador de Finca');
        const otros = usuarios.filter(u => u.role !== 'Técnico de Campo' && u.role !== 'Administrador de Finca');

        root.innerHTML = `
            <div class="fade-in">
                <div class="flex-between mb-md">
                    <h1>Gestión de Usuarios</h1>
                    <button id="btn-add-user" class="btn btn--primary">Nuevo Usuario</button>
                </div>
                
                <div class="kpi-grid mb-md">
                    <div class="card kpi-card">
                        <h3>Administradores</h3>
                        <div class="value">${admins.length}</div>
                    </div>
                    <div class="card kpi-card">
                        <h3>Técnicos de Campo</h3>
                        <div class="value">${tecnicos.length}</div>
                    </div>
                    <div class="card kpi-card">
                        <h3>Otros Roles</h3>
                        <div class="value">${otros.length}</div>
                    </div>
                </div>

                <div class="card">
                    <h2 class="mb-sm">Directorio de Cuentas y Permisos</h2>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre Completo</th>
                                    <th>RolAsignado (Permisos)</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${usuarios.length > 0 ? usuarios.map(u => `
                                    <tr>
                                        <td>${u.id}</td>
                                        <td><strong>${u.name}</strong></td>
                                        <td>
                                            <span style="background: var(--color-background); padding: 4px 8px; border-radius: 4px; border: 1px solid var(--color-border); color:var(--color-primary); font-weight:bold; font-size: 0.85em;">
                                                ${u.role}
                                            </span>
                                        </td>
                                        <td>
                                            <button class="btn btn--icon" aria-label="Editar Permisos" onclick="alert('Edición de permisos para ${u.name} (Próximamente)')">✏️</button>
                                            <button class="btn btn--icon btn-delete" data-id="${u.id}" aria-label="Eliminar Usuario" style="color: var(--color-danger)" title="Eliminar">🗑️</button>
                                        </td>
                                    </tr>
                                `).join('') : '<tr><td colspan="4" style="text-align:center;">No hay usuarios registrados</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Modal Formulario de Registro de Usuario -->
                <div id="modal-usuario" class="card" style="display: none;">
                    <h2 class="mb-sm">Registrar Nuevo Usuario / Asignar Nivel de Acceso</h2>
                    <form id="form-usuario">
                        <div class="form-group">
                            <label for="user-name">Nombre Completo *</label>
                            <input type="text" id="user-name" required placeholder="Ej: Juan Pérez">
                        </div>
                        <div class="form-group">
                            <label for="user-role">Rol / Gestión de Permisos *</label>
                            <select id="user-role" required>
                                <option value="" disabled selected>Seleccione un rol...</option>
                                <option value="Administrador de Finca">Administrador de Finca (Acceso Total + Reportes)</option>
                                <option value="Técnico de Campo">Técnico de Campo (Gestión de Lotes, Fitosanitario, Producción)</option>
                                <option value="Visualizador">Visualizador (Solo Lectura - Reportes)</option>
                            </select>
                        </div>
                        <div style="margin-top: var(--spacing-md)">
                            <button type="submit" class="btn btn--primary">Guardar Usuario</button>
                            <button type="button" class="btn" id="btn-cancel-user">Cancelar</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        // Event Listeners (Formularios y Modales)
        const btnAdd = document.getElementById('btn-add-user');
        const modalUsuario = document.getElementById('modal-usuario');
        const formUsuario = document.getElementById('form-usuario');
        const btnCancel = document.getElementById('btn-cancel-user');

        if (btnAdd && modalUsuario) {
            btnAdd.addEventListener('click', () => {
                modalUsuario.style.display = 'block';
                modalUsuario.scrollIntoView({ behavior: 'smooth' });
            });
        }

        if (btnCancel && modalUsuario) {
            btnCancel.addEventListener('click', () => {
                modalUsuario.style.display = 'none';
                formUsuario.reset();
            });
        }

        if (formUsuario) {
            formUsuario.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('user-name').value.trim();
                const roleValue = document.getElementById('user-role').value;

                // Extraer solo la parte del rol sin la descripción en paréntesis
                const role = roleValue.split('(')[0].trim();

                if (!name || !role) {
                    showAlert('Por favor llena todos los campos', 'danger');
                    return;
                }

                // Generar ID único incremental
                const newId = usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;

                usuarios.push({ id: newId, name, role });

                // Guardar en mock DB (localStorage)
                const data = store.getData();
                data.usuarios = usuarios;
                store.saveData(data);

                showAlert(`Usuario "${name}" registrado con el rol de ${role}`, 'success');
                render();
            });
        }

        // Listener para eliminar (Delegación de eventos sobre los botones .btn-delete)
        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Confirmación visual nativa
                if (confirm('¿Estás seguro de que deseas eliminar este usuario? Esto revocará todos sus accesos.')) {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    usuarios = usuarios.filter(u => u.id !== id);

                    // Sincronizar con LocalStorage
                    const data = store.getData();
                    data.usuarios = usuarios;
                    store.saveData(data);

                    showAlert('Usuario eliminado correctamente', 'success');
                    // Re-render
                    render();
                }
            });
        });
    };

    // Render original
    render();
}
