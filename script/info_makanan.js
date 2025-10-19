// DIETYUKWEB/.script/info_makanan.js - LOGIKA MENAMPILKAN DATA MAKANAN DI TABEL

document.addEventListener('DOMContentLoaded', () => {
    // Memastikan objek healthyFoods sudah dimuat dari foodData.js
    if (typeof healthyFoods === 'undefined') {
        console.error("Kesalahan: healthyFoods belum dimuat. Cek jalur foodData.js.");
        return;
    }

    // Kategori yang akan diolah
    const categories = ['SARAPAN', 'MAKAN_SIANG', 'MAKAN_MALAM', 'CEMILAN'];

    categories.forEach(category => {
        // Mendapatkan ID tabel body yang sesuai (misal: 'sarapan-table-body')
        const tableBody = document.getElementById(`${category.toLowerCase()}-table-body`);
        
        if (!tableBody) {
            console.warn(`Elemen tabel body untuk kategori ${category} (${category.toLowerCase()}-table-body) tidak ditemukan. Lewati.`);
            return;
        }

        const data = healthyFoods[category] || [];

        data.forEach(food => {
            const row = tableBody.insertRow();
            
            // 1. Nama Makanan
            const nameCell = row.insertCell();
            nameCell.textContent = food.name;
            
            // 2. Kalori
            const calCell = row.insertCell();
            calCell.textContent = `${food.calories} kkal`;
            calCell.classList.add('text-center');

            // 3. Protein (Diberi warna matcha-text untuk penekanan)
            const proteinCell = row.insertCell();
            proteinCell.textContent = `${food.protein} g`;
            proteinCell.classList.add('text-center', 'matcha-text');
            
            // 4. Karbo
            const karboCell = row.insertCell();
            karboCell.textContent = `${food.karbo} g`;
            karboCell.classList.add('text-center');

            // 5. Lemak
            const lemakCell = row.insertCell();
            lemakCell.textContent = `${food.lemak} g`;
            lemakCell.classList.add('text-center');
        });
    });
});