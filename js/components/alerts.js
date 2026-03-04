export function showAlert(message, type = 'success') {
    const container = document.getElementById('alerts-container');
    const alertEl = document.createElement('div');
    alertEl.className = `alert alert--${type}`;
    alertEl.textContent = message;
    alertEl.setAttribute('role', 'alert');

    container.appendChild(alertEl);

    // Auto dissapear
    setTimeout(() => {
        alertEl.style.opacity = '0';
        alertEl.style.transform = 'translateX(100%)';
        setTimeout(() => alertEl.remove(), 300); // Wait for CSS transition
    }, 3000);
}
