/**
 * ===================================================
 * reportes.js — Lógica de la página de Reportes
 * ===================================================
 * Genera KPIs dinámicos, gráficas Chart.js y tabla resumen
 * usando datos reales del localStorage.
 */

let chart1, chart2, chart3, chart4;

// ==========================================
// KPIs DINÁMICOS
// ==========================================

function renderKPIs() {
    const clientes = obtenerClientes();
    const productos = obtenerProductos();
    const ventas = obtenerVentas();
    const facturas = obtenerFacturas();

    const totalVentas = ventas.reduce((s, v) => s + v.total, 0);
    const totalFacturado = facturas.reduce((s, f) => s + f.total, 0);
    const factPendientes = facturas.filter(f => f.estado === 'pendiente').length;
    const prodActivos = productos.filter(p => p.estado === 'activo').length;

    document.getElementById('kpiReportes').innerHTML = `
    <div class="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-800 shadow-sm">
      <p class="text-sm text-gray-500 dark:text-gray-400">🛒 Total Ventas</p>
      <p class="text-2xl font-bold mt-1">${formatoMoneda(totalVentas)}</p>
      <p class="text-xs text-gray-400 mt-1">${ventas.length} ventas registradas</p>
    </div>
    <div class="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-800 shadow-sm">
      <p class="text-sm text-gray-500 dark:text-gray-400">🧾 Total Facturado</p>
      <p class="text-2xl font-bold mt-1">${formatoMoneda(totalFacturado)}</p>
      <p class="text-xs text-gray-400 mt-1">${facturas.length} facturas emitidas</p>
    </div>
    <div class="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-800 shadow-sm">
      <p class="text-sm text-gray-500 dark:text-gray-400">📦 Productos Activos</p>
      <p class="text-2xl font-bold mt-1">${prodActivos} / ${productos.length}</p>
    </div>
    <div class="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-800 shadow-sm">
      <p class="text-sm text-gray-500 dark:text-gray-400">⚠️ Facturas Pendientes</p>
      <p class="text-2xl font-bold mt-1 text-amber-600 dark:text-amber-400">${factPendientes}</p>
    </div>
  `;
}

// ==========================================
// GRÁFICAS
// ==========================================

