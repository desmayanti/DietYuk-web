// DIETYUKWEB/.script/jadwal_minum.js

const WATER_BLUE_COLOR = '#7BB0D6'; // Warna air

document.addEventListener('DOMContentLoaded', () => {
    // Pastikan fungsi global dari main.js tersedia
    if (typeof getFullUserData === 'undefined') {
        console.error("Fungsi getFullUserData tidak ditemukan. Pastikan main.js dimuat.");
        return;
    }
    
    let user = getFullUserData();
    
    // Cek inisialisasi user
    if (!user || !user.profile || !user.progress) {
        alert("Gagal memuat data pengguna.");
        window.location.href = 'dashboard.html';
        return;
    }

    const waterTarget = user.profile.airMinumTarget || 2000;
    const progressFill = document.getElementById('waterFill');
    const progressPercentText = document.getElementById('progressPercentage');
    const progressMlText = document.getElementById('progressMl');
    const targetDisplay = document.getElementById('waterTargetDisplay');
    const amountInput = document.getElementById('waterAmount');
    const addBtn = document.getElementById('addWaterBtn');
    const addAmountBtn = document.getElementById('addAmountBtn');
    const resetBtn = document.getElementById('resetWaterBtn');
    const completionMessage = document.getElementById('completionMessage');

    // 1. Fungsi Utama Render UI
    function renderProgress(consumed) {
        let percentage = Math.min(100, Math.round((consumed / waterTarget) * 100));
        
        // Update tampilan lingkaran air
        progressFill.style.height = `${percentage}%`;
        
        // Update teks
        progressPercentText.textContent = `${percentage}%`;
        progressMlText.textContent = `${consumed} ml`;

        // Update pesan penyelesaian
        if (consumed >= waterTarget) {
            completionMessage.textContent = 'Selamat! Target hidrasi harian Anda tercapai! 🎉';
            completionMessage.style.color = MATCH_GREEN_COLOR; // Assuming MATCH_GREEN_COLOR is available from auth.js/main.js
            progressFill.style.backgroundColor = WATER_BLUE_COLOR;
        } else {
            completionMessage.textContent = `Tersisa ${waterTarget - consumed} ml lagi untuk mencapai target.`;
            completionMessage.style.color = '#555';
            progressFill.style.backgroundColor = WATER_BLUE_COLOR;
        }
    }

    // 2. Inisialisasi Tampilan
    targetDisplay.textContent = waterTarget;
    renderProgress(user.progress.airMinumSaatIni || 0);

    // 3. Event Listener Tambah Air
    addBtn.addEventListener('click', () => {
        let amountToAdd = parseInt(amountInput.value);

        if (isNaN(amountToAdd) || amountToAdd <= 0) {
            alert("Jumlah air harus lebih besar dari nol.");
            return;
        }

        // Update data user
        user.progress.airMinumSaatIni = (user.progress.airMinumSaatIni || 0) + amountToAdd;
        
        // Simpan ke Local Storage
        saveUserToLocalStorage(user);

        // Render ulang
        renderProgress(user.progress.airMinumSaatIni);
    });
    
    // 4. Event Listener Input (Mengubah teks tombol)
    amountInput.addEventListener('input', () => {
        let amount = parseInt(amountInput.value);
        if (!isNaN(amount) && amount > 0) {
             addAmountBtn.textContent = `${amount} ml`;
        } else {
             addAmountBtn.textContent = `Jumlah ml`;
        }
    });
    
    // 5. Event Listener Reset
    resetBtn.addEventListener('click', () => {
        if (confirm("Apakah Anda yakin ingin mereset progres air minum hari ini?")) {
            user.progress.airMinumSaatIni = 0;
            saveUserToLocalStorage(user);
            renderProgress(0);
        }
    });

    // Tentukan warna matcha jika belum ada (safety)
    const MATCH_GREEN_COLOR = '#7FB069'; 
});