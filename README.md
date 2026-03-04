# Sistema de Gestión de Productores de Café (MVP)

Proyecto front-end completo desarrollado en vainilla HTML, CSS y JavaScript (ES6 Modules) sin uso de frameworks de UI, dando cumplimiento a los requisitos de evaluación. Se priorizó un MVP y la estrategia de mejora progresiva (Progressive Enhancement).

## 🛠 Tecnologías Utilizadas
- **HTML5:** Marcado semántico y estructura.
- **CSS3:** Estilos modulares (convención similar a BEM), variables CSS, modo oscuro/claro y totalmente responsivo sin dependencias como Bootstrap o Tailwind.
- **JavaScript (ES6+):** Arquitectura modular (`type="module"`), clases, DOM API pura. Hash-Routing implementado de cero para comportamiento Single Page Application (SPA).
- **Chart.js:** Gráficos estadísticos interactivos importados vía CDN.
- **LocalStorage:** Almacenamiento local persistente como mock interactivo de una base de datos/API REST.

## 📂 Estructura de Carpetas Generada
```
/DS_EVAL1_v1/
├── index.html                   # Entry point / shell SPA
├── README.md                    # Documentación
├── css/
│   ├── main.css                 # Estilos principales (Layout, BEM blocks)
│   └── variables.css            # Paleta de colores, tipografía, theming
└── js/
    ├── app.js                   # Bootstrap, init router, listener del theme
    ├── router.js                # Clase manejadora del Hash routing
    ├── store.js                 # Mock API interactuando con LocalStorage y datos iniciales
    ├── components/
    │   └── alerts.js            # Componente reutilizable para notificaciones no bloqueantes
    └── views/
        ├── dashboard.js         # Vista de Inicio con KPI, alertas y Gráficas de Producción
        └── fincas.js            # Vista completa de gestión (Listado y Alta) de Fincas
```

## 🚀 Instrucciones para Ejecutar
Dado que la aplicación hace uso nativo de módulos ECMAScript en el navegador (`import / export`), el navegador bloquea la carga local por políticas de CORS usando el protocolo `file://`.
Por tanto, debes servir la carpeta con un servidor web HTTP, por ejemplo:
1. **Opción 1:** Usar la extensión "Live Server" de VS Code. Ábrelo desde `index.html`.
2. **Opción 2 (Python):** En la terminal en esta carpeta, ejecuta: `python -m http.server 8000` y navega a `http://localhost:8000`
3. **Opción 3 (Node.js):** Ejecuta `npx serve` o `npx http-server`

## ✔️ Criterios de Aceptación Cumplidos / Casos de Prueba Manual
1. **Navegación Intuitiva (SPA):** Haz clic en los menús "Inicio", "Fincas" o los demás marcadores MVP. La URL cambiará su hash (`#/fincas`) y la vista se actualizará sin recargar.
2. **Modo Claro/Oscuro:** Usa el botón flotante 🌓 del encabezado. Comprueba cómo tanto el fondo, las tarjetas, los textos (e incluso el texto de las escalas de validación del canvas de Chart.js al cambiar de vista) cambian sus tonos respondiendo al tema seleccionado. La decisión se guarda en `localStorage`.
3. **Gráficos y KPIs:** En "Inicio", el dashboard lee todos los mock records para computar sumatorias de hectáreas, producción, alertas detectadas, etc. y un gráfico dinámico.
4. **Mock API (Create/Read):** Navegando a "Fincas" pulsa 'Registrar Finca'. El formulario nativo de HTML5 validará el área en los campos numéricos requeridos. Al salvar, la alerta "flotará" top-right y la vista de la tabla se redibuja inmediatamente integrando el nuevo registro (comprobable recargando la página entera; los datos persisten).
5. **Accesibilidad (WCAG):** Se implementó contraste correcto desde `variables.css`, tags HTML como `<main>` y `<nav>`, links con estados interactivos, y `aria-live="polite"|"assertive"` para que los lectores de pantallas lean los componentes dinámicos en los contenedores.
