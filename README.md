# 📦 Libreria — Sistema de Gestión Comercial

## Estructura de Archivos

```
libreria/
├── index.html                  ← Dashboard principal (KPIs + gráficas)
├── README.md                   ← Este archivo
├── css/
│   └── global.css              ← Estilos globales compartidos
├── js/
│   ├── global.js               ← Lógica global (sidebar, tema, utilidades)
│   └── data.js                 ← Almacén CRUD con localStorage
├── clientes/
│   ├── index.html              ← Página de Clientes
│   ├── clientes.js             ← Lógica CRUD de Clientes
│   └── clientes.css            ← Estilos específicos
├── productos/
│   ├── index.html              ← Página de Productos
│   ├── productos.js            ← Lógica CRUD de Productos
│   └── productos.css           ← Estilos específicos
├── ventas/
│   ├── index.html              ← Página de Ventas
│   ├── detalle.html            ← Vista detalle de una venta (?id=xxx)
│   ├── ventas.js               ← Lógica CRUD de Ventas
│   └── ventas.css              ← Estilos específicos
├── facturacion/
│   ├── index.html              ← Página de Facturación
│   ├── detalle.html            ← Vista detalle de una factura (?id=xxx)
│   ├── facturacion.js          ← Lógica CRUD de Facturación
│   └── facturacion.css         ← Estilos específicos
└── reportes/
    ├── index.html              ← Página de Reportes
    ├── reportes.js             ← Lógica de gráficas y KPIs
    └── reportes.css            ← Estilos específicos
```

---

## Dependencias Externas (CDN)

