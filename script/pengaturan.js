// DIETYUKWEB/.script/pengaturan.js - LOGIKA PENGATURAN TAB

document.addEventListener('DOMContentLoaded', () => {
    // Fungsi untuk menampilkan tab yang dipilih
    window.showTab = function(tabId) {
        // Sembunyikan semua konten tab
        document.querySelectorAll('.settings-tab-content').forEach(content => {
            content.style.display = 'none';
            content.classList.remove('active');
        });

        // Hapus status 'active' dari semua tombol
        document.querySelectorAll('.tab-button').forEach(button => {
            button.classList.remove('active');
        });

        // Tampilkan konten tab yang dipilih
        const activeContent = document.getElementById(tabId);
        if (activeContent) {
            activeContent.style.display = 'block';
            activeContent.classList.add('active');
        }

        // Set status 'active' pada tombol yang diklik
        const activeButton = document.querySelector(`.tab-button[onclick="showTab('${tabId}')"]`);
        if (activeButton) {
            activeButton.classList.add('active');
        }
    };
    
    // Logika form submission (Simulasi)
    document.getElementById('profileForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Profil berhasil diperbarui!');
        // Tambahkan logika pengiriman data ke server di sini
    });

    document.getElementById('passwordForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const newPass = document.getElementById('newPassword').value;
        const confirmPass = document.getElementById('confirmNewPassword').value;

        if (newPass !== confirmPass) {
            alert('Kata sandi baru dan konfirmasi tidak cocok!');
            return;
        }
        alert('Kata Sandi berhasil diubah!');
        // Tambahkan logika pengubahan password ke server di sini
    });

    // Pastikan tab 'profile' aktif saat load pertama
    showTab('profile');
});