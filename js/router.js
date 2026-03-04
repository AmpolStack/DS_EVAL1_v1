export class Router {
    constructor(routes, rootElement) {
        this.routes = routes;
        this.rootElement = rootElement;

        window.addEventListener('hashchange', () => this.handleRoute());
        this.handleRoute(); // Init
    }

    handleRoute() {
        const path = window.location.hash.slice(1) || '/';
        const routeKey = Object.keys(this.routes).find(r => path === r || path.startsWith(r + '/'));
        const route = this.routes[routeKey] || this.routes['/404'];

        // Active visual state for nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('href') === '#' + routeKey) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        if (route) {
            this.rootElement.innerHTML = '';
            route(this.rootElement);
        } else {
            this.rootElement.innerHTML = '<div class="card"><h2>404 - Página no encontrada</h2></div>';
        }
    }
}
