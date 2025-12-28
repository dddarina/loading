export function createArticleHTML(article) {
    return `
        <article class="article-full" data-id="${article.id}">
            <header class="article-header">
                <div class="article-meta">
                    <span class="article-tag">${article.tag}</span>
                    <span class="article-date">${article.date}</span>
                    <span class="article-read-time">${article.readTime}</span>
                </div>
                <h1 class="article-title-full">${article.title}</h1>
                <p class="article-author">Автор: ${article.author}</p>
            </header>
            
            <div class="article-image-full">
                <img src="${article.image}" alt="${article.title}" class="article-image" loading="lazy">
            </div>
            
            <div class="article-content-full">
                <p class="article-excerpt-full">${article.excerpt}</p>
                <div class="article-text">
                    ${article.content.split('\n').map(paragraph => 
                        `<p>${paragraph}</p>`
                    ).join('')}
                </div>
            </div>
            
            <footer class="article-footer">
                <button class="btn btn-secondary share-article" data-id="${article.id}">
                    <i class="fas fa-share-alt"></i> Поделиться
                </button>
                <button class="btn btn-primary save-article" data-id="${article.id}">
                    <i class="fas fa-bookmark"></i> Сохранить
                </button>
            </footer>
        </article>
    `;
}

export function createArticleCard(article) {
    return `
        <div class="article-card" data-id="${article.id}">
            <div class="article-image-container">
                <img src="${article.image}" alt="${article.title}" class="article-image" loading="lazy">
                <span class="article-tag-card">${article.tag}</span>
            </div>
            <div class="article-card-content">
                <h3 class="article-card-title">${article.title}</h3>
                <p class="article-card-excerpt">${article.excerpt}</p>
                <div class="article-card-meta">
                    <span class="article-card-date">
                        <i class="far fa-calendar"></i> ${article.date}
                    </span>
                    <span class="article-card-read-time">
                        <i class="far fa-clock"></i> ${article.readTime}
                    </span>
                </div>
                <button class="btn btn-outline read-more-btn" data-id="${article.id}">
                    Читать рецепт
                </button>
            </div>
        </div>
    `;
}

export function createSkeletonArticles(count = 3) {
    return `
        <div class="skeleton-articles">
            ${Array(count).fill().map(() => `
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
}

export function createArticlesGrid(articles) {
    return `
        <div class="articles-grid">
            ${articles.map(article => createArticleCard(article)).join('')}
        </div>
    `;
}