| Librería | Versión | Uso |
|----------|---------|-----|
| [Tailwind CSS](https://cdn.tailwindcss.com) | Última | Framework CSS utilitario |
| [Chart.js](https://cdn.jsdelivr.net/npm/chart.js@4.4.1) | 4.4.1 | Gráficas (solo `index.html` y `reportes/`) |
| [Google Fonts — Inter](https://fonts.googleapis.com) | — | Tipografía principal |

---

## Capa de Datos: `js/data.js`

Este es el **centro nervioso** de toda la aplicación. Todas las páginas lo importan. Persiste datos en `localStorage` del navegador.

### Helpers internos

| Función | Línea | Descripción |
|---------|-------|-------------|
| `leerDatos(clave)` | 14 | Lee un array JSON de localStorage |
| `guardarDatos(clave, datos)` | 20 | Guarda un array en localStorage |
| `generarId()` | 25 | Genera UUID corto aleatorio |
| `generarCodigo(prefijo, lista)` | 30 | Genera código correlativo (ej: `VTA-0004`) |

### Datos iniciales

| Constante | Descripción |
|-----------|-------------|
| `CLIENTES_INICIALES` | 6 clientes de ejemplo (Natural y Jurídico) |
| `PRODUCTOS_INICIALES` | 6 productos (electrónica, periféricos) |
| `inicializarDatos()` | Crea clientes, productos, ventas y facturas de ejemplo si no existen |

### CRUD — Clientes (clave localStorage: `"clientes"`)

| Función | Línea | Descripción |
|---------|-------|-------------|
| `obtenerClientes()` | 111 | Devuelve array de todos los clientes |
| `agregarCliente(cliente)` | 113 | Agrega un cliente con ID auto-generado |
| `actualizarCliente(id, datos)` | 121 | Actualiza campos de un cliente por ID |
| `eliminarCliente(id)` | 127 | Elimina un cliente por ID |
| `buscarClientePorId(id)` | 131 | Busca y devuelve un cliente por ID |

### CRUD — Productos (clave: `"productos"`)

| Función | Línea | Descripción |
|---------|-------|-------------|
| `obtenerProductos()` | 139 | Devuelve array de todos los productos |
| `agregarProducto(producto)` | 141 | Agrega producto con ID y código auto-generados |
| `actualizarProducto(id, datos)` | 150 | Actualiza campos de un producto por ID |
| `eliminarProducto(id)` | 156 | Elimina un producto por ID |
| `buscarProductoPorId(id)` | 160 | Busca un producto por ID |

### CRUD — Ventas (clave: `"ventas"`)

| Función | Línea | Descripción |
|---------|-------|-------------|
| `obtenerVentas()` | 168 | Devuelve array de todas las ventas |
| `agregarVenta(venta)` | 170 | Crea venta con código auto (`VTA-XXXX`), fecha actual, detalle |
| `actualizarVenta(id, datos)` | 182 | Actualiza campos de una venta |
| `eliminarVenta(id)` | 188 | Elimina una venta por ID |
| `buscarVentaPorId(id)` | 192 | Busca una venta por ID |

### CRUD — Facturas (clave: `"facturas"`)

| Función | Línea | Descripción |
|---------|-------|-------------|
| `obtenerFacturas()` | 200 | Devuelve array de todas las facturas |
| `agregarFactura(factura)` | 202 | Crea factura con N° auto (`FAC-XXXX`), fecha actual |
| `actualizarFactura(id, datos)` | 214 | Actualiza campos de una factura |
| `eliminarFactura(id)` | 220 | Elimina una factura por ID |
| `buscarFacturaPorId(id)` | 224 | Busca una factura por ID |

### Utilidades de lookup

| Función | Línea | Descripción |
|---------|-------|-------------|
| `nombreClientePorId(id)` | 232 | Devuelve `"Nombre Apellidos"` a partir de un clienteId |
| `nombreProductoPorId(id)` | 238 | Devuelve el nombre del producto a partir de un productoId |

---

## Lógica Global: `js/global.js`

Importado por **todas** las páginas. Funciones disponibles globalmente:

| Función | Línea | Descripción |
|---------|-------|-------------|
| `aplicarTemaInicial()` | 15 | IIFE que aplica tema dark/light desde localStorage al cargar |
| `toggleTema()` | 20 | Alterna tema, actualiza icono 🌙/☀️, dispara evento `tema-cambiado` |
| `generarSidebar(basePath)` | 40 | Retorna HTML del sidebar con links a todas las secciones |
| `marcarSeccionActiva(seccion)` | 76 | Resalta el link activo en el sidebar |
| `formatoMoneda(n)` | 87 | Formatea número → `"S/ 1234.00"` |
| `coloresTema()` | 92 | Devuelve `{texto, grid, fondo}` para Chart.js según tema |
| `confirmarAccion(mensaje)` | 102 | Wrapper de `confirm()` |
| `truncar(texto, max)` | 107 | Trunca texto a N chars con `"..."` |

---

## Estilos Globales: `css/global.css`

Clases CSS reutilizables disponibles en todas las páginas:

| Clase | Uso |
|-------|-----|
| `.form-input` | Estilo de inputs de formulario |
| `.form-select` | Estilo de selects |
| `.btn-primary` | Botón principal (gradiente indigo) |
| `.btn-secondary` | Botón secundario (outline) |
| `.btn-danger` | Botón de eliminar (rojo) |
| `.btn-edit` | Botón de editar (azul) |
| `.btn-detail` | Botón de ver detalle (teal) |
| `.badge` / `.badge-activo` / `.badge-inactivo` | Badges de estado |
| `.badge-completada` / `.badge-pendiente` / `.badge-cancelada` | Badges de estado de ventas |
| `.badge-pagada` | Badge de estado de factura |
| `.nav-btn` / `.nav-btn.active` | Links del sidebar |
| `.detail-card` | Card para vistas de detalle |
| `.detail-label` / `.detail-value` | Labels y valores en vistas de detalle |
| `.acciones-grupo` | Contenedor flex para botones de acción en tablas |
| `.fade-in` | Animación de entrada al cargar |

---

## Páginas — De dónde viene cada dato

### `index.html` — Dashboard

| Elemento | Origen de datos | Funciones usadas |
|----------|----------------|-----------------|
| KPI "Clientes Registrados" | `data.js` → `obtenerClientes().length` | — |
| KPI "Productos Activos" | `data.js` → `obtenerProductos().filter(activo)` | — |
| KPI "Total Ventas" | `data.js` → `obtenerVentas().reduce(total)` | `formatoMoneda()` |
| KPI "Facturas Pendientes" | `data.js` → `obtenerFacturas().filter(pendiente)` | — |
| Gráfica "Ventas Mensuales" | Datos simulados en `<script>` inline | Chart.js, `coloresTema()` |
| Gráfica "Estado Facturas" | `data.js` → `obtenerFacturas()` agrupadas por estado | Chart.js |

**Scripts cargados:** `global.js` → `data.js` → `<script>` inline

---

### `clientes/index.html` — Clientes

| Elemento | Origen de datos | Funciones usadas |
|----------|----------------|-----------------|
| Tabla de clientes | `data.js` → `obtenerClientes()` | `renderizarClientes()`, `truncar()` |
| Formulario crear/editar | DOM → inputs → `data.js` | `agregarCliente()`, `actualizarCliente()` |
| Buscar por nombre | input → filtro local | `filtrarClientes()` |
| Botón Editar | ID del cliente | `editarCliente()` → `buscarClientePorId()` |
| Botón Eliminar | ID del cliente | `eliminarClienteUI()` → `confirmarAccion()` → `eliminarCliente()` |

**Funciones en `clientes.js`:**

| Función | Línea | Descripción |
|---------|-------|-------------|
| `renderizarClientes(lista)` | 13 | Renderiza tabla con datos + botones Editar/Eliminar |
| `filtrarClientes()` | 40 | Filtra por nombre o apellido |
| `limpiarBusqueda()` | 52 | Limpia el campo de búsqueda |
| `editarCliente(id)` | 62 | Carga datos del cliente en el formulario |
| `cancelarEdicionCliente()` | 79 | Cancela modo edición, limpia formulario |
| `eliminarClienteUI(id)` | 92 | Elimina con confirmación |
| `submit handler` | 105 | Crear o actualizar según `editClienteId` |

---

### `productos/index.html` — Productos

| Elemento | Origen de datos | Funciones usadas |
|----------|----------------|-----------------|
| Tabla de productos | `data.js` → `obtenerProductos()` | `renderizarProductos()`, `formatoMoneda()` |
| Formulario crear/editar | DOM → inputs → `data.js` | `agregarProducto()`, `actualizarProducto()` |
| Buscar por nombre/código | input → filtro local | `filtrarProductos()` |
| Validación precio > 0 | JS en submit handler | — |

**Funciones en `productos.js`:**

| Función | Línea | Descripción |
|---------|-------|-------------|
| `renderizarProductos(lista)` | 13 | Renderiza tabla con estado activo/inactivo y acciones |
| `filtrarProductos()` | 41 | Filtra por nombre o código |
| `limpiarBusquedaProd()` | 52 | Limpia búsqueda |
| `editarProducto(id)` | 61 | Carga producto en formulario |
| `cancelarEdicionProducto()` | 77 | Cancela edición |
| `eliminarProductoUI(id)` | 89 | Elimina con confirmación |
| `submit handler` | 101 | Crear o actualizar, valida precio > 0 |

---

### `ventas/index.html` — Ventas

| Elemento | Origen de datos | Funciones usadas |
|----------|----------------|-----------------|
| Select "Cliente" | `data.js` → `obtenerClientes()` | `cargarSelectClientes()` |
| Select "Producto" (en líneas) | `data.js` → `obtenerProductos()` activos | `opcionesProductos()` |
| Líneas de detalle dinámicas | DOM generado dinámicamente | `agregarLineaDetalle()`, `eliminarLineaDetalle()` |
| Precio unitario auto | `data-precio` del option del producto | `actualizarPrecioLinea()` |
| Subtotal por línea | cantidad × precioUnitario | `calcularSubtotalLinea()` |
| Total general | suma de subtotales | `calcularTotalVenta()` |
| Tabla de ventas | `data.js` → `obtenerVentas()` | `renderizarVentas()`, `nombreClientePorId()` |
| Buscar por fecha/código | inputs fecha + texto | `filtrarVentas()` |

**Funciones en `ventas.js`:**

| Función | Línea | Descripción |
|---------|-------|-------------|
| `opcionesProductos()` | 16 | Genera `<option>`s de productos activos con `data-precio` |
| `agregarLineaDetalle()` | 24 | Inserta fila dinámica (producto, cantidad, precio, subtotal, quitar) |
| `actualizarPrecioLinea(lineaId)` | 58 | Al seleccionar producto → auto-llena precio unitario |
| `calcularSubtotalLinea(lineaId)` | 68 | Calcula cant × precio, actualiza total |
| `eliminarLineaDetalle(lineaId)` | 78 | Elimina fila y recalcula total |
| `calcularTotalVenta()` | 84 | Suma todos los subtotales |
| `cargarSelectClientes()` | 100 | Llena el select de clientes |
| `renderizarVentas(lista)` | 111 | Renderiza tabla con badges de estado y acciones |
| `filtrarVentas()` | 141 | Filtro combinado: rango fechas + código |
| `limpiarBusquedaVentas()` | 152 | Limpia filtros |
| `verDetalleVenta(id)` | 163 | Navega a `detalle.html?id=xxx` |
| `editarVenta(id)` | 171 | Cambia estado vía `prompt()` |
| `eliminarVentaUI(id)` | 185 | Elimina con confirmación |
| `submit handler` | 198 | Recoge líneas, valida, crea venta |

---

### `ventas/detalle.html` — Detalle de Venta

| Elemento | Origen de datos | Funciones usadas |
|----------|----------------|-----------------|
| ID de venta | URL param `?id=xxx` | `URLSearchParams` |
| Datos generales | `data.js` → `buscarVentaPorId(id)` | `nombreClientePorId()`, `formatoMoneda()` |
| Tabla de productos | `venta.detalle[]` | `nombreProductoPorId()`, `formatoMoneda()` |

**Sin JS propio** — usa `<script>` inline que consume funciones de `data.js` y `global.js`.

---

### `facturacion/index.html` — Facturación

| Elemento | Origen de datos | Funciones usadas |
|----------|----------------|-----------------|
| Select "Venta" | `data.js` → `obtenerVentas()` | `cargarSelectVentas()` |
| Preview auto-llenado | `data.js` → `buscarVentaPorId()` | `cargarDatosVenta()` |
| Cálculo impuestos | subtotal × 0.18 | En `cargarDatosVenta()` y submit |
| Tabla de facturas | `data.js` → `obtenerFacturas()` | `renderizarFacturas()` |
| Búsqueda triple | fecha + N° factura + cliente | `filtrarFacturas()` |

**Funciones en `facturacion.js`:**

| Función | Línea | Descripción |
|---------|-------|-------------|
| `cargarSelectVentas()` | 13 | Llena select con ventas disponibles |
| `cargarDatosVenta()` | 24 | Al seleccionar venta → muestra preview (cliente, detalle, impuestos, total) |
| `renderizarFacturas(lista)` | 58 | Renderiza tabla con todos los campos y acciones |
| `filtrarFacturas()` | 90 | Filtro triple: fechas + N° factura + nombre cliente |
| `limpiarBusquedaFacturas()` | 104 | Limpia los 4 campos de búsqueda |
| `verDetalleFactura(id)` | 116 | Navega a `detalle.html?id=xxx` |
| `editarFactura(id)` | 124 | Cambia estado vía `prompt()` |
| `eliminarFacturaUI(id)` | 138 | Elimina con confirmación |
| `submit handler` | 150 | Crea factura desde venta seleccionada con impuestos calculados |

---

### `facturacion/detalle.html` — Detalle de Factura

| Elemento | Origen de datos | Funciones usadas |
|----------|----------------|-----------------|
| ID de factura | URL param `?id=xxx` | `URLSearchParams` |
| Datos de factura | `data.js` → `buscarFacturaPorId(id)` | `nombreClientePorId()`, `formatoMoneda()` |
| Detalle de productos | `data.js` → `buscarVentaPorId(factura.ventaId)` → `.detalle[]` | `nombreProductoPorId()` |

**Sin JS propio** — usa `<script>` inline.

---

### `reportes/index.html` — Reportes

| Elemento | Origen de datos | Funciones usadas |
|----------|----------------|-----------------|
| KPI "Total Ventas" | `data.js` → `obtenerVentas().reduce()` | `formatoMoneda()` |
| KPI "Total Facturado" | `data.js` → `obtenerFacturas().reduce()` | `formatoMoneda()` |
| KPI "Productos Activos" | `data.js` → `obtenerProductos().filter()` | — |
| KPI "Facturas Pendientes" | `data.js` → `obtenerFacturas().filter()` | — |
| Gráfica "Ventas Mensuales" | Datos simulados en `reportes.js` | Chart.js |
| Gráfica "Estado Facturas" | `data.js` → facturas agrupadas por estado | Chart.js |
| Gráfica "Top Productos" | `data.js` → ventas → detalle → conteo por producto | Chart.js, `nombreProductoPorId()` |
| Gráfica "Tipos Cliente" | `data.js` → clientes agrupados por `tipoPersona` | Chart.js |
| Tabla "Resumen Entidades" | Todas las entidades de `data.js` | `formatoMoneda()` |

**Funciones en `reportes.js`:**

| Función | Línea | Descripción |
|---------|-------|-------------|
| `renderKPIs()` | 15 | Genera 4 cards de indicadores |
| `renderGraficas()` | 52 | Crea 4 gráficas Chart.js (destruye las anteriores al cambiar tema) |
| `renderResumen()` | 113 | Genera tabla HTML con totales de cada entidad |

---

## Flujo de datos entre entidades

```
┌──────────┐     clienteId      ┌──────────┐     ventaId       ┌──────────┐
│ Clientes │◄───────────────────│  Ventas  │◄──────────────────│ Facturas │
└──────────┘                    └──────────┘                   └──────────┘
                                     │                              │
                                     │ detalle[].productoId         │ clienteId (copiado de venta)
                                     ▼                              │
                                ┌──────────┐                        │
                                │Productos │                        │
                                └──────────┘                        │
                                                                    │ impuestos = subtotal × 0.18
                                                                    │ total = subtotal + impuestos
```

### Relaciones clave
- **Venta → Cliente:** `venta.clienteId` referencia a `cliente.id`
- **Venta → Productos:** `venta.detalle[].productoId` referencia a `producto.id`
- **Factura → Venta:** `factura.ventaId` referencia a `venta.id`
- **Factura → Cliente:** `factura.clienteId` se copia del cliente de la venta al crear

---

## Orden de carga de scripts

Cada página HTML carga los scripts en este orden estricto:

```
1. global.js   ← Tema, sidebar, utilidades (no depende de nada)
2. data.js     ← CRUD localStorage, inicializa datos de ejemplo
3. [seccion].js ← Lógica específica (consume funciones de 1 y 2)
```

Las páginas de detalle (`ventas/detalle.html`, `facturacion/detalle.html`) no tienen JS propio; usan un `<script>` inline después de `global.js` y `data.js`.

---

## Persistencia

| Clave localStorage | Tipo | Gestionado por |
|--------------------|------|----------------|
| `"clientes"` | `Array<Cliente>` | `data.js` |
| `"productos"` | `Array<Producto>` | `data.js` |
| `"ventas"` | `Array<Venta>` | `data.js` |
| `"facturas"` | `Array<Factura>` | `data.js` |
| `"tema"` | `"dark"` \| `"light"` | `global.js` |

> **Nota:** Para resetear todos los datos, ejecutar en la consola del navegador:
> ```js
> localStorage.clear(); location.reload();
> ```
