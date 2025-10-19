// DIETYUKWEB/.script/info_olahraga.js - LOGIKA MENAMPILKAN DATA OLAHRAGA DI TABEL

document.addEventListener('DOMContentLoaded', () => {
    // Memastikan objek exerciseData sudah dimuat dari exerciseData.js
    if (typeof exerciseData === 'undefined') {
        console.error("Kesalahan: exerciseData belum dimuat. Cek jalur exerciseData.js.");
        return;
    }

    // Kategori yang akan diolah
    const categories = ['HIGH_INTENSITY', 'MEDIUM_INTENSITY', 'STRENGTH_STABILITY'];

    categories.forEach(category => {
        // Mendapatkan ID tabel body yang sesuai (misal: 'high_intensity-table-body')
        const tableBody = document.getElementById(`${category.toLowerCase()}-table-body`);
        
        if (!tableBody) {
            console.warn(`Elemen tabel body untuk kategori ${category} tidak ditemukan. Lewati.`);
            return;
        }

        const data = exerciseData[category] || [];

        data.forEach(exercise => {
            const row = tableBody.insertRow();
            
            // 1. Nama Latihan
            const nameCell = row.insertCell();
            nameCell.textContent = exercise.name;
            
            // 2. Kalori Dibakar (Diberi warna matcha-text untuk penekanan)
            const calCell = row.insertCell();
            calCell.textContent = `${exercise.calories} kkal`;
            calCell.classList.add('text-center', 'matcha-text', 'font-weight-700'); // Tebal dan Matcha

            // 3. Durasi Rata-rata
            const durationCell = row.insertCell();
            durationCell.textContent = `${exercise.duration} ${exercise.unit}`;
            durationCell.classList.add('text-center');
        });
    });
});