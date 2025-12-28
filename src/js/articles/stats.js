const VIEWS_KEY = 'articleViews';
const FAVORITES_KEY = 'favoriteArticles';

export function incrementArticleView(articleId) {
    try {
        const views = JSON.parse(localStorage.getItem(VIEWS_KEY) || '{}');
        views[articleId] = (views[articleId] || 0) + 1;
        localStorage.setItem(VIEWS_KEY, JSON.stringify(views));
        return true;
    } catch (error) {
        console.error('Ошибка при увеличении счетчика просмотров:', error);
        return false;
    }
}

export function getArticleViews(articleId) {
    try {
        const views = JSON.parse(localStorage.getItem(VIEWS_KEY) || '{}');
        return views[articleId] || 0;
    } catch (error) {
        console.error('Ошибка получения просмотров:', error);
        return 0;
    }
}

export function addToFavorites(articleId) {
    try {
        const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
        if (!favorites.includes(articleId)) {
            favorites.push(articleId);
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        }
        return true;
    } catch (error) {
        console.error('Ошибка добавления в избранное:', error);
        return false;
    }
}

export function removeFromFavorites(articleId) {
    try {
        const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
        const newFavorites = favorites.filter(id => id !== articleId);
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
        return true;
    } catch (error) {
        console.error('Ошибка удаления из избранного:', error);
        return false;
    }
}

export function isFavorite(articleId) {
    try {
        const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
        return favorites.includes(articleId);
    } catch (error) {
        console.error('Ошибка проверки избранного:', error);
        return false;
    }
}

export function getFavoriteArticles(articlesData) {
    try {
        const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
        return articlesData.filter(article => favorites.includes(article.id));
    } catch (error) {
        console.error('Ошибка получения избранных:', error);
        return [];
    }
}

export function clearStats() {
    try {
        localStorage.removeItem(VIEWS_KEY);
        localStorage.removeItem(FAVORITES_KEY);
        return true;
    } catch (error) {
        console.error('Ошибка очистки статистики:', error);
        return false;
    }
}