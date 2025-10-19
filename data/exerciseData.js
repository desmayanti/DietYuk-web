// DIETYUKWEB/.data/exerciseData.js - DATA OLAHRAGA DAN KALORI TERBAKAR (ESTIMASI PER 30 MENIT)

const exerciseData = {
    
    // =======================================================
    // KARDIO INTENSITAS TINGGI (Total 10 Item)
    // =======================================================
    HIGH_INTENSITY: [
        { name: "Lari Cepat (Running 10km/jam)", calories: 450, duration: 30, unit: "menit" },
        { name: "HIIT (High-Intensity Interval Training)", calories: 380, duration: 30, unit: "menit" },
        { name: "Bersepeda Cepat (25km/jam)", calories: 350, duration: 30, unit: "menit" },
        { name: "Lompat Tali (Skipping)", calories: 330, duration: 30, unit: "menit" },
        { name: "Berenang Gaya Bebas Cepat", calories: 300, duration: 30, unit: "menit" },
        { name: "Kickboxing/Muay Thai", calories: 400, duration: 30, unit: "menit" },
        { name: "Zumba Intensi Tinggi", calories: 320, duration: 30, unit: "menit" },
        { name: "Dayung (Rowing Machine)", calories: 360, duration: 30, unit: "menit" },
        { name: "Pendakian/Tanjakan Cepat", calories: 420, duration: 30, unit: "menit" },
        { name: "Sepak Bola Inti (Game)", calories: 390, duration: 30, unit: "menit" }
    ],

    // =======================================================
    // KARDIO INTENSITAS SEDANG (Total 10 Item)
    // =======================================================
    MEDIUM_INTENSITY: [
        { name: "Joging Santai (7km/jam)", calories: 280, duration: 30, unit: "menit" },
        { name: "Jalan Cepat (Power Walking)", calories: 210, duration: 30, unit: "menit" },
        { name: "Bersepeda Santai (15km/jam)", calories: 250, duration: 30, unit: "menit" },
        { name: "Berenang Gaya Santai", calories: 230, duration: 30, unit: "menit" },
        { name: "Aerobik Langkah (Step Aerobics)", calories: 260, duration: 30, unit: "menit" },
        { name: "Yoga Power (Vinyasa)", calories: 180, duration: 30, unit: "menit" },
        { name: "Hiking Normal", calories: 290, duration: 30, unit: "menit" },
        { name: "Tennis (Singles)", calories: 310, duration: 30, unit: "menit" },
        { name: "Mesin Eliptikal", calories: 270, duration: 30, unit: "menit" },
        { name: "Menari (Salsa/Modern)", calories: 240, duration: 30, unit: "menit" }
    ],

    // =======================================================
    // LATIHAN KEKUATAN & STABILITAS (Total 5 Item)
    // =======================================================
    STRENGTH_STABILITY: [
        { name: "Angkat Beban (Strength Training)", calories: 150, duration: 30, unit: "menit" },
        { name: "Pilates/Barre", calories: 120, duration: 30, unit: "menit" },
        { name: "Bodyweight Circuits (Push-up, Squat)", calories: 180, duration: 30, unit: "menit" },
        { name: "Latihan Core (Plank, Sit-up)", calories: 100, duration: 30, unit: "menit" },
        { name: "Yoga Santai (Hatha)", calories: 90, duration: 30, unit: "menit" }
    ]
};

// Pastikan object ini tersedia secara global