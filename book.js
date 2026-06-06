// Silakan gunakan teks pengguna yang panjang atau teks yang lebih singkat ini
// const textToType = "Selamat ulang tahun! Semoga hari-harimu selalu diwarnai kebahagiaan, dan semoga senyummu selalu mekar... Aku punya sesuatu yang spesial buat kamu."; // Teks pengguna

const textToType = "Hari ini adalah hari yang sangat sepesial, karena orang yang spesial lahir di hari ini. Semoga harimu dipenuhi dengan kebahagiaan, cinta, dan kejutan manis. Selamat ulang tahun. Semoga semua impianmu menjadi kenyataan dan tahun ini membawa banyak keberuntungan untukmu."; // Teks lebih singkat dan efisien

const typingSpeed = 60; 
let charIndex = 0;

function typeWriter() {
    if (charIndex < textToType.length) {
        document.getElementById("typewriter").innerHTML += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, typingSpeed);
    } else {
        // Jika teks sudah selesai diketik:
        
        // 1. Hilangkan kursor berkedip
        document.querySelector('.cursor').style.display = 'none';
        
        // 2. Munculkan tombol "Ini hadiahnya" (teks tombol diperbaiki di HTML)
        const btn = document.getElementById("next-btn");
        btn.classList.remove("hidden");
        
        // Animasi muncul untuk tombol (opsional tapi bagus)
        btn.style.opacity = 0;
        btn.style.display = "inline-block";
        let opacity = 0;
        let fadeIn = setInterval(() => {
            if(opacity < 1) {
                opacity += 0.1;
                btn.style.opacity = opacity;
            } else {
                clearInterval(fadeIn);
            }
        }, 50);
    }
}

// Mulai animasi ngetik setelah jeda 1 detik saat halaman dibuka
window.onload = () => {
    setTimeout(typeWriter, 1000); 
};