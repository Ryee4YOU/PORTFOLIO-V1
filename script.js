const typingText = document.querySelector(".typing-text");

// Daftar kata-kata yang ingin diketik (Bisa ditambah sesuka hati)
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