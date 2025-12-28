const CACHE_KEY = 'cachedArticles';
const TIMESTAMP_KEY = 'cacheTimestamp';
const MAX_AGE = 7 * 24 * 60 * 60 * 1000; 

export function cacheArticles(articles) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(articles));
        localStorage.setItem(TIMESTAMP_KEY, Date.now().toString());
        return true;
    } catch (error) {
        console.error('Ошибка кэширования статей:', error);
        return false;
    }
}

export function getCachedArticles() {
    try {
        const cachedData = localStorage.getItem(CACHE_KEY);
        const timestamp = localStorage.getItem(TIMESTAMP_KEY);
        
        if (!cachedData) {
            return [];
        }
        
        const cacheAge = Date.now() - parseInt(timestamp);
        
        if (cacheAge > MAX_AGE) {
            console.log('Кэшированные данные устарели');
            clearCache();
            return [];
        }
        
        return JSON.parse(cachedData);
    } catch (error) {
        console.error('Ошибка получения кэшированных статей:', error);
        return [];
    }
}

export function hasFreshCache() {
    return getCachedArticles().length > 0;
}

export function clearCache() {
    try {
        localStorage.removeItem(CACHE_KEY);
        localStorage.removeItem(TIMESTAMP_KEY);
        return true;
    } catch (error) {
        console.error('Ошибка очистки кэша:', error);
        return false;
    }
}

export function getCacheAge() {
    try {
        const timestamp = localStorage.getItem(TIMESTAMP_KEY);
        if (!timestamp) return null;
        return Date.now() - parseInt(timestamp);
    } catch (error) {
        console.error('Ошибка получения возраста кэша:', error);
        return null;
    }
}

export function formatCacheAge() {
    const age = getCacheAge();
    if (!age) return 'Нет кэша';
    
    const minutes = Math.floor(age / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days} дней назад`;
    if (hours > 0) return `${hours} часов назад`;
    return `${minutes} минут назад`;
}