document.addEventListener('DOMContentLoaded', function() {
    // загрузилась ли база из db
    if (typeof perfumesDB === 'undefined') {
        alert("Ошибка: База данных не загружена! Проверьте путь к db.js в product.html");
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const name = urlParams.get('name') || 'Неизвестный аромат';
    const imgPath = urlParams.get('img') || '../photo/popular/Sauvage Elixir.webp'; 

    let perfumeData = perfumesDB[name];
    if (!perfumeData) {
        perfumeData = {
            brand: urlParams.get('brand') || 'Бренд', year: "Год не указан", gender: "Не указан", family: "Не указано",
            topNotes: "Нет данных", middleNotes: "Нет данных", baseNotes: "Нет данных", all_notes: "Нет данных",
            description: "Информация об этом аромате пока не добавлена."
        };
    }

    // Подставляем данные
    document.getElementById('product-title').textContent = name.toUpperCase();
    document.getElementById('product-brand').textContent = perfumeData.brand.toUpperCase();
    document.getElementById('product-img').src = imgPath;
    
    document.getElementById('bg-image').style.backgroundImage = `url('image 4.webp')`;

    document.getElementById('product-year').textContent = perfumeData.year;
    document.getElementById('product-gender').textContent = perfumeData.gender;
    document.getElementById('product-family').textContent = perfumeData.family;

    document.getElementById('notes-top').textContent = perfumeData.topNotes;
    document.getElementById('notes-middle').textContent = perfumeData.middleNotes;
    document.getElementById('notes-base').textContent = perfumeData.baseNotes;
    document.getElementById('product-desc').textContent = perfumeData.description;
    document.title = `${name} — Aroma Gallery`;

    // Лайки
    const likeBtn = document.getElementById('like-btn');
    const dislikeBtn = document.getElementById('dislike-btn');
    const likeCount = document.getElementById('like-count');
    const dislikeCount = document.getElementById('dislike-count');

    const storageKey = 'aroma_rating_' + name.replace(/\s+/g, '_').toLowerCase();
    let savedRating = localStorage.getItem(storageKey) || '0';

    function updateUI() {
        likeBtn.classList.remove('active');
        dislikeBtn.classList.remove('active');
        if (savedRating === '1') {
            likeBtn.classList.add('active');
            likeCount.textContent = '1';
            dislikeCount.textContent = '0';
        } else if (savedRating === '-1') {
            dislikeBtn.classList.add('active');
            likeCount.textContent = '0';
            dislikeCount.textContent = '1';
        } else {
            likeCount.textContent = '0';
            dislikeCount.textContent = '0';
        }
    }

    likeBtn.addEventListener('click', function() {
        savedRating = (savedRating === '1') ? '0' : '1';
        localStorage.setItem(storageKey, savedRating);
        updateUI();
    });

    dislikeBtn.addEventListener('click', function() {
        savedRating = (savedRating === '-1') ? '0' : '-1';
        localStorage.setItem(storageKey, savedRating);
        updateUI();
    });

    // Избранное
    const heartIcon = document.querySelector('.heart-icon');
    if (heartIcon) {
        let currentFavs = JSON.parse(localStorage.getItem('aroma_favorites')) || [];
        if (currentFavs.includes(name)) {
            heartIcon.innerHTML = '♥';
            heartIcon.style.color = '#E8DCCF';
        }

        heartIcon.addEventListener('click', function() {
            let favs = JSON.parse(localStorage.getItem('aroma_favorites')) || [];
            if (favs.includes(name)) {
                favs = favs.filter(item => item !== name);
                this.innerHTML = '♡';
                this.style.color = '#B08D57';
            } else {
                favs.push(name);
                this.innerHTML = '♥';
                this.style.color = '#E8DCCF';
            }
            localStorage.setItem('aroma_favorites', JSON.stringify(favs));
        });
    }

    updateUI();
});