import { articlesData } from './data.js';

export function fetchArticlesWithDelay(delay = 2000) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([...articlesData]);
        }, delay);
    });
}

export function fetchArticleById(id, delay = 1000) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const article = articlesData.find(a => a.id === id);
            if (article) {
                resolve(article);
            } else {
                reject(new Error('Статья не найдена'));
            }
        }, delay);
    });
}

export function searchArticlesAPI(query, delay = 1500) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const results = articlesData.filter(article => 
                article.title.toLowerCase().includes(query.toLowerCase()) ||
                article.tag.toLowerCase().includes(query.toLowerCase())
            );
            resolve(results);
        }, delay);
    });
}

export function fetchPopularArticles(delay = 1200) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const shuffled = [...articlesData].sort(() => 0.5 - Math.random());
            resolve(shuffled.slice(0, 4));
        }, delay);
    });
}

export function checkAPIHealth() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                status: 'ok',
                timestamp: new Date().toISOString(),
                message: 'API работает'
            });
        }, 500);
    });
}