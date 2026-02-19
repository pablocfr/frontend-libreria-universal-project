/**
 * ============================================
 * data.js — Almacén de datos compartido (localStorage)
 * ============================================
 * Provee funciones CRUD para:
 * - Clientes, Productos, Ventas (con detalle), Facturas
 * Todos los datos se persisten en localStorage.
 */

// ==========================================
// 1. HELPERS DE LOCALSTORAGE
// ==========================================

/** Lee un array desde localStorage */
function leerDatos(clave) {
    const raw = localStorage.getItem(clave);
    return raw ? JSON.parse(raw) : null;
}

/** Guarda un array en localStorage */
function guardarDatos(clave, datos) {
    localStorage.setItem(clave, JSON.stringify(datos));
}

/** Genera un ID único tipo UUID corto */
function generarId() {
    return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).substr(2, 5);
}

/** Genera un código numérico correlativo con prefijo */
function generarCodigo(prefijo, lista) {
    const num = lista.length + 1;
    return prefijo + String(num).padStart(4, '0');
}

// ==========================================
// 2. DATOS INICIALES (se cargan solo la primera vez)
// ==========================================

const CLIENTES_INICIALES = [
    { id: generarId(), nombre: 'María', apellidos: 'García López', email: 'maria.garcia@email.com', tipoPersona: 'Natural', tipoDocumento: 'DNI' },
    { id: generarId(), nombre: 'Carlos', apellidos: 'Rodríguez Pérez', email: 'carlos.rdz@email.com', tipoPersona: 'Natural', tipoDocumento: 'DNI' },
    { id: generarId(), nombre: 'Inversiones ABC', apellidos: 'S.A.C.', email: 'contacto@inversionesabc.com', tipoPersona: 'Juridico', tipoDocumento: 'RUC' },
    { id: generarId(), nombre: 'Ana', apellidos: 'Martínez Ruiz', email: 'ana.mtz@email.com', tipoPersona: 'Natural', tipoDocumento: 'CE' },
    { id: generarId(), nombre: 'Pedro', apellidos: 'Sánchez Mora', email: 'pedro.sm@email.com', tipoPersona: 'Natural', tipoDocumento: 'DNI' },
    { id: generarId(), nombre: 'Comercial Andina', apellidos: 'E.I.R.L.', email: 'ventas@andina.com', tipoPersona: 'Juridico', tipoDocumento: 'RUC' },
];

const PRODUCTOS_INICIALES = [
    { id: generarId(), codigo: 'PROD-0001', nombre: 'Laptop HP Pavilion 15', descripcion: 'Laptop 15.6" Intel i5, 8GB RAM, 256GB SSD', precioActual: 2499.00, categoria: 'cat-electronica', urlImagen: '', estado: 'activo' },
    { id: generarId(), codigo: 'PROD-0002', nombre: 'Mouse Logitech MX Master', descripcion: 'Mouse inalámbrico ergonómico, Bluetooth', precioActual: 349.00, categoria: 'cat-perifericos', urlImagen: '', estado: 'activo' },
    { id: generarId(), codigo: 'PROD-0003', nombre: 'Monitor Samsung 27"', descripcion: 'Monitor LED 27" Full HD, 75Hz', precioActual: 1199.00, categoria: 'cat-electronica', urlImagen: '', estado: 'activo' },
    { id: generarId(), codigo: 'PROD-0004', nombre: 'Teclado Mecánico Redragon', descripcion: 'Teclado mecánico RGB, switches azules', precioActual: 189.00, categoria: 'cat-perifericos', urlImagen: '', estado: 'activo' },
    { id: generarId(), codigo: 'PROD-0005', nombre: 'Silla Ergonómica Pro', descripcion: 'Silla de oficina ergonómica con soporte lumbar', precioActual: 899.00, categoria: 'cat-mobiliario', urlImagen: '', estado: 'activo' },
    { id: generarId(), codigo: 'PROD-0006', nombre: 'Webcam Logitech C920', descripcion: 'Webcam Full HD 1080p con micrófono', precioActual: 279.00, categoria: 'cat-perifericos', urlImagen: '', estado: 'inactivo' },
];

/** Inicializa datos de ejemplo si no existen en localStorage */
function inicializarDatos() {
    if (!leerDatos('clientes')) guardarDatos('clientes', CLIENTES_INICIALES);
    if (!leerDatos('productos')) guardarDatos('productos', PRODUCTOS_INICIALES);
    if (!leerDatos('ventas')) {
        // Crear ventas de ejemplo usando IDs de clientes y productos existentes
        const cls = leerDatos('clientes');
        const prs = leerDatos('productos');
        const ventasIniciales = [
            {
                id: generarId(), codigo: 'VTA-0001', clienteId: cls[0].id, fecha: '2025-02-18', activo: true, estado: 'completada',
                detalle: [
                    { id: generarId(), productoId: prs[0].id, cantidad: 1, precioUnitario: prs[0].precioActual, subtotal: prs[0].precioActual },
                    { id: generarId(), productoId: prs[1].id, cantidad: 2, precioUnitario: prs[1].precioActual, subtotal: prs[1].precioActual * 2 },
                ],
                total: prs[0].precioActual + prs[1].precioActual * 2
            },
            {
                id: generarId(), codigo: 'VTA-0002', clienteId: cls[2].id, fecha: '2025-02-17', activo: true, estado: 'pendiente',
                detalle: [
                    { id: generarId(), productoId: prs[2].id, cantidad: 3, precioUnitario: prs[2].precioActual, subtotal: prs[2].precioActual * 3 },
                ],
                total: prs[2].precioActual * 3
            },
            {
                id: generarId(), codigo: 'VTA-0003', clienteId: cls[1].id, fecha: '2025-02-16', activo: true, estado: 'completada',
                detalle: [
                    { id: generarId(), productoId: prs[3].id, cantidad: 5, precioUnitario: prs[3].precioActual, subtotal: prs[3].precioActual * 5 },
                    { id: generarId(), productoId: prs[4].id, cantidad: 1, precioUnitario: prs[4].precioActual, subtotal: prs[4].precioActual },
                ],
                total: prs[3].precioActual * 5 + prs[4].precioActual
            },
        ];
        guardarDatos('ventas', ventasIniciales);
    }
    if (!leerDatos('facturas')) {
        const vts = leerDatos('ventas');
        const facturasIniciales = [
            {
                id: generarId(), numeroFactura: 'FAC-0001', ventaId: vts[0].id, fechaFactura: '2025-02-18',
                clienteId: vts[0].clienteId, metodoPago: 'Transferencia',
                subtotal: vts[0].total, impuestos: +(vts[0].total * 0.18).toFixed(2), total: +(vts[0].total * 1.18).toFixed(2),
                activo: true, estado: 'pagada'
            },
        ];
        guardarDatos('facturas', facturasIniciales);
    }
}

