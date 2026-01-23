
/* ANIMASI NGETIKK CUYYY MANTAPPP */

const typingText = document.querySelector(".typing-text");

// Daftar Kata Kata Hari ini (Bisa ditambahan Sakarepmu)
const words = [
    "Computer Networking & Telecomunications Student",
    "Passionate about Cyber Security and UI/UX Design"
];

// Pengaturan Kecepatan (dalam milidetik)
const typingSpeed = 100;  // Kecepatan ngetik
const deletingSpeed = 50; // Kecepatan hapus (biasanya lebih cepat)
const delayAfterType = 2000; // Jeda diam setelah selesai ngetik (2 detik)

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeEffect = () => {
    const currentWord = words[wordIndex];
    const currentChar = currentWord.substring(0, charIndex);
    
    typingText.textContent = currentChar;
    
    // Tambahkan class 'stop-blinking' kalau mau kursor diam saat ngetik (opsional)
    // typingText.classList.add("stop-blinking");

    if (!isDeleting && charIndex < currentWord.length) {
        // KONDISI: SEDANG MENGETIK
        charIndex++;
        setTimeout(typeEffect, typingSpeed);
    } else if (isDeleting && charIndex > 0) {
        // KONDISI: SEDANG MENGHAPUS
        charIndex--;
        setTimeout(typeEffect, deletingSpeed);
    } else {
        // KONDISI: GANTI STATE (Selesai Ngetik atau Selesai Hapus)
        
        // Jika selesai ngetik seluruh kalimat
        if (!isDeleting) {
            isDeleting = true;
            setTimeout(typeEffect, delayAfterType); // Tunggu sebelum mulai menghapus
        } 
        // Jika selesai menghapus seluruh kalimat
        else { 
            isDeleting = false;
            wordIndex++; // Pindah ke kalimat berikutnya
            
            // Jika sudah sampai kalimat terakhir, balik lagi ke awal (Looping)
            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
            setTimeout(typeEffect, 500); // Jeda dikit sebelum ngetik lagi
        }
    }
}

// Jalankan fungsi saat halaman dimuat
typeEffect();



/* MENU HAMBURGER KHUSUS HENPON YGY */

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const icon = menuToggle.querySelector('i'); // Ambil elemen icon <i> di dalamnya

menuToggle.addEventListener('click', () => {
    // 1. Toggle Menu Navigasi
    navLinks.classList.toggle('active');
    
    // 2. Toggle Class Active di Tombol (Buat pemicu animasi muter di CSS)
    menuToggle.classList.toggle('active');

    // 3. Logika Ganti Icon (Bars <-> X)
    if (menuToggle.classList.contains('active')) {
        // Kalau aktif, ubah jadi X
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark'); // Pakai 'fa-times' kalau fa-xmark gak muncul
    } else {
        // Kalau gak aktif, balikin jadi Bars
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});