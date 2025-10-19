// DIETYUKWEB/.script/rekomendasi.js

document.addEventListener('DOMContentLoaded', () => {
    // Pastikan RECOMMENDATION_DATA sudah ter-load
    if (typeof RECOMMENDATION_DATA === 'undefined') {
        console.error("Data rekomendasi makanan tidak ditemukan. Pastikan file data dimuat.");
        return;
    }

    const container = document.getElementById('recommendationContainer');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Fungsi untuk membuat elemen card rekomendasi
    function createRecommendationCard(rec) {
        const card = document.createElement('div');
        card.classList.add('card', 'recommendation-card');
        card.setAttribute('data-tipe', rec.tipe_diet);

        // Buat daftar menu dalam format HTML
        const menuItems = rec.contoh_menu.map(item => `<li>${item}</li>`).join('');

        card.innerHTML = `
            <div class="card-header" style="background-color: ${rec.matcha_color};">
                <h4>${rec.judul}</h4>
                <span class="tag">${rec.tipe_diet}</span>
                <p style="font-size: 0.9em; margin-top: 8px;">${rec.deskripsi}</p>
            </div>
            <div class="card-body">
                <h5>Estimasi Kalori Harian: ${rec.kalori_total}</h5>
                <ul class="menu-list">
                    ${menuItems}
                </ul>
            </div>
        `;
        return card;
    }

    // Fungsi untuk merender daftar rekomendasi
    function renderRecommendations(dataToRender) {
        container.innerHTML = ''; // Kosongkan container
        if (dataToRender.length === 0) {
            container.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">Tidak ada rekomendasi untuk kategori ini.</p>';
            return;
        }
        dataToRender.forEach(rec => {
            container.appendChild(createRecommendationCard(rec));
        });
    }

    // Fungsi untuk filtering
    function filterRecommendations(filterValue) {
        let filteredData = [];
        if (filterValue === 'Semua') {
            filteredData = RECOMMENDATION_DATA;
        } else {
            filteredData = RECOMMENDATION_DATA.filter(rec => rec.tipe_diet === filterValue);
        }
        renderRecommendations(filteredData);
    }

    // Pasang Event Listeners ke tombol filter
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Hapus kelas 'active' dari semua tombol
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Tambahkan kelas 'active' ke tombol yang diklik
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            filterRecommendations(filterValue);
        });
    });

    // Inisialisasi: Tampilkan semua rekomendasi saat pertama kali dimuat
    renderRecommendations(RECOMMENDATION_DATA);
});