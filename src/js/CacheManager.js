class CacheManager {
    constructor() {
        this.CACHE_KEY = 'cachedArticles';
        this.TIMESTAMP_KEY = 'cacheTimestamp';
        this.MAX_AGE = 7 * 24 * 60 * 60 * 1000; 
    }
    
    save(articles) {
        try {
            localStorage.setItem(this.CACHE_KEY, JSON.stringify(articles));
            localStorage.setItem(this.TIMESTAMP_KEY, Date.now().toString());
            return true;
        } catch (error) {
            console.error('Ошибка сохранения в кэш:', error);
            return false;
        }
    }
    
    load() {
        try {
            const cachedData = localStorage.getItem(this.CACHE_KEY);
            const timestamp = localStorage.getItem(this.TIMESTAMP_KEY);
            
            if (!cachedData || !timestamp) {
                return [];
            }
            
            const cacheAge = Date.now() - parseInt(timestamp);
            
            if (cacheAge > this.MAX_AGE) {
                console.log('Кэшированные данные устарели');
                this.clear();
                return [];
            }
            
            return JSON.parse(cachedData);
        } catch (error) {
            console.error('Ошибка загрузки из кэша:', error);
            return [];
        }
    }
    
    hasFreshCache() {
        try {
            const cachedData = localStorage.getItem(this.CACHE_KEY);
            const timestamp = localStorage.getItem(this.TIMESTAMP_KEY);
            
            if (!cachedData || !timestamp) {
                return false;
            }
            
            const cacheAge = Date.now() - parseInt(timestamp);
            return cacheAge <= this.MAX_AGE;
        } catch (error) {
            console.error('Ошибка проверки кэша:', error);
            return false;
        }
    }
    
    hasAnyCache() {
        try {
            const cachedData = localStorage.getItem(this.CACHE_KEY);
            return cachedData !== null;
        } catch (error) {
            console.error('Ошибка проверки кэша:', error);
            return false;
        }
    }
    
    clear() {
        try {
            localStorage.removeItem(this.CACHE_KEY);
            localStorage.removeItem(this.TIMESTAMP_KEY);
            return true;
        } catch (error) {
            console.error('Ошибка очистки кэша:', error);
            return false;
        }
    }
    
    getCacheAge() {
        try {
            const timestamp = localStorage.getItem(this.TIMESTAMP_KEY);
            if (!timestamp) return null;
            return Date.now() - parseInt(timestamp);
        } catch (error) {
            console.error('Ошибка получения возраста кэша:', error);
            return null;
        }
    }
    
    getCacheInfo() {
        try {
            const cachedData = localStorage.getItem(this.CACHE_KEY);
            const timestamp = localStorage.getItem(this.TIMESTAMP_KEY);
            
            if (!cachedData || !timestamp) {
                return { exists: false };
            }
            
            const cacheAge = Date.now() - parseInt(timestamp);
            const isFresh = cacheAge <= this.MAX_AGE;
            const data = JSON.parse(cachedData);
            
            return {
                exists: true,
                isFresh: isFresh,
                age: cacheAge,
                maxAge: this.MAX_AGE,
                itemCount: data.length,
                timestamp: parseInt(timestamp)
            };
        } catch (error) {
            console.error('Ошибка получения информации о кэше:', error);
            return { exists: false };
        }
    }
}

export { CacheManager };