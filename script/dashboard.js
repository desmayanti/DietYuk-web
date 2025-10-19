// DIETYUKWEB/.script/dashboard.js - LOGIKA DASHBOARD INTERAKTIF

// ===============================================
// 1. LOGIKA UTAMA (LOAD DATA DAN TAMPILKAN)
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    
    // Cek Autentikasi dan Tampilkan Nama User
    const loggedInUser = localStorage.getItem('dietyuk_loggedInUser');
    
    if (!loggedInUser) {
        // Jika tidak ada user, redirect ke halaman login
        window.location.href = "../index.html";
        return; 
    }
    
    // Tampilkan nama pengguna di header dashboard
    const userDisplay = document.getElementById('usernameDisplay');
    if (userDisplay) {
        // Hanya huruf pertama yang kapital
        userDisplay.textContent = loggedInUser.charAt(0).toUpperCase() + loggedInUser.slice(1);
    }

    // Panggil semua inisialisasi
    initWeeklyChart();
    initWaterTracker(loggedInUser);
});

// ===============================================
// 2. LOGIKA CHART MINGGUAN
// ===============================================

function initWeeklyChart() {
    const weeklyChartElement = document.getElementById('weeklyChart');

    if (weeklyChartElement) {
        const dataMingguan = {
            labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
            datasets: [
                {
                    label: 'Kalori Dikonsumsi (kkal)',
                    data: [1850, 1780, 2010, 1690, 1950, 2200, 1800],
                    borderColor: 'rgb(127, 176, 105)', 
                    backgroundColor: 'rgba(127, 176, 105, 0.4)',
                    tension: 0.3,
                    fill: true,
                },
                {
                    label: 'Target Kalori (kkal)',
                    data: [1800, 1800, 1800, 1800, 1800, 1800, 1800],
                    borderColor: 'rgb(96, 125, 139, 0.5)', 
                    backgroundColor: 'transparent',
                    borderDash: [5, 5], 
                    pointRadius: 0
                }
            ]
        };

        const config = {
            type: 'line',
            data: dataMingguan,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: '#f0f0f0'
                        }
                    }
                }
            }
        };

        new Chart(weeklyChartElement, config);
    }
}


// ===============================================
// 3. LOGIKA WATER TRACKER (Air Minum)
// ===============================================

const WATER_TARGET_ML = 2000; 
const GLASS_SIZE_ML = 250;   

function initWaterTracker(username) {
    const key = `waterIntake_${username}`;
    let currentIntake = parseInt(localStorage.getItem(key)) || 0;

    const intakeDisplay = document.getElementById('currentWaterIntake');
    const summaryWaterValue = document.getElementById('summaryWaterValue'); // Summary card
    const progressBar = document.getElementById('waterProgressBar');
    const addWaterBtn = document.getElementById('addWaterBtn');
    const resetWaterBtn = document.getElementById('resetWaterBtn');
    
    function updateDisplay() {
        const percentage = Math.min((currentIntake / WATER_TARGET_ML) * 100, 100);
        const liters = (currentIntake / 1000).toFixed(1);

        intakeDisplay.textContent = currentIntake;
        progressBar.style.width = `${percentage}%`;
        
        // Update di summary card
        summaryWaterValue.textContent = `${percentage.toFixed(0)}% (${liters} L)`;
        
        // Simpan ke localStorage
        localStorage.setItem(key, currentIntake);

        // Notifikasi Target Tercapai (Memanggil fungsi dari auth.js)
        if (currentIntake >= WATER_TARGET_ML && !progressBar.classList.contains('complete-blink')) {
             if (typeof showNotification === 'function') {
                showNotification('success', 'HORE!', 'Target minum air harian telah tercapai! Pertahankan!');
             }
             progressBar.classList.add('complete-blink'); 
        } else if (currentIntake < WATER_TARGET_ML) {
             progressBar.classList.remove('complete-blink');
        }
    }

    // Event Listener: Tambah Air
    addWaterBtn.addEventListener('click', () => {
        currentIntake += GLASS_SIZE_ML;
        updateDisplay();
    });

    // Event Listener: Reset Air
    resetWaterBtn.addEventListener('click', () => {
        if (confirm("Yakin ingin mereset hitungan minum air hari ini?")) {
            currentIntake = 0;
            updateDisplay();
            if (typeof showNotification === 'function') {
                showNotification('error', 'Reset!', 'Jadwal minum air sudah direset untuk hari ini.');
            }
        }
    });

    // Tampilkan data awal
    updateDisplay();
}

// ===============================================
// 4. FUNGSI LOGOUT (Global)
// ===============================================

// Fungsi ini harus global agar bisa dipanggil oleh tombol onclick di dashboard.html
function logout() {
    if (confirm("Apakah Anda yakin ingin keluar?")) {
        // Hapus sesi
        localStorage.removeItem('dietyuk_loggedInUser'); 
        // Redirect dari .pages/dashboard.html ke ../index.html
        window.location.href = "../index.html"; 
    }
}