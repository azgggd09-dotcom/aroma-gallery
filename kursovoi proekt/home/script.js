document.addEventListener('DOMContentLoaded', function() {
    
    // умный поиск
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

    // поиск по всем ароматам
    const mainSearchInput = document.querySelector('.poisk-input');
    const mainBody = document.querySelector('main');
    
    // создаем контейнер для результатов поиска
    const searchResultsDiv = document.createElement('div');
    searchResultsDiv.id = 'search-results';
    searchResultsDiv.className = 'container';
    searchResultsDiv.innerHTML = '<div class="search-grid"></div>';
    mainBody.appendChild(searchResultsDiv);
    const searchGrid = searchResultsDiv.querySelector('.search-grid');

    // берем карточки из банка 
    const allMainCards = document.querySelectorAll('#hidden-cards .kartochka');

    if (mainSearchInput && searchResultsDiv) {
        const performMainSearch = () => {
            const query = mainSearchInput.value.trim();
            searchGrid.innerHTML = ''; // Очищаем сетку
            
            if (query === '') {
                mainBody.classList.remove('searching');
                searchResultsDiv.style.display = 'none';
                return;
            }

            mainBody.classList.add('searching');
            searchResultsDiv.style.display = 'block';
            
            let found = false;
            
            allMainCards.forEach(card => {
                const title = card.querySelector('h3').textContent;
                const brand = card.querySelector('.brend').textContent;
                
                if (smartSearch(query, title) || smartSearch(query, brand)) {
                    // КЛОНИРУЕМ карточку из банка в сетку поиска
                    const clone = card.cloneNode(true);
                    clone.style.display = 'flex'; 
                    searchGrid.appendChild(clone);
                    found = true;
                }
            });

            if (!found) {
                searchGrid.innerHTML = '<p style="text-align:center; width:100%; color:#B08D57;">Ничего не найдено</p>';
            }
        };

        mainSearchInput.addEventListener('input', performMainSearch);
        
        const mainSearchBtn = document.querySelector('.poisk-btn');
        if (mainSearchBtn) {
            mainSearchBtn.addEventListener('click', function(e) {
                e.preventDefault();
                performMainSearch();
            });
        }
    }

    // поиск и фильтр в новинках и популярных
    const catalogSearchInput = document.querySelector('.poisk-katalog');
    const catalogCards = document.querySelectorAll('.kartochka-katalog');
    const filterLinks = document.querySelectorAll('.select-list a');
    const selectTitle = document.querySelector('.select-title');
    const selectCheckbox = document.getElementById('dropdown');

    if (catalogCards.length > 0 && catalogSearchInput) {
        catalogSearchInput.addEventListener('input', function() {
            const query = this.value.trim();
            
            catalogCards.forEach(card => {
                const title = card.querySelector('h3').textContent;
                const brand = card.getAttribute('data-brand');
                
                if (smartSearch(query, title) || smartSearch(query, brand)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
            
            if (selectCheckbox) selectCheckbox.checked = false;
            if (selectTitle) selectTitle.innerHTML = 'Поиск по бренду ▼';
        });

        if (filterLinks.length > 0 && selectCheckbox) {
            filterLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const filterValue = this.getAttribute('data-filter');
                    
                    if (filterValue === 'all') {
                        selectTitle.innerHTML = 'Поиск по бренду ▼';
                    } else {
                        selectTitle.innerHTML = this.textContent + ' ▼';
                    }

                    selectCheckbox.checked = false;
                    if (catalogSearchInput) catalogSearchInput.value = '';

                    catalogCards.forEach(card => {
                        const brand = card.getAttribute('data-brand');
                        if (filterValue === 'all' || brand === filterValue) {
                            card.style.display = 'flex'; 
                        } else {
                            card.style.display = 'none'; 
                        }
                    });
                });
            });
        }
    }

    // стрелки карусели
    const carousels = document.querySelectorAll('.karusel');
    carousels.forEach(carousel => {
        const lenta = carousel.querySelector('.lenta');
        const leftBtn = carousel.querySelector('.strelka-left');
        const rightBtn = carousel.querySelector('.strelka-right');
        const scrollAmount = 280; 

        if (rightBtn && lenta) {
            rightBtn.addEventListener('click', () => {
                lenta.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            });
        }
        if (leftBtn && lenta) {
            leftBtn.addEventListener('click', () => {
                lenta.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            });
        }
    });

});