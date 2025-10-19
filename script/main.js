// DIETYUKWEB/.script/main.js

document.addEventListener('DOMContentLoaded', () => {
    // Fungsi untuk memastikan user sudah login saat mengakses halaman .pages/
    checkAuthStatus();
    
    // Fungsi untuk menerapkan animasi fade-in pada konten
    applyFadeIn();
});

function checkAuthStatus() {
    const loggedInUser = localStorage.getItem('loggedInUser');
    const path = window.location.pathname;

    // Jika user berada di halaman fitur (.pages/) dan belum login, alihkan ke login
    if (!loggedInUser && path.includes('.pages/')) {
        alert("Anda harus login untuk mengakses fitur ini.");
        // Sesuaikan path ke index.html, naik satu folder
        window.location.href = '../index.html'; 
    }
}

function applyFadeIn() {
    // Animasi lembut saat halaman dimuat
    const body = document.body;
    body.style.opacity = '0';
    body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        body.style.opacity = '1';
    }, 10); // Penundaan kecil untuk memastikan transisi tereksekusi
}

/**
 * Mendapatkan data user yang sedang login dari localStorage.
 * @returns {Object|null} Objek user atau null jika tidak ada.
 */
function getLoggedInUser() {
    const userString = localStorage.getItem('loggedInUser');
    if (userString) {
        return JSON.parse(userString);
    }
    return null;
}

/**
 * Menyimpan data user yang sudah diupdate kembali ke localStorage.
 * Ini penting agar perubahan profil atau progres tetap tersimpan.
 * @param {Object} updatedUser Objek user yang sudah diperbarui.
 */
function saveUserToLocalStorage(updatedUser) {
    let users = JSON.parse(localStorage.getItem('dietyukUsers')) || [];
    const index = users.findIndex(u => u.username === updatedUser.username);

    if (index !== -1) {
        // Ganti data user lama dengan yang baru di array utama
        users[index] = updatedUser;
        localStorage.setItem('dietyukUsers', JSON.stringify(users));
        
        // Update juga data sesi (loggedInUser)
        // Kita hanya update profile dan progress di sesi
        const userSession = { 
            username: updatedUser.username, 
            profile: updatedUser.profile, 
            progress: updatedUser.progress 
        };
        localStorage.setItem('loggedInUser', JSON.stringify(userSession));
    }
}

// Tambahkan getFullUserData di sini untuk menarik data lengkap (termasuk progress)
function getFullUserData() {
    const loggedInSession = getLoggedInUser();
    if (!loggedInSession) return null;

    const allUsers = JSON.parse(localStorage.getItem('dietyukUsers')) || [];
    // Cari user lengkap berdasarkan username
    return allUsers.find(u => u.username === loggedInSession.username);
}