// DIETYUKWEB/.script/profil.js

document.addEventListener('DOMContentLoaded', () => {
    // Pastikan fungsi global dari main.js dan auth.js tersedia
    if (typeof getFullUserData === 'undefined') return;

    const profileForm = document.getElementById('profileForm');
    const profileMessage = document.getElementById('profileMessage');
    const profileUsername = document.getElementById('profileUsername');

    let user = getFullUserData();

    if (!user || !user.profile) {
        // Seharusnya tidak terjadi karena sudah di cek di main.js
        window.location.href = '../index.html'; 
        return;
    }
    
    // Warna untuk pesan
    const MATCH_GREEN_COLOR = '#7FB069';
    const ERROR_RED_COLOR = '#B0697F';

    // 1. Fungsi Mengisi Form dengan Data Profil
    function loadProfileData() {
        profileUsername.textContent = user.username;
        
        // Isi input form dari data profil
        document.getElementById('beratAwal').value = user.profile.beratAwal || '';
        document.getElementById('tinggi').value = user.profile.tinggi || '';
        document.getElementById('targetBB').value = user.profile.targetBB || '';
        document.getElementById('airMinumTarget').value = user.profile.airMinumTarget || '';
        document.getElementById('calorieTarget').value = user.profile.calorieTarget || 2000; // Nilai default 2000

        const genderSelect = document.getElementById('gender');
        genderSelect.value = user.profile.gender || 'pria'; // Pilih gender yang tersimpan
    }

    // 2. Event Listener Form Submission (Update Profil)
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Ambil nilai baru dari form
        const newProfile = {
            beratAwal: parseFloat(document.getElementById('beratAwal').value),
            tinggi: parseFloat(document.getElementById('tinggi').value),
            targetBB: parseFloat(document.getElementById('targetBB').value),
            airMinumTarget: parseFloat(document.getElementById('airMinumTarget').value),
            calorieTarget: parseFloat(document.getElementById('calorieTarget').value),
            gender: document.getElementById('gender').value
        };

        // Validasi Sederhana
        if (Object.values(newProfile).some(val => isNaN(val) && typeof val === 'number') || newProfile.tinggi < 100) {
            profileMessage.textContent = '❌ Mohon isi semua bidang dengan angka yang valid.';
            profileMessage.style.backgroundColor = 'rgba(176, 105, 127, 0.1)';
            profileMessage.style.color = ERROR_RED_COLOR;
            return;
        }

        // Update objek user dan simpan
        user.profile = { ...user.profile, ...newProfile };
        saveUserToLocalStorage(user); // Fungsi dari main.js

        profileMessage.textContent = '✅ Profil berhasil diperbarui!';
        profileMessage.style.backgroundColor = 'rgba(127, 176, 105, 0.1)';
        profileMessage.style.color = MATCH_GREEN_COLOR;
        
        // Reset pesan setelah beberapa detik
        setTimeout(() => {
            profileMessage.textContent = '';
            profileMessage.style.backgroundColor = 'transparent';
        }, 3000);
    });

    // Load data saat halaman dimuat
    loadProfileData();
});