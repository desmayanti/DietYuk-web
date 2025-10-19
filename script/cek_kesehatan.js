// DIETYUKWEB/.script/cek_kesehatan.js - LOGIKA KALKULATOR KESEHATAN

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('healthForm');
    const bmiResult = document.getElementById('bmiResult');
    const bmiStatus = document.getElementById('bmiStatus');
    const bmrResult = document.getElementById('bmrResult');
    const tdeeResult = document.getElementById('tdeeResult');
    const targetDefisit = document.getElementById('targetDefisit');
    const targetSurplus = document.getElementById('targetSurplus');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        calculateHealthMetrics();
    });

    const calculateHealthMetrics = () => {
        const gender = document.getElementById('gender').value;
        const age = parseFloat(document.getElementById('age').value);
        const weight = parseFloat(document.getElementById('weight').value); // kg
        const height = parseFloat(document.getElementById('height').value); // cm
        const activity = parseFloat(document.getElementById('activity').value);

        if (!gender || !age || !weight || !height || !activity) {
            alert("Mohon isi semua data input!");
            return;
        }

        // 1. Hitung BMI
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        const roundedBMI = bmi.toFixed(1);

        // 2. Interpretasi BMI
        let status = '';
        let statusColor = '';
        if (bmi < 18.5) {
            status = 'Kekurangan Berat Badan';
            statusColor = '#FFC107'; // Kuning
        } else if (bmi >= 18.5 && bmi < 24.9) {
            status = 'Berat Badan Ideal';
            statusColor = '#28A745'; // Hijau
        } else if (bmi >= 25 && bmi < 29.9) {
            status = 'Kelebihan Berat Badan (Pre-Obesitas)';
            statusColor = '#FD7E14'; // Orange
        } else {
            status = 'Obesitas';
            statusColor = '#DC3545'; // Merah
        }

        // 3. Hitung BMR (Mifflin-St Jeor Equation)
        let bmr = 0;
        if (gender === 'male') {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
        } else { // female
            bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
        }
        const roundedBMR = Math.round(bmr);

        // 4. Hitung TDEE (Total Daily Energy Expenditure)
        const tdee = bmr * activity;
        const roundedTDEE = Math.round(tdee);
        
        // 5. Hitung Target Kalori (Defisit/Surplus 500 kkal)
        const defisit = roundedTDEE - 500;
        const surplus = roundedTDEE + 500;

        // 6. Tampilkan Hasil
        bmiResult.textContent = roundedBMI;
        bmiResult.style.color = statusColor; // Warna dinamis
        bmiStatus.textContent = status;
        bmiStatus.style.color = statusColor;

        bmrResult.textContent = `${roundedBMR} kkal`;
        tdeeResult.textContent = `${roundedTDEE} kkal`;
        
        targetDefisit.textContent = `${Math.max(1200, defisit)} kkal`; // Min 1200 kkal
        targetSurplus.textContent = `${surplus} kkal`;
    };
});