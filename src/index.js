import './css/style.css';
import App from './js/App.js';

document.addEventListener('DOMContentLoaded', () => {
    try {
        const app = new App();
        window.app = app;
        console.log('Приложение инициализировано');
    } catch (error) {
        console.error('Ошибка инициализации приложения:', error);
        
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            background: #ff4444;
            color: white;
            padding: 20px;
            text-align: center;
            z-index: 9999;
        `;
        errorDiv.textContent = 'Произошла ошибка при загрузке приложения. Пожалуйста, обновите страницу.';
        document.body.appendChild(errorDiv);
    }
});

window.addEventListener('error', (event) => {
    console.error('Глобальная ошибка:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Необработанное обещание:', event.reason);
});