// ==========================================
// 3. CRUD — CLIENTES
// ==========================================

function obtenerClientes() {
    return leerDatos('clientes') || [];
}

function agregarCliente(cliente) {
    const lista = obtenerClientes();
    cliente.id = generarId();
    lista.push(cliente);
    guardarDatos('clientes', lista);
    return cliente;
}

function actualizarCliente(id, datos) {
    const lista = obtenerClientes();
    const idx = lista.findIndex(c => c.id === id);
    if (idx !== -1) { lista[idx] = { ...lista[idx], ...datos }; guardarDatos('clientes', lista); }
}

function eliminarCliente(id) {
    guardarDatos('clientes', obtenerClientes().filter(c => c.id !== id));
}

function buscarClientePorId(id) {
    return obtenerClientes().find(c => c.id === id);
}

// ==========================================
// 4. CRUD — PRODUCTOS
// ==========================================

function obtenerProductos() { return leerDatos('productos') || []; }

function agregarProducto(producto) {
    const lista = obtenerProductos();
    producto.id = generarId();
    producto.estado = 'activo';
    lista.push(producto);
    guardarDatos('productos', lista);
    return producto;
}

function actualizarProducto(id, datos) {
    const lista = obtenerProductos();
    const idx = lista.findIndex(p => p.id === id);
    if (idx !== -1) { lista[idx] = { ...lista[idx], ...datos }; guardarDatos('productos', lista); }
}

function eliminarProducto(id) {
    guardarDatos('productos', obtenerProductos().filter(p => p.id !== id));
}

function buscarProductoPorId(id) {
    return obtenerProductos().find(p => p.id === id);
}

// ==========================================
// 5. CRUD — VENTAS
// ==========================================

function obtenerVentas() { return leerDatos('ventas') || []; }

function agregarVenta(venta) {
    const lista = obtenerVentas();
    venta.id = generarId();
    venta.codigo = generarCodigo('VTA-', lista);
    venta.fecha = new Date().toISOString().split('T')[0];
    venta.activo = true;
    venta.estado = 'pendiente';
    lista.push(venta);
    guardarDatos('ventas', lista);
    return venta;
}

function actualizarVenta(id, datos) {
    const lista = obtenerVentas();
    const idx = lista.findIndex(v => v.id === id);
    if (idx !== -1) { lista[idx] = { ...lista[idx], ...datos }; guardarDatos('ventas', lista); }
}

function eliminarVenta(id) {
    guardarDatos('ventas', obtenerVentas().filter(v => v.id !== id));
}

function buscarVentaPorId(id) {
    return obtenerVentas().find(v => v.id === id);
}

// ==========================================
// 6. CRUD — FACTURAS
// ==========================================

function obtenerFacturas() { return leerDatos('facturas') || []; }

function agregarFactura(factura) {
    const lista = obtenerFacturas();
    factura.id = generarId();
    factura.numeroFactura = generarCodigo('FAC-', lista);
    factura.fechaFactura = new Date().toISOString().split('T')[0];
    factura.activo = true;
    factura.estado = 'pendiente';
    lista.push(factura);
    guardarDatos('facturas', lista);
    return factura;
}

function actualizarFactura(id, datos) {
    const lista = obtenerFacturas();
    const idx = lista.findIndex(f => f.id === id);
    if (idx !== -1) { lista[idx] = { ...lista[idx], ...datos }; guardarDatos('facturas', lista); }
}

function eliminarFactura(id) {
    guardarDatos('facturas', obtenerFacturas().filter(f => f.id !== id));
}

function buscarFacturaPorId(id) {
    return obtenerFacturas().find(f => f.id === id);
}

// ==========================================
// 7. UTILIDADES
// ==========================================

/** Obtiene nombre completo de un cliente por su ID */
function nombreClientePorId(id) {
    const c = buscarClientePorId(id);
    return c ? c.nombre + ' ' + c.apellidos : 'Desconocido';
}

/** Obtiene nombre de producto por su ID */
function nombreProductoPorId(id) {
    const p = buscarProductoPorId(id);
    return p ? p.nombre : 'Desconocido';
}

// Inicializar datos al cargar
inicializarDatos();
