// DIETYUKWEB/.script/progress.js - LOGIKA CHART DAN PENCAPAIAN

document.addEventListener('DOMContentLoaded', () => {
    // 1. Fungsi Simulasi Data Grafik (Ganti dengan data asli Anda)
    const dataBerat = {
        labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4', 'Minggu 5', 'Minggu 6'],
        datasets: [{
            label: 'Berat Badan (kg)',
            data: [72.5, 71.8, 70.5, 69.9, 69.2, 68.5],
            borderColor: 'rgb(127, 176, 105)', // --color-matcha
            backgroundColor: 'rgba(127, 176, 105, 0.3)',
            tension: 0.4, // Membuat garis lengkung (smooth)
            fill: true,
            pointBackgroundColor: 'rgb(85, 122, 70)', // --color-dark-matcha
            pointRadius: 5,
        }]
    };

    // 2. Konfigurasi Chart
    const config = {
        type: 'line',
        data: dataBerat,
        options: {
            responsive: true,
            maintainAspectRatio: false, // Penting untuk container flex
            plugins: {
                legend: {
                    display: false,
                },
                title: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: 'Berat (kg)',
                        color: '#607D8B' // --color-medium-text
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
    const weightChartElement = document.getElementById('weightChart');
    if (weightChartElement) {
        new Chart(
            weightChartElement,
            config
        );
    } else {
        console.error("Elemen 'weightChart' tidak ditemukan.");
    }

    // 4. (Opsional) Logika Log Pencapaian Dinamis di sini...
    // Misalnya, fungsi untuk menambahkan item ke activityLogList
});