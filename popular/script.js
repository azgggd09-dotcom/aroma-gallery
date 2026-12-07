document.addEventListener('DOMContentLoaded', function() {
    
    // фильтр по бренду
    const filterLinks = document.querySelectorAll('.select-list a');
    const selectTitle = document.querySelector('.select-title');
    const selectCheckbox = document.getElementById('dropdown');
    
    // поиск строка
    const searchInput = document.querySelector('.poisk-katalog');
    
    const cards = document.querySelectorAll('.kartochka-katalog');

    // если карточек нет, скрипт останавливается
    if (cards.length === 0) return;


    // поиск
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
                // Если слово короткое (до 3 букв) — ищем точное вхождение
                if (qWord.length <= 3) return tWord.includes(qWord);
                
                // Если длинное — проверяем, совпадают ли первые 3 буквы (защита от опечаток)
                if (tWord.startsWith(qWord.substring(0, 3)) || qWord.startsWith(tWord.substring(0, 3))) return true;

                return tWord.includes(qWord) || qWord.includes(tWord);
            });
        });
    }


    // поиск по тексту
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchValue = this.value;

            cards.forEach(card => {
                const titleElement = card.querySelector('h3');
                const title = titleElement ? titleElement.textContent : '';
                const brand = card.getAttribute('data-brand') || '';
                
                // по названию аромата или по бренду
                if (smartSearch(searchValue, title) || smartSearch(searchValue, brand)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // ввод текста сбрасываеет фильтр по бренду на "Все"
            if (selectCheckbox) selectCheckbox.checked = false;
            if (selectTitle) selectTitle.innerHTML = 'Поиск по бренду ▼';
        });
    }


    // фильтр по бренду
    if (filterLinks.length > 0 && selectCheckbox) {
        filterLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault(); // отмена переход по ссылке
                
                // получаем значение бренда
                const filterValue = this.getAttribute('data-filter');
                
                // меняем текст на кнопке
                if (filterValue === 'all') {
                    selectTitle.innerHTML = 'Поиск по бренду ▼';
                } else {
                    selectTitle.innerHTML = this.textContent + ' ▼';
                }

                // закрываем выпадающий список
                selectCheckbox.checked = false;
                
                // очищаем строку поиска, чтобы фильтр по бренду работал корректно
                if (searchInput) searchInput.value = '';

                // фильтруем карточки
                cards.forEach(card => {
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
});