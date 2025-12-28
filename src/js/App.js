import { getLatestArticles } from './articles/index.js';
import { NotificationManager } from './NotificationManager.js';
import { ThemeManager } from './ThemeManager.js';

class App {
    constructor() {
        this.loadingOverlay = document.getElementById('loading-overlay');
        this.errorOverlay = document.getElementById('error-overlay');
        this.appContent = document.getElementById('app-content');
        this.articlesContainer = document.getElementById('articles-container');
        this.retryBtn = document.getElementById('retry-btn');
        this.offlineBtn = document.getElementById('offline-btn');
        this.refreshBtn = document.getElementById('refresh-btn');
        this.connectionStatus = document.getElementById('connection-status');

        this.notificationManager = new NotificationManager();
        this.themeManager = new ThemeManager();

        this.state = {
            isOnline: navigator.onLine,
            articles: [],
            isLoading: true,
            hasError: false
        };

        this.init();
    }

    async init() {
        this.themeManager.init();
        this.loadManifest();

        await this.registerServiceWorker();

        this.setupEventListeners();
        this.updateConnectionStatus();
        this.showSkeletonArticles();
        this.loadArticles();
    }

    loadManifest() {
        const link = document.createElement('link');
        link.rel = 'manifest';
        link.href = '/manifest.json';
        document.head.append(link);
    }

    async registerServiceWorker() {
        if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
            try {
                const swPath = process.env.NODE_ENV === 'production' ? '/service-worker.js' : '/sw.js';

                const registration = await navigator.serviceWorker.register(swPath, {
                    scope: '/'
                });


                const appStatus = document.getElementById('app-status');
                if (appStatus) {
                    appStatus.textContent = 'Приложение установлено';
                }

                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;

                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            this.notificationManager.show(
                                'Доступно обновление приложения!',
                                'info'
                            );
                        }
                    });
                });

            } catch (error) {
                console.warn('Service Worker не зарегистрирован:', error.message);

                const appStatus = document.getElementById('app-status');
                if (appStatus) {
                    appStatus.textContent = 'Приложение готово (SW отключен)';
                }
            }
        } else {
            console.log('Service Worker не поддерживается');
            const appStatus = document.getElementById('app-status');
            if (appStatus) {
                appStatus.textContent = 'Приложение готово';
            }
        }
    }

    setupEventListeners() {
        this.retryBtn.addEventListener('click', () => {
            this.hideError();
            this.loadArticles();
        });

        this.offlineBtn.addEventListener('click', () => {
            this.hideError();
            this.showOfflineContent();
        });

        this.refreshBtn.addEventListener('click', () => {
            this.loadArticles();
        });

        window.addEventListener('online', () => {
            this.state.isOnline = true;
            this.updateConnectionStatus();

            if (this.state.hasError) {
                setTimeout(() => {
                    this.loadArticles();
                }, 1000);
            }
        });

        window.addEventListener('offline', () => {
            this.state.isOnline = false;
            this.updateConnectionStatus();
        });
    }

    updateConnectionStatus() {
        if (this.state.isOnline) {
            this.connectionStatus.innerHTML = '<i class="fas fa-wifi"></i><span>Онлайн</span>';
            this.connectionStatus.classList.remove('offline');
        } else {
            this.connectionStatus.innerHTML = '<i class="fas fa-wifi-slash"></i><span>Офлайн</span>';
            this.connectionStatus.classList.add('offline');
        }
    }

    showLoading() {
        this.state.isLoading = true;
        this.loadingOverlay.classList.add('active');
    }

    hideLoading() {
        this.state.isLoading = false;
        this.loadingOverlay.classList.remove('active');
    }

    showError() {
        this.state.hasError = true;
        this.errorOverlay.classList.add('active');
    }

    hideError() {
        this.state.hasError = false;
        this.errorOverlay.classList.remove('active');
    }

