// DIETYUKWEB/.script/auth.js - SISTEM AUTENTIKASI DUMMY, POP-UP KEREN, DAN LOGIKA AKUN LENGKAP

// ===============================================
// 1. FUNGSI UTILITY (Harus didefinisikan duluan)
// ===============================================

/**
 * Mengambil data akun dari localStorage. Jika tidak ada, kembalikan akun default.
 * @returns {object} Objek berisi username: password
 */
function getAccounts() {
    const accounts = localStorage.getItem('dietyuk_accounts');
    return accounts ? JSON.parse(accounts) : {
        // Akun default (Wajib ada)
        'keysha': '12345' 
    };
}

/**
 * Menyimpan data akun ke localStorage.
 * @param {object} accounts Objek akun yang akan disimpan
 */
function saveAccounts(accounts) {
    localStorage.setItem('dietyuk_accounts', JSON.stringify(accounts));
}

/**
 * Menampilkan Pop-up Notification Keren (Success atau Error).
 * @param {string} type 'success' atau 'error'
 * @param {string} title Judul notifikasi
 * @param {string} message Pesan detail
 */
function showNotification(type, title, message) {
    const body = document.body;
    
    // 1. Hapus notifikasi lama jika ada
    let existingNotif = document.getElementById('customNotification');
    if (existingNotif) {
        existingNotif.remove();
    }

    // 2. Buat elemen notifikasi baru
    const notif = document.createElement('div');
    notif.id = 'customNotification';
    // Gunakan kelas CSS yang sudah kita definisikan di main.css
    notif.className = `custom-notification ${type} animated-slide-in`;
    
    const iconClass = type === 'success' ? 'fa-check-circle' : 'fa-times-circle';

    notif.innerHTML = `
        <i class="fas ${iconClass} notification-icon"></i>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;

    body.appendChild(notif);
    
    // 3. Hilangkan notifikasi secara otomatis (Animation out)
    setTimeout(() => {
        notif.classList.remove('animated-slide-in');
        notif.classList.add('animated-fade-out');
        // Hapus elemen setelah animasi fade-out selesai (500ms)
        setTimeout(() => {
            if(notif.parentElement) notif.remove();
        }, 500); 
    }, 4000); // Tampil selama 4 detik
}


// ===============================================
// 2. LOGIKA UTAMA (Berjalan setelah DOM dimuat)
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Inisialisasi Akun Awal (Hanya untuk memastikan localStorage tidak kosong) ---
    // Panggil getAccounts() sekali untuk memastikan akun Keysha ada jika ini run pertama kali
    getAccounts(); 

    // ---------------------------------------------
    // LOGIKA REGISTRASI (Pada register.html)
    // ---------------------------------------------
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Ambil data form
            const username = document.getElementById('regUsername').value.toLowerCase().trim();
            const password = document.getElementById('regPassword').value;
            const accounts = getAccounts();

            if (!username) {
                showNotification('error', 'Peringatan!', 'Nama pengguna tidak boleh kosong.');
                return;
            }

            if (accounts[username]) {
                showNotification('error', 'Gagal Daftar!', `Username <strong>${username}</strong> sudah digunakan. Coba yang lain!`);
                return;
            }

            if (password.length < 5) {
                showNotification('error', 'Kata Sandi Lemah!', 'Kata sandi minimal harus 5 karakter.');
                return;
            }

            // Aksi Sukses: Simpan Akun Baru
            accounts[username] = password;
            saveAccounts(accounts);
            
            showNotification('success', 'Pendaftaran Sukses!', `Selamat, ${username}! Anda sudah terdaftar. Silakan Masuk.`);
            
            // Redirect ke halaman login setelah notifikasi muncul sebentar
            setTimeout(() => {
                window.location.href = "index.html"; 
            }, 1500);
        });
    }

    // ---------------------------------------------
    // LOGIKA LOGIN (Pada index.html)
    // ---------------------------------------------
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Ambil data form
            const username = document.getElementById('username').value.toLowerCase().trim();
            const password = document.getElementById('password').value;
            const accounts = getAccounts();
            
            if (!username || !password) {
                 showNotification('error', 'Peringatan!', 'Harap isi semua kolom.');
                 return;
            }

            if (accounts[username] && accounts[username] === password) {
                
                showNotification('success', 'Login Berhasil!', `Selamat datang kembali, ${username}!`);
                
                // Simpan status login (dummy session)
                localStorage.setItem('dietyuk_loggedInUser', username);

                // Redirect ke Dashboard
                setTimeout(() => {
                    // Karena index.html ada di root, dashboard.html ada di .pages/
                    window.location.href = "pages/dashboard.html"; 
                }, 1500);

            } else {
                showNotification('error', 'Login Gagal!', 'Nama pengguna atau kata sandi salah. Coba lagi.');
            }
        });
    }

});
// --- End of DOMContentLoaded ---

// ===============================================
// 3. FUNGSI LOGOUT (Dipanggil dari dashboard.html)
// ===============================================

// Fungsi ini harus global agar bisa dipanggil oleh tombol onclick di dashboard.html
function logout() {
    // Pastikan ini dipanggil di dashboard, yang lokasinya di .pages/
    if (confirm("Apakah Anda yakin ingin keluar?")) {
        localStorage.removeItem('dietyuk_loggedInUser'); // Hapus sesi
        // Redirect dari .pages/dashboard.html ke ../index.html
        window.location.href = "../index.html"; 
    }
}