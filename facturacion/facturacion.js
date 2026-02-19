/**
 * ===================================================
 * facturacion.js — Lógica de la página de Facturación
 * ===================================================
 * Incluye: auto-llenado desde venta seleccionada,
 * cálculo de impuestos, CRUD, búsqueda triple, detalle.
 */

// ==========================================
// CARGAR SELECT DE VENTAS
// ==========================================

function cargarSelectVentas() {
    const select = document.getElementById('inputVentaFactura');
    const ventas = obtenerVentas();
    select.innerHTML = '<option value="">— Seleccionar venta —</option>' +
        ventas.map(v => `<option value="${v.id}">${v.codigo} — ${nombreClientePorId(v.clienteId)} — ${formatoMoneda(v.total)}</option>`).join('');
}

// ==========================================
// AUTO-LLENAR DATOS DE LA VENTA
// ==========================================

/** Al seleccionar una venta, muestra preview con cliente, detalle, subtotal, impuestos, total */
function cargarDatosVenta() {
    const ventaId = document.getElementById('inputVentaFactura').value;
    const preview = document.getElementById('datosVentaPreview');
    if (!ventaId) { preview.classList.add('hidden'); return; }

    const venta = buscarVentaPorId(ventaId);
    if (!venta) { preview.classList.add('hidden'); return; }

    const subtotal = venta.total;
    const impuestos = +(subtotal * 0.18).toFixed(2);
    const total = +(subtotal + impuestos).toFixed(2);

    document.getElementById('prevCliente').textContent = nombreClientePorId(venta.clienteId);
    document.getElementById('prevSubtotal').textContent = formatoMoneda(subtotal);
    document.getElementById('prevImpuestos').textContent = formatoMoneda(impuestos);
    document.getElementById('prevTotal').textContent = formatoMoneda(total);

    // Tabla de detalle
    const tbody = document.getElementById('prevDetalleTabla');
    tbody.innerHTML = (venta.detalle || []).map(d => `<tr>
    <td class="py-1">${nombreProductoPorId(d.productoId)}</td>
    <td class="py-1">${d.cantidad}</td>
    <td class="py-1">${formatoMoneda(d.precioUnitario)}</td>
    <td class="py-1 font-medium">${formatoMoneda(d.subtotal)}</td>
  </tr>`).join('');

    preview.classList.remove('hidden');
}

// ==========================================
// RENDERIZADO DE TABLA
// ==========================================

function renderizarFacturas(lista) {
    const tbody = document.getElementById('tablaFacturas');
    if (!lista || lista.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" class="px-4 py-8 text-center text-gray-400">No se encontraron facturas</td></tr>';
        return;
    }
    const badgeMap = { pagada: 'badge-pagada', pendiente: 'badge-pendiente', cancelada: 'badge-cancelada' };
    const labelMap = { pagada: 'Pagada', pendiente: 'Pendiente', cancelada: 'Cancelada' };
    tbody.innerHTML = lista.map(f => `<tr>
    <td class="px-4 py-3 font-mono text-xs">${f.numeroFactura}</td>
    <td class="px-4 py-3">${f.fechaFactura}</td>
    <td class="px-4 py-3 font-medium">${nombreClientePorId(f.clienteId)}</td>
    <td class="px-4 py-3">${f.metodoPago}</td>
    <td class="px-4 py-3">${formatoMoneda(f.subtotal)}</td>
    <td class="px-4 py-3">${formatoMoneda(f.impuestos)}</td>
    <td class="px-4 py-3 font-bold">${formatoMoneda(f.total)}</td>
    <td class="px-4 py-3"><span class="badge ${f.activo ? 'badge-activo' : 'badge-inactivo'}">${f.activo ? 'Sí' : 'No'}</span></td>
    <td class="px-4 py-3"><span class="badge ${badgeMap[f.estado] || 'badge-pendiente'}">${labelMap[f.estado] || f.estado}</span></td>
    <td class="px-4 py-3">
      <div class="acciones-grupo">
        <button class="btn-detail" onclick="verDetalleFactura('${f.id}')">👁️ Detalle</button>
        <button class="btn-edit" onclick="editarFactura('${f.id}')">✏️ Editar</button>
        <button class="btn-danger" onclick="eliminarFacturaUI('${f.id}')">🗑️ Eliminar</button>
      </div>
    </td>
  </tr>`).join('');
}