showContent() {
    this.appContent.classList.remove('hidden');
    this.appContent.style.display = 'block';
    this.appContent.style.visibility = 'visible';
    this.appContent.style.opacity = '1';
}

    showSkeletonArticles() {
        const skeletonHTML = `
        <div class="skeleton-articles">
            ${Array(3).fill().map(() => `
                <div class="skeleton-article">
                    <div class="skeleton-image"></div>
                    <div class="skeleton-content">
                        <div class="skeleton-title"></div>
                        <div class="skeleton-title-short"></div>
                        <div class="skeleton-text"></div>
                        <div class="skeleton-text"></div>
                        <div class="skeleton-text"></div>
                        <div class="skeleton-meta">
                            <div class="skeleton-tag"></div>
                            <div class="skeleton-date"></div>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

        this.articlesContainer.innerHTML = skeletonHTML;

        this.articlesContainer.style.display = 'block';
        this.articlesContainer.style.visibility = 'visible';
        this.articlesContainer.style.opacity = '1';

        this.showContent();
    }

    async loadArticles() {
        this.hideLoading();
        this.hideError();
        this.showSkeletonArticles();

        try {
            await this.delay(2000);

            let articles;

            if (this.state.isOnline) {
                this.showLoading();
                articles = await this.fetchArticles();
                this.cacheArticles(articles);
                this.hideLoading();
            } else {
                articles = await this.getCachedArticles();

                if (articles.length === 0) {
                    throw new Error('Нет кэшированных данных');
                }
            }

            this.state.articles = articles;
            this.displayArticles();

        } catch (error) {
            console.error('Ошибка загрузки статей:', error);

            try {
                const cachedArticles = await this.getCachedArticles();

                if (cachedArticles.length > 0) {
                    this.state.articles = cachedArticles;
                    this.displayArticles();
                    this.notificationManager.show('Загружены кэшированные данные', 'info');
                } else {
                    throw new Error('Нет доступных данных');
                }
            } catch (cacheError) {
                this.showError();
            }
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async fetchArticles() {
        await this.delay(1500);
        return getLatestArticles();
    }

    cacheArticles(articles) {
        try {
            localStorage.setItem('cachedArticles', JSON.stringify(articles));
            localStorage.setItem('cacheTimestamp', Date.now().toString());
        } catch (error) {
            console.error('Ошибка кэширования статей:', error);
        }
    }

    getCachedArticles() {
        try {
            const cachedData = localStorage.getItem('cachedArticles');
            const timestamp = localStorage.getItem('cacheTimestamp');

            if (!cachedData) {
                return [];
            }

            const cacheAge = Date.now() - parseInt(timestamp);
            const maxAge = 7 * 24 * 60 * 60 * 1000;

            if (cacheAge > maxAge) {
                console.log('Кэшированные данные устарели');
                return [];
            }

            return JSON.parse(cachedData);
        } catch (error) {
            console.error('Ошибка получения кэшированных статей:', error);
            return [];
        }
    }

    displayArticles() {
        const articlesGrid = document.createElement('div');
        articlesGrid.className = 'articles-grid';

        this.state.articles.forEach(article => {
            const articleCard = this.createArticleCard(article);
            articlesGrid.append(articleCard);
        });

        this.articlesContainer.innerHTML = '';
        this.articlesContainer.append(articlesGrid);
    }

    createArticleCard(article) {
        const card = document.createElement('div');
        card.className = 'article-card';

        card.innerHTML = `
            <img src="${article.image}" alt="${article.title}" class="article-image">
            <div class="article-content">
                <h3 class="article-title">${article.title}</h3>
                <p class="article-excerpt">${article.excerpt}</p>
                <div class="article-meta">
                    <span class="article-tag">${article.tag}</span>
                    <span class="article-date">${article.date}</span>
                </div>
            </div>
        `;

        return card;
    }

    showOfflineContent() {
        const cachedArticles = this.getCachedArticles();

        if (cachedArticles.length > 0) {
            this.state.articles = cachedArticles;
            this.displayArticles();
            this.showContent();
            this.hideLoading();
            this.notificationManager.show('Работаем в офлайн-режиме', 'info');
        } else {
            this.showError();
        }
    }
}

export default App;