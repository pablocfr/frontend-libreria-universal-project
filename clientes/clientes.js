/**
 * =============================================
 * clientes.js — Lógica de la página de Clientes
 * =============================================
 * CRUD completo con localStorage vía data.js
 * Incluye: renderizado, búsqueda, edición inline, eliminación con confirmación.
 */

// ==========================================
// RENDERIZADO DE TABLA
// ==========================================

/** Renderiza la tabla de clientes */
function renderizarClientes(lista) {
    const tbody = document.getElementById('tablaClientes');
    if (!lista || lista.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="px-4 py-8 text-center text-gray-400">No se encontraron clientes</td></tr>';
        return;
    }
    tbody.innerHTML = lista.map(c => `<tr>
    <td class="px-4 py-3 font-mono text-xs text-gray-400">${truncar(c.id, 12)}</td>
    <td class="px-4 py-3 font-medium">${c.nombre}</td>
    <td class="px-4 py-3">${c.apellidos}</td>
    <td class="px-4 py-3 text-gray-500 dark:text-gray-400">${c.email}</td>
    <td class="px-4 py-3"><span class="badge ${c.tipoPersona === 'Natural' ? 'badge-activo' : 'badge-pendiente'}">${c.tipoPersona}</span></td>
    <td class="px-4 py-3 font-mono text-xs">${c.tipoDocumento}</td>
    <td class="px-4 py-3">
      <div class="acciones-grupo">
        <button class="btn-edit" onclick="editarCliente('${c.id}')">✏️ Editar</button>
        <button class="btn-danger" onclick="eliminarClienteUI('${c.id}')">🗑️ Eliminar</button>
      </div>
    </td>
  </tr>`).join('');
}

// ==========================================
// BÚSQUEDA
// ==========================================

/** Filtra clientes por nombre o apellido */
function filtrarClientes() {
    const texto = document.getElementById('buscarNombre').value.toLowerCase().trim();
    const todos = obtenerClientes();
    if (!texto) { renderizarClientes(todos); return; }
    const filtrados = todos.filter(c =>
        c.nombre.toLowerCase().includes(texto) ||
        c.apellidos.toLowerCase().includes(texto)
    );
    renderizarClientes(filtrados);
}

/** Limpia el buscador */
function limpiarBusqueda() {
    document.getElementById('buscarNombre').value = '';
    renderizarClientes(obtenerClientes());
}

// ==========================================
// CREAR / EDITAR
// ==========================================

/** Carga los datos de un cliente en el formulario para edición */
function editarCliente(id) {
    const c = buscarClientePorId(id);
    if (!c) return;
    document.getElementById('editClienteId').value = id;
    document.getElementById('inputNombre').value = c.nombre;
    document.getElementById('inputApellidos').value = c.apellidos;
    document.getElementById('inputEmail').value = c.email;
    document.getElementById('inputTipoPersona').value = c.tipoPersona;
    document.getElementById('inputTipoDocumento').value = c.tipoDocumento;
    document.getElementById('tituloFormCliente').textContent = '✏️ Editar Cliente';
    document.getElementById('btnSubmitCliente').textContent = 'Guardar';
    document.getElementById('btnCancelarEdicion').classList.remove('hidden');
    // Scroll al formulario
    document.getElementById('formCliente').scrollIntoView({ behavior: 'smooth' });
}

/** Cancela la edición y limpia el formulario */
function cancelarEdicionCliente() {
    document.getElementById('formCliente').reset();
    document.getElementById('editClienteId').value = '';
    document.getElementById('tituloFormCliente').textContent = '➕ Crear Nuevo Cliente';
    document.getElementById('btnSubmitCliente').textContent = 'Crear';
    document.getElementById('btnCancelarEdicion').classList.add('hidden');
}

// ==========================================
// ELIMINAR
// ==========================================

/** Elimina un cliente previa confirmación */
function eliminarClienteUI(id) {
    const c = buscarClientePorId(id);
    if (!c) return;
    if (confirmarAccion(`¿Eliminar al cliente "${c.nombre} ${c.apellidos}"?\nEsta acción no se puede deshacer.`)) {
        eliminarCliente(id);
        renderizarClientes(obtenerClientes());
    }
}

// ==========================================
// FORMULARIO — SUBMIT
// ==========================================

document.getElementById('formCliente').addEventListener('submit', function (e) {
    e.preventDefault();
    const editId = document.getElementById('editClienteId').value;
    const datos = {
        nombre: document.getElementById('inputNombre').value.trim(),
        apellidos: document.getElementById('inputApellidos').value.trim(),
        email: document.getElementById('inputEmail').value.trim(),
        tipoPersona: document.getElementById('inputTipoPersona').value,
        tipoDocumento: document.getElementById('inputTipoDocumento').value,
    };
    if (editId) {
        // Modo edición
        actualizarCliente(editId, datos);
        cancelarEdicionCliente();
    } else {
        // Modo creación
        agregarCliente(datos);
        this.reset();
    }
    renderizarClientes(obtenerClientes());
});

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('sidebar').innerHTML = generarSidebar('../');
    marcarSeccionActiva('clientes');
    renderizarClientes(obtenerClientes());
});
