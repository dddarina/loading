import { articlesData } from './data.js';

export function getArticleById(id) {
    return articlesData.find(article => article.id === id);
}

export function getArticlesByTag(tag) {
    if (!tag) return articlesData;
    return articlesData.filter(article => article.tag === tag);
}

export function getLatestArticles(limit = 6) {
    return [...articlesData]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, limit);
}

export function searchArticles(query) {
    if (!query.trim()) return articlesData;
    
    const lowerQuery = query.toLowerCase();
    return articlesData.filter(article => 
        article.title.toLowerCase().includes(lowerQuery) ||
        article.excerpt.toLowerCase().includes(lowerQuery) ||
        article.content.toLowerCase().includes(lowerQuery) ||
        article.tag.toLowerCase().includes(lowerQuery)
    );
}

export function getAllTags() {
    const tags = articlesData.map(article => article.tag);
    return [...new Set(tags)];
}

export function getPopularArticles(limit = 3) {
    const views = JSON.parse(localStorage.getItem('articleViews') || '{}');
    
    return [...articlesData]
        .sort((a, b) => {
            const viewsA = views[a.id] || 0;
            const viewsB = views[b.id] || 0;
            return viewsB - viewsA;
        })
        .slice(0, limit);
}