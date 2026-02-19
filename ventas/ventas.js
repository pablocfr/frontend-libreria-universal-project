const API_URL = 'http://localhost:8087/api/ventas';

// ==========================================
// API
// ==========================================

async function obtenerVentas() {
  const response = await fetch(`${API_URL}/v1/listar`);
  if (!response.ok) throw new Error("Error al obtener ventas");

  const json = await response.json();
  console.log("🔹 JSON recibido del backend:", json);

  // Retornamos el array real de ventas
  return json.data || [];
}

async function agregarVenta(venta) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(venta)
  });

  if (!response.ok) throw new Error("Error al registrar venta");

  return await response.json();
}

async function actualizarVenta(id, data) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  if (!response.ok) throw new Error("Error al actualizar venta");

  return await response.json();
}

async function eliminarVenta(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) throw new Error("Error al eliminar venta");
}

// ==========================================
// TABLA
// ==========================================

async function cargarVentas() {
  const ventas = await obtenerVentas();
  console.log("Ventas recibidas: ", ventas);
  renderizarVentas(ventas);
}

function renderizarVentas(lista) {
  const tbody = document.getElementById('tablaVentas');

  if (!lista || lista.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="text-center py-6 text-gray-400">No hay ventas</td></tr>';
    return;
  }

  tbody.innerHTML = lista.map(v => `
    <tr>
      <td class="px-4 py-3">${v.id}</td>
      <td class="px-4 py-3">${v.codigo}</td>
      <td class="px-4 py-3">${v.clienteId}</td>
      <td class="px-4 py-3 font-bold">${formatoMoneda(v.total)}</td>
      <td class="px-4 py-3">${v.fecha}</td>
      <td class="px-4 py-3">${v.activo ? 'Sí' : 'No'}</td>
      <td class="px-4 py-3">${v.estado}</td>
      <td class="px-4 py-3">
        <button onclick="editarVenta('${v.id}')">✏️</button>
        <button onclick="eliminarVentaUI('${v.id}')">🗑️</button>
      </td>
    </tr>
  `).join('');
}

// ==========================================
// EDITAR
// ==========================================

async function editarVenta(id) {
  const nuevoEstado = prompt("Nuevo estado:");
  if (!nuevoEstado) return;

  await actualizarVenta(id, { estado: nuevoEstado });
  await cargarVentas();
}

// ==========================================
// ELIMINAR
// ==========================================

async function eliminarVentaUI(id) {
  if (!confirm("¿Eliminar venta?")) return;

  await eliminarVenta(id);
  await cargarVentas();
}

// ==========================================
// FORMULARIO
// ==========================================

document.getElementById('formVenta').addEventListener('submit', async function (e) {
  e.preventDefault();

  const clienteId = document.getElementById('inputClienteVenta').value;
  if (!clienteId) {
    alert('Debe seleccionar un cliente');
    return;
  }

  const filasDetalle = document.querySelectorAll('#lineasDetalle > div');
  if (filasDetalle.length === 0) {
    alert('Debe agregar al menos una línea');
    return;
  }

  const detalleVenta = [];
  let valido = true;

  filasDetalle.forEach(fila => {
    const productoId = fila.querySelector('.linea-producto').value;
    const cantidad = parseInt(fila.querySelector('.linea-cantidad').value) || 0;
    const precioUnitario = parseFloat(fila.querySelector('.linea-precio').value) || 0;

    if (!productoId || cantidad <= 0 || precioUnitario <= 0) {
      valido = false;
      return;
    }

    detalleVenta.push({
      productoId,
      cantidad,
      precioUnitario
    });
  });

  if (!valido) {
    alert("Complete todos los campos");
    return;
  }

  const venta = {
    clienteId,
    detalleVenta
  };

  await agregarVenta(venta);

  alert("Venta registrada correctamente");

  document.getElementById('lineasDetalle').innerHTML = '';
  document.getElementById('inputClienteVenta').value = '';
  document.getElementById('totalVenta').value = 'S/ 0.00';

  await cargarVentas();
});

// ==========================================
// INICIO
// ==========================================

