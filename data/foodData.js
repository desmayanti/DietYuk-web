// DIETYUKWEB/.data/foodData.js - 20 MAKANAN SEHAT PER KATEGORI DAN 5 CEMILAN

const healthyFoods = {
    
    // =======================================================
    // SARAPAN (Breakfast) - Total 20 Item
    // =======================================================
    SARAPAN: [
        { name: "Oatmeal dengan Beri", calories: 250, protein: 8, karbo: 40, lemak: 5 },
        { name: "Telur Orak-Arik dengan Sayuran", calories: 220, protein: 14, karbo: 10, lemak: 15 },
        { name: "Smoothie Pisang Bayam", calories: 180, protein: 6, karbo: 35, lemak: 2 },
        { name: "Roti Gandum Utuh (2 lembar) & Alpukat", calories: 300, protein: 12, karbo: 35, lemak: 15 },
        { name: "Yogurt Greek Plain & Madu", calories: 190, protein: 18, karbo: 20, lemak: 2 },
        { name: "Pancake Pisang Oat (Tanpa Tepung)", calories: 280, protein: 10, karbo: 45, lemak: 8 },
        { name: "Bubur Ayam (Tanpa Kuah Santan)", calories: 260, protein: 15, karbo: 35, lemak: 7 },
        { name: "Nasi Goreng Merah Telur", calories: 350, protein: 16, karbo: 45, lemak: 12 },
        { name: "Salmon Asap & Roti Rye", calories: 290, protein: 20, karbo: 25, lemak: 10 },
        { name: "Chia Seed Pudding", calories: 210, protein: 7, karbo: 30, lemak: 8 },
        { name: "Muffin Telur Keju Brokoli", calories: 170, protein: 13, karbo: 8, lemak: 10 },
        { name: "Sereal Gandum Utuh & Susu Almond", calories: 200, protein: 5, karbo: 38, lemak: 3 },
        { name: "Tahu Isi Sayuran (2 pcs)", calories: 150, protein: 10, karbo: 15, lemak: 6 },
        { name: "Lentil Soup", calories: 240, protein: 14, karbo: 40, lemak: 4 },
        { name: "Protein Shake", calories: 160, protein: 25, karbo: 5, lemak: 3 },
        { name: "Ubi Jalar Rebus & Kayu Manis", calories: 180, protein: 3, karbo: 40, lemak: 1 },
        { name: "Sayur Sop Bening", calories: 150, protein: 8, karbo: 15, lemak: 5 },
        { name: "Bubur Kacang Hijau (Tanpa Santan)", calories: 270, protein: 10, karbo: 48, lemak: 3 },
        { name: "Waffle Gandum & Buah", calories: 320, protein: 10, karbo: 45, lemak: 12 },
        { name: "Tempe Mendoan Oven (2 pcs)", calories: 140, protein: 12, karbo: 8, lemak: 7 }
    ],

    // =======================================================
    // MAKAN SIANG (Lunch) - Total 20 Item
    // =======================================================
    MAKAN_SIANG: [
        { name: "Salad Ayam Panggang Caesar", calories: 380, protein: 30, karbo: 15, lemak: 20 },
        { name: "Nasi Merah Ikan Pepes", calories: 420, protein: 35, karbo: 45, lemak: 10 },
        { name: "Chicken Wrap Gandum Utuh", calories: 350, protein: 25, karbo: 35, lemak: 12 },
        { name: "Gado-Gado (Bumbu Kacang Sedikit)", calories: 320, protein: 15, karbo: 30, lemak: 15 },
        { name: "Sup Krim Jamur (Light Cream)", calories: 280, protein: 10, karbo: 25, lemak: 15 },
        { name: "Quinoa Bowl dengan Sayuran", calories: 360, protein: 12, karbo: 50, lemak: 10 },
        { name: "Tumis Tofu Brokoli & Nasi Coklat", calories: 390, protein: 22, karbo: 50, lemak: 12 },
        { name: "Sate Ayam (Daging Dada, Tanpa Kulit)", calories: 300, protein: 35, karbo: 10, lemak: 15 },
        { name: "Burger Sayuran Patty", calories: 340, protein: 18, karbo: 40, lemak: 12 },
        { name: "Pasta Gandum Pesto Ayam", calories: 450, protein: 30, karbo: 55, lemak: 15 },
        { name: "Tuna Salad Sandwich (Roti Gandum)", calories: 330, protein: 28, karbo: 30, lemak: 11 },
        { name: "Pecel Lele (Bakar/Oven)", calories: 370, protein: 30, karbo: 35, lemak: 13 },
        { name: "Kari Ayam Thailand (Light Coconut Milk)", calories: 400, protein: 28, karbo: 35, lemak: 18 },
        { name: "Burrito Bowl tanpa Nasi", calories: 410, protein: 32, karbo: 25, lemak: 20 },
        { name: "Rendang Daging Sapi (Potongan Kecil)", calories: 480, protein: 35, karbo: 20, lemak: 28 },
        { name: "Nasi Uduk dengan Ayam Bakar", calories: 450, protein: 30, karbo: 50, lemak: 15 },
        { name: "Lodeh Sayuran & Tempe", calories: 300, protein: 18, karbo: 35, lemak: 12 },
        { name: "Bakso Sapi Kuah Bening (8 Biji)", calories: 350, protein: 30, karbo: 20, lemak: 15 },
        { name: "Steak Daging Sapi & Kentang Rebus", calories: 460, protein: 40, karbo: 30, lemak: 18 },
        { name: "Capcay Kuah Seafood", calories: 380, protein: 25, karbo: 35, lemak: 15 }
    ],

    // =======================================================
    // MAKAN MALAM (Dinner) - Total 20 Item
    // =======================================================
    MAKAN_MALAM: [
        { name: "Grilled Salmon Asparagus", calories: 350, protein: 35, karbo: 10, lemak: 20 },
        { name: "Dada Ayam Kukus & Sayuran Hijau", calories: 280, protein: 35, karbo: 15, lemak: 8 },
        { name: "Sup Labu Siam & Udang", calories: 220, protein: 18, karbo: 25, lemak: 7 },
        { name: "Tuna Steak Saus Lemon", calories: 320, protein: 38, karbo: 5, lemak: 15 },
        { name: "Tahu Telur Bumbu Kacang", calories: 250, protein: 18, karbo: 15, lemak: 15 },
        { name: "Sayur Bening Bayam Jagung", calories: 150, protein: 5, karbo: 25, lemak: 3 },
        { name: "Shrimp Scampi (Opsi Rendah Pasta)", calories: 380, protein: 30, karbo: 30, lemak: 18 },
        { name: "Telur Rebus (2 pcs) & Tomat", calories: 160, protein: 12, karbo: 5, lemak: 11 },
        { name: "Omelet Putih Telur Keju Feta", calories: 190, protein: 18, karbo: 5, lemak: 12 },
        { name: "Chicken Stir-fry (Minyak Wijen Sedikit)", calories: 300, protein: 30, karbo: 20, lemak: 12 },
        { name: "Dory Kukus Saus Jahe", calories: 290, protein: 25, karbo: 15, lemak: 15 },
        { name: "Tempe Bacem (Tanpa Minyak)", calories: 150, protein: 12, karbo: 15, lemak: 5 },
        { name: "Soto Ayam Bening (Tanpa Nasi)", calories: 230, protein: 25, karbo: 15, lemak: 8 },
        { name: "Kembang Kol Panggang", calories: 200, protein: 8, karbo: 25, lemak: 10 },
        { name: "Brokoli Rebus & Dada Ayam", calories: 240, protein: 30, karbo: 10, lemak: 8 },
        { name: "Tuna Kaleng (Air) & Roti Gandum", calories: 280, protein: 35, karbo: 20, lemak: 5 },
        { name: "Udang Rebus Bumbu Asam", calories: 270, protein: 30, karbo: 10, lemak: 12 },
        { name: "Kari Kacang-kacangan India", calories: 320, protein: 18, karbo: 45, lemak: 8 },
        { name: "Ayam Goreng Tepung (Air Fryer)", calories: 340, protein: 30, karbo: 20, lemak: 15 },
        { name: "Tumis Jamur Tiram", calories: 180, protein: 10, karbo: 20, lemak: 8 }
    ],

    // =======================================================
    // CEMILAN (Snacks) - Total 5 Item
    // =======================================================
    CEMILAN: [
        { name: "Apel Hijau", calories: 95, protein: 0, karbo: 25, lemak: 0 },
        { name: "Kacang Almond (10 butir)", calories: 70, protein: 3, karbo: 3, lemak: 6 },
        { name: "Yogurt Plain Kecil", calories: 60, protein: 6, karbo: 8, lemak: 0 },
        { name: "1 Telur Rebus", calories: 70, protein: 6, karbo: 0, lemak: 5 },
        { name: "Edamame Rebus", calories: 120, protein: 11, karbo: 9, lemak: 5 }
    ]
};