import { store } from '../store.js';
import { showAlert } from '../components/alerts.js';

export function renderFincas(root) {
    const fincas = store.getFincas();

    root.innerHTML = `
        <div class="fincas-view fade-in">
            <div class="flex-between mb-md">
                <h1>Fincas</h1>
                <button id="btn-add-finca" class="btn btn--primary">Registrar Finca</button>
            </div>
            
            <div class="card">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Ubicación</th>
                                <th>Área (Ha)</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${fincas.length > 0 ? fincas.map(f => `
                                <tr>
                                    <td>${f.id}</td>
                                    <td><strong>${f.name}</strong></td>
                                    <td>${f.location}</td>
                                    <td>${f.area}</td>
                                    <td>
                                        <button class="btn btn--primary" aria-label="Ver detalles finca ${f.id}" onclick="alert('Funcionalidad Ver Detalles para ID ${f.id}')">Ver Detalle</button>
                                    </td>
                                </tr>
                            `).join('') : '<tr><td colspan="5" style="text-align:center;">No hay fincas registradas</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <!-- Modal / Form Inline -->
            <div id="modal-finca" class="card" style="display: none;">
                <h2 class="mb-sm">Registrar Nueva Finca</h2>
                <form id="form-finca">
                    <div class="form-group">
                        <label for="finca-name">Nombre de la finca *</label>
                        <input type="text" id="finca-name" required placeholder="Ej: La Esperanza">
                    </div>
                    <div class="form-group">
                        <label for="finca-location">Ubicación *</label>
                        <input type="text" id="finca-location" required placeholder="Municipio, Departamento">
                    </div>
                    <div class="form-group">
                        <label for="finca-area">Área (Hectáreas) *</label>
                        <input type="number" id="finca-area" min="0.1" step="0.1" required>
                    </div>
                    <div style="margin-top: var(--spacing-md)">
                        <button type="submit" class="btn btn--primary">Guardar Finca</button>
                        <button type="button" class="btn" id="btn-cancel-finca">Cancelar</button>
                    </div>
                </form>
            </div>
        </div>
    `;

    // Eventos
    const btnAdd = document.getElementById('btn-add-finca');
    const modalFinca = document.getElementById('modal-finca');
    const formFinca = document.getElementById('form-finca');
    const btnCancel = document.getElementById('btn-cancel-finca');

    if (btnAdd && modalFinca) {
        btnAdd.addEventListener('click', () => {
            modalFinca.style.display = 'block';
            modalFinca.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (btnCancel && modalFinca) {
        btnCancel.addEventListener('click', () => {
            modalFinca.style.display = 'none';
            formFinca.reset();
        });
    }

    if (formFinca) {
        formFinca.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('finca-name').value;
            const location = document.getElementById('finca-location').value;
            const area = parseFloat(document.getElementById('finca-area').value);

            if (!name || !location || !area) {
                showAlert('Por favor llena todos los campos', 'danger');
                return;
            }

            const newFinca = {
                id: Date.now(), // Simular Unique ID
                name,
                location,
                area
            };

            store.addFinca(newFinca);
            showAlert(`Finca "${name}" registrada correctamente!`, 'success');

            // Re-render
            renderFincas(root);
        });
    }
}
