// DIETYUKWEB/.script/log_kalori.js - LOGIKA PENCATATAN KALORI

document.addEventListener('DOMContentLoaded', () => {
    const foodLogForm = document.getElementById('foodLogForm');
    const foodLogList = document.getElementById('foodLogList');
    const caloriesRemainingElement = document.getElementById('caloriesRemaining');
    const consumedCalorieElement = document.getElementById('consumedCalorie');
    const ringProgress = document.getElementById('ringProgress');
    const targetCalorie = 1800; // Asumsi Target Kalori (Ganti dengan data TDEE asli)

    let totalCaloriesConsumed = 0;
    const circumference = 2 * Math.PI * 54; // 2 * PI * r (r=54)

    // Set Lingkaran Progress Awal
    ringProgress.style.strokeDasharray = `${circumference} ${circumference}`;

    // ----------------------------------------------------
    // 1. FUNGSI UTAMA: UPDATE RINGKASAN KALORI
    // ----------------------------------------------------
    const updateSummary = () => {
        const consumed = totalCaloriesConsumed;
        const remaining = targetCalorie - consumed;

        // Update Teks
        consumedCalorieElement.textContent = `${consumed} kkal`;
        caloriesRemainingElement.textContent = remaining > 0 ? remaining : 0;
        
        // Hitung Persentase dan Lingkaran SVG
        const percentage = Math.min(100, (consumed / targetCalorie) * 100);
        const offset = circumference - (percentage / 100) * circumference;
        
        // Update SVG (Progres mengisi dari bawah ke atas)
        ringProgress.style.strokeDashoffset = offset;

        // Ganti warna jika melebihi target
        if (remaining < 0) {
            caloriesRemainingElement.style.color = 'var(--color-danger)';
            ringProgress.style.stroke = 'var(--color-danger)';
        } else {
            caloriesRemainingElement.style.color = 'var(--color-dark-matcha)';
            ringProgress.style.stroke = 'var(--color-matcha)';
        }
    };

    // ----------------------------------------------------
    // 2. LOGIKA TAMBAH MAKANAN
    // ----------------------------------------------------
    const addFoodItem = (name, meal, calories) => {
        const listItem = document.createElement('li');
        listItem.classList.add('food-item');
        listItem.setAttribute('data-calorie', calories);

        listItem.innerHTML = `
            <span class="food-meal-tag">${meal}</span>
            <span class="food-name">${name}</span>
            <span class="food-calorie">${calories} kkal</span>
            <button class="btn-delete"><i class="fas fa-times"></i></button>
        `;

        // Tambahkan event listener untuk tombol hapus
        listItem.querySelector('.btn-delete').addEventListener('click', () => {
            removeFoodItem(listItem, calories);
        });

        foodLogList.appendChild(listItem);
        totalCaloriesConsumed += calories;
        updateSummary();
    };

    // ----------------------------------------------------
    // 3. LOGIKA HAPUS MAKANAN
    // ----------------------------------------------------
    const removeFoodItem = (itemElement, calories) => {
        itemElement.remove();
        totalCaloriesConsumed -= calories;
        updateSummary();
    };

    // ----------------------------------------------------
    // 4. EVENT LISTENER FORM
    // ----------------------------------------------------
    foodLogForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('foodName').value;
        const calories = parseInt(document.getElementById('calorieValue').value);
        const meal = document.getElementById('foodMeal').value;

        if (name && calories > 0) {
            addFoodItem(name, meal, calories);
            
            // Reset form
            foodLogForm.reset();
        } else {
            alert('Mohon isi nama makanan dan kalori yang valid.');
        }
    });

    // ----------------------------------------------------
    // 5. INISIALISASI (Hitung ulang log awal)
    // ----------------------------------------------------
    const initializeLogs = () => {
        // Hapus log awal dan hitung ulang dari elemen yang ada di HTML
        totalCaloriesConsumed = 0;
        document.querySelectorAll('.food-item').forEach(item => {
            const calorie = parseInt(item.getAttribute('data-calorie'));
            totalCaloriesConsumed += calorie;

            // Tambahkan listener hapus untuk item yang sudah ada di HTML
            item.querySelector('.btn-delete').addEventListener('click', () => {
                removeFoodItem(item, calorie);
            });
        });

        updateSummary();
    };
    
    initializeLogs();
});