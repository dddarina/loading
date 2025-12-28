class NotificationManager {
    constructor() {
        this.notifications = [];
        this.maxNotifications = 5;
        this.initStyles();
    }
    
    initStyles() {
        if (document.getElementById('notification-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                color: white;
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 1002;
                transform: translateX(150%);
                transition: transform 0.3s ease;
                display: flex;
                align-items: center;
                gap: 10px;
                min-width: 250px;
                max-width: min(500px, 90vw);
                cursor: pointer;
                user-select: none;
            }
            
            .notification:hover {
                opacity: 0.9;
            }
            
            .notification-info {
                background-color: #4361ee;
            }
            
            .notification-success {
                background-color: #4bb543;
            }
            
            .notification-warning {
                background-color: #ffd166;
                color: #333;
            }
            
            .notification-error {
                background-color: #ff6b6b;
            }
            
            .notification-enter {
                transform: translateX(0);
            }
            
            .notification-exit {
                transform: translateX(150%);
            }
        `;
        document.head.appendChild(style);
    }
    
    show(message, type = 'info') {
        if (this.notifications.length >= this.maxNotifications) {
            this.hide(this.notifications[0]);
        }
        
        const notification = this.createNotification(message, type);
        document.body.append(notification);
        this.notifications.push(notification);
        
        this.animateIn(notification);
        
        const autoHideTimeout = setTimeout(() => {
            this.hide(notification);
        }, 3000);
        
        notification._hideTimeout = autoHideTimeout;
        
        notification.addEventListener('click', () => {
            clearTimeout(notification._hideTimeout);
            this.hide(notification);
        });
    }
    
    createNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icons = {
            info: 'fas fa-info-circle',
            success: 'fas fa-check-circle',
            warning: 'fas fa-exclamation-triangle',
            error: 'fas fa-times-circle'
        };
        
        notification.innerHTML = `
            <i class="${icons[type] || icons.info}"></i>
            <span>${message}</span>
        `;
        
        return notification;
    }
    
    animateIn(notification) {
        requestAnimationFrame(() => {
            notification.classList.add('notification-enter');
        });
    }
    
    hide(notification) {
        if (!notification || !notification.parentNode) return;
        
        notification.classList.remove('notification-enter');
        notification.classList.add('notification-exit');
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
                this.notifications = this.notifications.filter(n => n !== notification);
                
                if (notification._hideTimeout) {
                    clearTimeout(notification._hideTimeout);
                }
            }
        }, 300);
    }
    
    hideAll() {
        [...this.notifications].forEach(notification => {
            this.hide(notification);
        });
    }
    
    success(message) {
        this.show(message, 'success');
    }
    
    error(message) {
        this.show(message, 'error');
    }
    
    warning(message) {
        this.show(message, 'warning');
    }
    
    info(message) {
        this.show(message, 'info');
    }
}

export { NotificationManager };