// ==========================================
// BÚSQUEDA
// ==========================================

function filtrarFacturas() {
    const desde = document.getElementById('facFechaDesde').value;
    const hasta = document.getElementById('facFechaHasta').value;
    const numFac = document.getElementById('buscarNumFactura').value.toLowerCase().trim();
    const cliente = document.getElementById('buscarClienteFactura').value.toLowerCase().trim();

    let filtradas = [...obtenerFacturas()];
    if (desde) filtradas = filtradas.filter(f => f.fechaFactura >= desde);
    if (hasta) filtradas = filtradas.filter(f => f.fechaFactura <= hasta);
    if (numFac) filtradas = filtradas.filter(f => f.numeroFactura.toLowerCase().includes(numFac));
    if (cliente) filtradas = filtradas.filter(f => nombreClientePorId(f.clienteId).toLowerCase().includes(cliente));
    renderizarFacturas(filtradas);
}

function limpiarBusquedaFacturas() {
    document.getElementById('facFechaDesde').value = '';
    document.getElementById('facFechaHasta').value = '';
    document.getElementById('buscarNumFactura').value = '';
    document.getElementById('buscarClienteFactura').value = '';
    renderizarFacturas(obtenerFacturas());
}

// ==========================================
// VER DETALLE
// ==========================================

function verDetalleFactura(id) {
    window.location.href = 'detalle.html?id=' + id;
}

// ==========================================
// EDITAR (cambiar estado / método de pago)
// ==========================================

function editarFactura(id) {
    const f = buscarFacturaPorId(id);
    if (!f) return;
    const nuevoEstado = prompt('Cambiar estado de factura.\nOpciones: pendiente, pagada, cancelada\nEstado actual: ' + f.estado, f.estado);
    if (nuevoEstado && ['pendiente', 'pagada', 'cancelada'].includes(nuevoEstado.toLowerCase())) {
        actualizarFactura(id, { estado: nuevoEstado.toLowerCase() });
        renderizarFacturas(obtenerFacturas());
    }
}

// ==========================================
// ELIMINAR
// ==========================================

function eliminarFacturaUI(id) {
    const f = buscarFacturaPorId(id);
    if (!f) return;
    if (confirmarAccion(`¿Eliminar la factura "${f.numeroFactura}"?\nEsta acción no se puede deshacer.`)) {
        eliminarFactura(id);
        renderizarFacturas(obtenerFacturas());
    }
}

// ==========================================
// FORMULARIO — SUBMIT
// ==========================================

document.getElementById('formFactura').addEventListener('submit', function (e) {
    e.preventDefault();
    const ventaId = document.getElementById('inputVentaFactura').value;
    if (!ventaId) { alert('Debe seleccionar una venta'); return; }

    const venta = buscarVentaPorId(ventaId);
    if (!venta) { alert('Venta no encontrada'); return; }

    const subtotal = venta.total;
    const impuestos = +(subtotal * 0.18).toFixed(2);
    const total = +(subtotal + impuestos).toFixed(2);

    agregarFactura({
        ventaId: ventaId,
        clienteId: venta.clienteId,
        metodoPago: document.getElementById('inputMetodoPago').value,
        subtotal: subtotal,
        impuestos: impuestos,
        total: total
    });

    this.reset();
    document.getElementById('datosVentaPreview').classList.add('hidden');
    cargarSelectVentas();
    renderizarFacturas(obtenerFacturas());
});

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('sidebar').innerHTML = generarSidebar('../');
    marcarSeccionActiva('facturacion');
    cargarSelectVentas();
    renderizarFacturas(obtenerFacturas());
});
