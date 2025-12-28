class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.state = {
            isDarkTheme: this.getInitialTheme()
        };

        this.hasToggle = !!this.themeToggle;
    }

    getInitialTheme() {
        const savedTheme = localStorage.getItem('darkTheme');
        if (savedTheme !== null) {
            return savedTheme === 'true';
        }

        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return true;
        }

        return false;
    }

    init() {
        this.setTheme(this.state.isDarkTheme);

        if (this.hasToggle) {
            this.setupEventListeners();
        } else {
            console.warn('Theme toggle element not found');
        }

        this.setupMediaQueryListener();
    }

    setupEventListeners() {
        if (!this.hasToggle) return;

        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });

        this.updateAccessibility();
    }

    setupMediaQueryListener() {
        if (!window.matchMedia) return;

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener('change', (e) => {
                if (!this.hasUserPreference()) {
                    this.setTheme(e.matches);
                }
            });
        }
    }

    hasUserPreference() {
        return localStorage.getItem('darkTheme') !== null;
    }

    setTheme(isDark) {
        this.state.isDarkTheme = isDark;

        if (isDark) {
            document.body.classList.add('dark-theme');
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.body.classList.remove('dark-theme');
            document.documentElement.setAttribute('data-theme', 'light');
        }

        if (this.hasToggle) {
            this.updateToggleIcon();
        }

        if (this.hasUserPreference() || isDark !== this.getSystemTheme()) {
            localStorage.setItem('darkTheme', isDark);
        }

        this.dispatchThemeChangeEvent();
    }

    getSystemTheme() {
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    updateToggleIcon() {
        if (!this.hasToggle) return;

        const icon = document.createElement('i');
        icon.className = this.state.isDarkTheme ? 'fas fa-sun' : 'fas fa-moon';

        this.themeToggle.textContent = '';
        this.themeToggle.append(icon);

        const label = this.state.isDarkTheme ? 'Переключить на светлую тему' : 'Переключить на темную тему';
        this.themeToggle.setAttribute('aria-label', label);
        this.themeToggle.title = label;
    }

    updateAccessibility() {
        if (!this.hasToggle) return;

        this.themeToggle.setAttribute('role', 'button');
        this.themeToggle.setAttribute('tabindex', '0');
        this.themeToggle.setAttribute('aria-pressed', this.state.isDarkTheme);
    }

    toggleTheme() {
        this.setTheme(!this.state.isDarkTheme);

        if (!this.hasUserPreference()) {
            localStorage.setItem('darkTheme', this.state.isDarkTheme);
        }
    }

    getCurrentTheme() {
        return this.state.isDarkTheme ? 'dark' : 'light';
    }

    dispatchThemeChangeEvent() {
        const event = new CustomEvent('themechange', {
            detail: { theme: this.getCurrentTheme() }
        });
        document.dispatchEvent(event);
    }

    resetToSystemTheme() {
        localStorage.removeItem('darkTheme');
        this.setTheme(this.getSystemTheme());
    }
}

export { ThemeManager };