function renderGraficas() {
    const c = coloresTema();
    if (chart1) chart1.destroy();
    if (chart2) chart2.destroy();
    if (chart3) chart3.destroy();
    if (chart4) chart4.destroy();

    // Datos para gráficas
    const ventas = obtenerVentas();
    const facturas = obtenerFacturas();
    const clientes = obtenerClientes();
    const productos = obtenerProductos();

    // --- Gráfica 1: Ventas mensuales (barras) — datos simulados ---
    const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const ventasPorMes = [8500, 12300, 10800, 15600, 13400, 18200, 16800, 21500, 18100, 24800, 20400, 28900];
    chart1 = new Chart(document.getElementById('chartVentasMes'), {
        type: 'bar',
        data: { labels: meses, datasets: [{ label: 'Ventas (S/)', data: ventasPorMes, backgroundColor: 'rgba(99,102,241,0.7)', borderRadius: 4 }] },
        options: { responsive: true, plugins: { legend: { labels: { color: c.texto } } }, scales: { y: { beginAtZero: true, ticks: { color: c.texto, callback: v => 'S/' + (v / 1000) + 'k' }, grid: { color: c.grid } }, x: { ticks: { color: c.texto }, grid: { display: false } } } }
    });

    // --- Gráfica 2: Estado de facturas (dona) ---
    const pagadas = facturas.filter(f => f.estado === 'pagada').length || 0;
    const pendientes = facturas.filter(f => f.estado === 'pendiente').length || 0;
    const canceladas = facturas.filter(f => f.estado === 'cancelada').length || 0;
    chart2 = new Chart(document.getElementById('chartEstadoFact'), {
        type: 'doughnut',
        data: { labels: ['Pagadas', 'Pendientes', 'Canceladas'], datasets: [{ data: [pagadas || 1, pendientes || 1, canceladas || 0], backgroundColor: ['#10b981', '#f59e0b', '#ef4444'], borderWidth: 0, hoverOffset: 8 }] },
        options: { responsive: true, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { color: c.texto, padding: 12, usePointStyle: true } } } }
    });

    // --- Gráfica 3: Top productos vendidos (barras horizontales) ---
    const conteoProductos = {};
    ventas.forEach(v => {
        (v.detalle || []).forEach(d => {
            const nombre = nombreProductoPorId(d.productoId);
            conteoProductos[nombre] = (conteoProductos[nombre] || 0) + d.cantidad;
        });
    });
    const topProds = Object.entries(conteoProductos).sort((a, b) => b[1] - a[1]).slice(0, 5);
    chart3 = new Chart(document.getElementById('chartTopProductos'), {
        type: 'bar',
        data: { labels: topProds.map(p => truncar(p[0], 20)), datasets: [{ label: 'Unidades', data: topProds.map(p => p[1]), backgroundColor: ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6'], borderRadius: 4 }] },
        options: { indexAxis: 'y', responsive: true, plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, ticks: { color: c.texto }, grid: { color: c.grid } }, y: { ticks: { color: c.texto }, grid: { display: false } } } }
    });

    // --- Gráfica 4: Tipo de persona de clientes (dona) ---
    const naturales = clientes.filter(c => c.tipoPersona === 'Natural').length;
    const juridicos = clientes.filter(c => c.tipoPersona === 'Juridico').length;
    chart4 = new Chart(document.getElementById('chartTiposCliente'), {
        type: 'doughnut',
        data: { labels: ['Natural', 'Jurídico'], datasets: [{ data: [naturales || 1, juridicos || 1], backgroundColor: ['#6366f1', '#ec4899'], borderWidth: 0, hoverOffset: 8 }] },
        options: { responsive: true, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { color: c.texto, padding: 12, usePointStyle: true } } } }
    });
}

// ==========================================
// TABLA RESUMEN
// ==========================================

function renderResumen() {
    const clientes = obtenerClientes();
    const productos = obtenerProductos();
    const ventas = obtenerVentas();
    const facturas = obtenerFacturas();

    const tbody = document.getElementById('tablaResumen');
    tbody.innerHTML = `
    <tr>
      <td class="px-4 py-3 font-medium">👥 Clientes</td>
      <td class="px-4 py-3">${clientes.length}</td>
      <td class="px-4 py-3">${clientes.length}</td>
      <td class="px-4 py-3 text-gray-400">—</td>
    </tr>
    <tr>
      <td class="px-4 py-3 font-medium">📦 Productos</td>
      <td class="px-4 py-3">${productos.length}</td>
      <td class="px-4 py-3">${productos.filter(p => p.estado === 'activo').length}</td>
      <td class="px-4 py-3 text-gray-400">—</td>
    </tr>
    <tr>
      <td class="px-4 py-3 font-medium">🛒 Ventas</td>
      <td class="px-4 py-3">${ventas.length}</td>
      <td class="px-4 py-3">${ventas.filter(v => v.activo).length}</td>
      <td class="px-4 py-3 font-bold text-emerald-600 dark:text-emerald-400">${formatoMoneda(ventas.reduce((s, v) => s + v.total, 0))}</td>
    </tr>
    <tr>
      <td class="px-4 py-3 font-medium">🧾 Facturas</td>
      <td class="px-4 py-3">${facturas.length}</td>
      <td class="px-4 py-3">${facturas.filter(f => f.activo).length}</td>
      <td class="px-4 py-3 font-bold text-emerald-600 dark:text-emerald-400">${formatoMoneda(facturas.reduce((s, f) => s + f.total, 0))}</td>
    </tr>
  `;
}

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('sidebar').innerHTML = generarSidebar('../');
    marcarSeccionActiva('reportes');
    renderKPIs();
    renderGraficas();
    renderResumen();
});

window.addEventListener('tema-cambiado', renderGraficas);
