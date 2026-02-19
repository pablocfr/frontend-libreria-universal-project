/**
 * ===================================================
 * global.js — Lógica global compartida
 * Sistema de Gestión Comercial — GestCom
 * ===================================================
 * Incluye: tema dark/light, sidebar dinámica,
 * sección activa, utilidades de formato.
 */

// ==========================================
// 1. TEMA (Dark / Light)
// ==========================================

/** Aplica el tema guardado en localStorage */
(function aplicarTemaInicial() {
  const tema = localStorage.getItem('tema') || 'dark';
  document.documentElement.classList.toggle('dark', tema === 'dark');
})();

/** Alterna entre dark y light mode */
function toggleTema() {
  const html = document.documentElement;
  html.classList.toggle('dark');
  const esDark = html.classList.contains('dark');
  localStorage.setItem('tema', esDark ? 'dark' : 'light');
  const icono = document.getElementById('iconoTema');
  if (icono) icono.textContent = esDark ? '🌙' : '☀️';
  // Disparar evento para que las gráficas puedan actualizarse
  window.dispatchEvent(new Event('tema-cambiado'));
}

// ==========================================
// 2. SIDEBAR DINÁMICO
// ==========================================

/**
 * Genera el HTML del sidebar.
 * @param {string} basePath — ruta relativa a la raíz (ej: '../' o './')
 */
function generarSidebar(basePath) {
  return `
    <div class="p-4">
      <h1 class="text-xl font-bold bg-gradient-to-r from-primary-400 to-accent-500 bg-clip-text text-transparent">📦 Libreria</h1>
      <p class="text-xs text-gray-400 mt-1">Sistema de Gestión Comercial</p>
    </div>
    <nav class="flex-1 px-3 space-y-1">
      <a href="${basePath}index.html" data-seccion="inicio" class="nav-btn">
        <span>🏠</span> Inicio
      </a>
      <a href="${basePath}clientes/index.html" data-seccion="clientes" class="nav-btn">
        <span>👥</span> Clientes
      </a>
      <a href="${basePath}productos/index.html" data-seccion="productos" class="nav-btn">
        <span>📦</span> Productos
      </a>
      <a href="${basePath}ventas/index.html" data-seccion="ventas" class="nav-btn">
        <span>🛒</span> Ventas
      </a>
      <a href="${basePath}facturacion/index.html" data-seccion="facturacion" class="nav-btn">
        <span>🧾</span> Facturación
      </a>
      <a href="${basePath}reportes/index.html" data-seccion="reportes" class="nav-btn">
        <span>📊</span> Reportes
      </a>
    </nav>
    <div class="sidebar-footer text-center">
      © 2025 GestCom v2.0
    </div>
  `;
}

// ==========================================
// 3. SECCIÓN ACTIVA
// ==========================================

/** Resalta el link del sidebar que corresponde a la sección actual */
function marcarSeccionActiva(seccion) {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.seccion === seccion);
  });
}

// ==========================================
// 4. UTILIDADES
// ==========================================

/** Formatea monto a moneda peruana */
function formatoMoneda(n) {
  return 'S/ ' + Number(n).toFixed(2);
}

/** Devuelve colores para gráficas según el tema actual */
function coloresTema() {
  const esDark = document.documentElement.classList.contains('dark');
  return {
    texto: esDark ? '#d1d5db' : '#374151',
    grid: esDark ? 'rgba(55,65,81,0.3)' : 'rgba(209,213,219,0.5)',
    fondo: esDark ? '#111827' : '#ffffff',
  };
}

/** Muestra un diálogo de confirmación estilizado */
function confirmarAccion(mensaje) {
  return confirm(mensaje);
}

/** Trunca un texto a N caracteres con "..." */
function truncar(texto, max) {
  if (!texto) return '';
  return texto.length > max ? texto.substring(0, max) + '...' : texto;
}
