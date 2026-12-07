document.addEventListener('DOMContentLoaded', function() {
    const favoritesGrid = document.getElementById('favorites-grid');
    const emptyState = document.getElementById('empty-state');
    const searchInput = document.querySelector('.poisk-katalog');

    if (!favoritesGrid || !emptyState) return;

    function smartSearch(query, text) {
        const q = query.toLowerCase().trim();
        const t = text.toLowerCase().trim();
        if (!q) return true; 
        if (t.includes(q)) return true;
        const queryWords = q.split(/\s+/);
        const targetWords = t.split(/\s+/);
        return queryWords.some(qWord => {
            if (qWord.length < 2) return false; 
            return targetWords.some(tWord => {
                if (qWord.length <= 3) return tWord.includes(qWord);
                if (tWord.startsWith(qWord.substring(0, 3)) || qWord.startsWith(tWord.substring(0, 3))) return true;
                return tWord.includes(qWord) || qWord.includes(tWord);
            });
        });
    }

    function getFavorites() {
        const favs = localStorage.getItem('aroma_favorites');
        return favs ? JSON.parse(favs) : [];
    }

    function renderFavorites() {
        const favorites = getFavorites();
        const query = searchInput ? searchInput.value : ''; 
        favoritesGrid.innerHTML = '';

        if (favorites.length === 0) {
            emptyState.style.display = 'flex';
            favoritesGrid.style.display = 'none';
            emptyState.innerHTML = `
                <div class="empty-heart-icon">♡</div>
                <p>Здесь появятся сохраненные ароматы.</p>
            `;
            return;
        }

        let foundCount = 0;

        favorites.forEach(name => {
            const data = perfumesDB[name]; 
            if (!data) return; 

            const matchName = smartSearch(query, name);
            const matchBrand = smartSearch(query, data.brand);

            if (matchName || matchBrand) {
                foundCount++;
                const card = document.createElement('div');
                card.className = 'kartochka-katalog';
                const link = `../product/product.html?name=${encodeURIComponent(name)}&brand=${encodeURIComponent(data.brand)}&img=${encodeURIComponent(data.img)}`;

                card.innerHTML = `
                    <div class="card-heart" data-name="${name}" title="Удалить из избранного">♥</div>
                    <div class="kartinka-katalog">
                        <img src="${data.img}" alt="${name}">
                    </div>
                    <h3>${name.toUpperCase()}</h3>
                    <p class="brend">${data.brand}</p>
                    <a href="${link}" class="knopka-prozrachnaya">Подробнее</a>
                `;

                favoritesGrid.appendChild(card);
            }
        });

        if (foundCount === 0) {
            emptyState.style.display = 'flex';
            emptyState.innerHTML = `
                <div class="empty-heart-icon">♡</div>
                <p>По запросу «${query}» ничего не найдено.</p>
            `;
            favoritesGrid.style.display = 'none';
        } else {
            emptyState.style.display = 'none';
            favoritesGrid.style.display = 'grid';
        }

        const hearts = favoritesGrid.querySelectorAll('.card-heart');
        hearts.forEach(heart => {
            heart.addEventListener('click', function(e) {
                e.preventDefault(); 
                const name = this.getAttribute('data-name');
                removeFromFavorites(name);
            });
        });
    }

    function removeFromFavorites(name) {
        let favorites = getFavorites();
        favorites = favorites.filter(item => item !== name); 
        localStorage.setItem('aroma_favorites', JSON.stringify(favorites));
        renderFavorites(); 
    }

    if (searchInput) {
        searchInput.addEventListener('input', renderFavorites);
    }

    renderFavorites();
});