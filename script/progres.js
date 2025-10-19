// DIETYUKWEB/.script/progres.js - LOGIKA CHART DAN PENCAPAIAN PROGRES

document.addEventListener('DOMContentLoaded', () => {

    // Memastikan chart element ada di DOM
    const weightChartElement = document.getElementById('weightChart');
    
    if (weightChartElement) {
        
        // 1. Data Simulasi Grafik (Contoh Data Berat Badan)
        const dataBerat = {
            labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4', 'Minggu 5', 'Minggu 6'],
            datasets: [{
                label: 'Berat Badan (kg)',
                data: [72.5, 71.8, 70.5, 69.9, 69.2, 68.5],
                // Gunakan variabel CSS di JS jika memungkinkan, atau hardcode warna tema:
                borderColor: 'rgb(127, 176, 105)', // Matcha Utama
                backgroundColor: 'rgba(127, 176, 105, 0.3)',
                tension: 0.4, // Garis melengkung
                fill: true,
                pointBackgroundColor: 'rgb(85, 122, 70)', // Matcha Gelap
                pointRadius: 5,
                pointHoverRadius: 7,
            }]
        };

        // 2. Konfigurasi Chart
        const config = {
            type: 'line',
            data: dataBerat,
            options: {
                responsive: true,
                maintainAspectRatio: false, 
                plugins: {
                    legend: {
                        display: false,
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Berat (kg)',
                            color: '#607D8B'
                        },
                        grid: {
                            color: '#f0f0f0'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        };

        // 3. Inisialisasi Chart
        new Chart(
            weightChartElement,
            config
        );
    } else {
        console.error("Elemen Chart dengan ID 'weightChart' tidak ditemukan.");
    }

    // 4. Logika Log Pencapaian (Contoh - Opsional)
    const updateProgressSummary = () => {
        // Di sini Anda bisa menambahkan logika untuk memperbarui angka di summary card
        // Misalnya mengambil data terbaru dari localStorage atau API
        console.log("Progress summary updated.");
    };

    updateProgressSummary();
});