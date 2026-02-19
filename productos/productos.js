/**
 * ===================================================
 * productos.js — Lógica de la página de Productos
 * ===================================================
 * CRUD completo con localStorage vía data.js.
 * Incluye: renderizado, búsqueda, edición, eliminación.
 */

// ==========================================
// RENDERIZADO DE TABLA
// ==========================================

function renderizarProductos(lista) {
    const tbody = document.getElementById('tablaProductos');
    if (!lista || lista.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="px-4 py-8 text-center text-gray-400">No se encontraron productos</td></tr>';
        return;
    }
    tbody.innerHTML = lista.map(p => `<tr>
    <td class="px-4 py-3 font-mono text-xs text-gray-400">${truncar(p.id, 12)}</td>
    <td class="px-4 py-3 font-mono text-xs">${p.codigo}</td>
    <td class="px-4 py-3 font-medium">${p.nombre}</td>
    <td class="px-4 py-3 text-gray-500 dark:text-gray-400 max-w-[200px] truncate">${p.descripcion}</td>
    <td class="px-4 py-3 font-bold">${formatoMoneda(p.precioActual)}</td>
    <td class="px-4 py-3 font-mono text-xs text-gray-400">${truncar(p.categoria || '—', 12)}</td>
    <td class="px-4 py-3"><span class="badge ${p.estado === 'activo' ? 'badge-activo' : 'badge-inactivo'}">${p.estado === 'activo' ? 'Activo' : 'Inactivo'}</span></td>
    <td class="px-4 py-3">${p.urlImagen ? '<a href="' + p.urlImagen + '" target="_blank" class="text-primary-500 underline text-xs">Ver</a>' : '<span class="text-gray-400 text-xs">—</span>'}</td>
    <td class="px-4 py-3">
      <div class="acciones-grupo">
        <button class="btn-edit" onclick="editarProducto('${p.id}')">✏️ Editar</button>
        <button class="btn-danger" onclick="eliminarProductoUI('${p.id}')">🗑️ Eliminar</button>
      </div>
    </td>
  </tr>`).join('');
}

// ==========================================
// BÚSQUEDA
// ==========================================

function filtrarProductos() {
    const texto = document.getElementById('buscarProducto').value.toLowerCase().trim();
    const todos = obtenerProductos();
    if (!texto) { renderizarProductos(todos); return; }
    const filtrados = todos.filter(p =>
        p.nombre.toLowerCase().includes(texto) ||
        p.codigo.toLowerCase().includes(texto)
    );
    renderizarProductos(filtrados);
}

function limpiarBusquedaProd() {
    document.getElementById('buscarProducto').value = '';
    renderizarProductos(obtenerProductos());
}

// ==========================================
// CREAR / EDITAR
// ==========================================

function editarProducto(id) {
    const p = buscarProductoPorId(id);
    if (!p) return;
    document.getElementById('editProductoId').value = id;
    document.getElementById('inputCodigo').value = p.codigo;
    document.getElementById('inputNombreProd').value = p.nombre;
    document.getElementById('inputDescripcion').value = p.descripcion;
    document.getElementById('inputPrecio').value = p.precioActual;
    document.getElementById('inputCategoria').value = p.categoria || '';
    document.getElementById('inputUrlImagen').value = p.urlImagen || '';
    document.getElementById('tituloFormProducto').textContent = '✏️ Editar Producto';
    document.getElementById('btnSubmitProducto').textContent = 'Guardar';
    document.getElementById('btnCancelarEdicionProd').classList.remove('hidden');
    document.getElementById('formProducto').scrollIntoView({ behavior: 'smooth' });
}

function cancelarEdicionProducto() {
    document.getElementById('formProducto').reset();
    document.getElementById('editProductoId').value = '';
    document.getElementById('tituloFormProducto').textContent = '➕ Crear Nuevo Producto';
    document.getElementById('btnSubmitProducto').textContent = 'Crear';
    document.getElementById('btnCancelarEdicionProd').classList.add('hidden');
}

// ==========================================
// ELIMINAR
// ==========================================

function eliminarProductoUI(id) {
    const p = buscarProductoPorId(id);
    if (!p) return;
    if (confirmarAccion(`¿Eliminar el producto "${p.nombre}"?\nEsta acción no se puede deshacer.`)) {
        eliminarProducto(id);
        renderizarProductos(obtenerProductos());
    }
}

// ==========================================
// FORMULARIO — SUBMIT
// ==========================================

document.getElementById('formProducto').addEventListener('submit', function (e) {
    e.preventDefault();
    const editId = document.getElementById('editProductoId').value;
    const precio = parseFloat(document.getElementById('inputPrecio').value);
    // Validación: precio mayor a 0
    if (precio <= 0) { alert('El precio debe ser mayor a 0'); return; }
    const datos = {
        codigo: document.getElementById('inputCodigo').value.trim(),
        nombre: document.getElementById('inputNombreProd').value.trim(),
        descripcion: document.getElementById('inputDescripcion').value.trim(),
        precioActual: precio,
        categoria: document.getElementById('inputCategoria').value.trim(),
        urlImagen: document.getElementById('inputUrlImagen').value.trim(),
    };
    if (editId) {
        actualizarProducto(editId, datos);
        cancelarEdicionProducto();
    } else {
        agregarProducto(datos);
        this.reset();
    }
    renderizarProductos(obtenerProductos());
});

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('sidebar').innerHTML = generarSidebar('../');
    marcarSeccionActiva('productos');
    renderizarProductos(obtenerProductos());
});