document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('sidebar').innerHTML = generarSidebar('../');
  marcarSeccionActiva('ventas');
  cargarSelectClientes();

  try {
    await cargarVentas(); // ahora sí esperamos los datos
  } catch (error) {
    console.error("Error cargando ventas:", error);
  }

  agregarLineaDetalle();
});


// ==========================================
// LÍNEAS DINÁMICAS DE DETALLE
// ==========================================

let contadorLineas = 0;

/** Agrega una nueva línea de detalle al formulario */
function agregarLineaDetalle() {
  contadorLineas++;
  const id = 'linea-' + contadorLineas;
  const div = document.createElement('div');
  div.id = id;
  div.className = 'grid grid-cols-1 md:grid-cols-5 gap-2 items-end';
  div.innerHTML = `
    <div>
      <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">Producto *</label>
      <select class="form-select linea-producto" onchange="actualizarPrecioLinea('${id}')" required>
        <option value="">— Seleccionar —</option>
        ${opcionesProductos()}
      </select>
    </div>
    <div>
      <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">Cantidad *</label>
      <input type="number" class="form-input linea-cantidad" value="1" min="1" oninput="calcularSubtotalLinea('${id}')" required>
    </div>
    <div>
      <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">Precio Unit.</label>
      <input type="number" class="form-input linea-precio" step="0.01" min="0.01" oninput="calcularSubtotalLinea('${id}')" required>
    </div>
    <div>
      <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">Subtotal</label>
      <input type="text" class="form-input linea-subtotal bg-gray-50 dark:bg-gray-800 font-bold" readonly value="S/ 0.00">
    </div>
    <div>
      <button type="button" onclick="eliminarLineaDetalle('${id}')" class="btn-danger w-full">✕ Quitar</button>
    </div>
  `;
  document.getElementById('lineasDetalle').appendChild(div);
}

/** Al seleccionar un producto, llena el precio unitario automáticamente */
function actualizarPrecioLinea(lineaId) {
  const fila = document.getElementById(lineaId);
  const selectProd = fila.querySelector('.linea-producto');
  const opcion = selectProd.options[selectProd.selectedIndex];
  const precio = opcion.dataset.precio || 0;
  fila.querySelector('.linea-precio').value = precio;
  calcularSubtotalLinea(lineaId);
}

/** Calcula el subtotal de una línea */
function calcularSubtotalLinea(lineaId) {
  const fila = document.getElementById(lineaId);
  const cantidad = parseFloat(fila.querySelector('.linea-cantidad').value) || 0;
  const precio = parseFloat(fila.querySelector('.linea-precio').value) || 0;
  const subtotal = cantidad * precio;
  fila.querySelector('.linea-subtotal').value = formatoMoneda(subtotal);
  calcularTotalVenta();
}

/** Elimina una línea de detalle */
function eliminarLineaDetalle(lineaId) {
  document.getElementById(lineaId).remove();
  calcularTotalVenta();
}

/** Calcula y muestra el total general de la venta */
function calcularTotalVenta() {
  const lineas = document.querySelectorAll('#lineasDetalle > div');
  let total = 0;
  lineas.forEach(fila => {
    const cantidad = parseFloat(fila.querySelector('.linea-cantidad').value) || 0;
    const precio = parseFloat(fila.querySelector('.linea-precio').value) || 0;
    total += cantidad * precio;
  });
  document.getElementById('totalVenta').value = formatoMoneda(total);
}

/** Genera el HTML de los options de productos */
function opcionesProductos() {
  return obtenerProductos()
    .filter(p => p.estado === 'activo')
    .map(p => `<option value="${p.id}" data-precio="${p.precioActual}">${p.codigo} — ${p.nombre}</option>`)
    .join('');
}

// ==========================================
// CARGAR OPCIONES DE CLIENTES
// ==========================================

function cargarSelectClientes() {
  const select = document.getElementById('inputClienteVenta');
  // Mantener la primera opción vacía
  select.innerHTML = '<option value="">— Seleccionar cliente —</option>' +
    obtenerClientes().map(c => `<option value="${c.id}">${c.nombre} ${c.apellidos}</option>`).join('');
}