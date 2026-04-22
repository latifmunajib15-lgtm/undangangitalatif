// 1. Inisialisasi AOS (Animasi Scroll)
AOS.init({
    duration: 1000, 
    once: false,    
    offset: 50     
});

// 2. FUNGSI BUKA AMPLOP & AUTO PLAY MUSIK
function bukaUndangan() {
    // Geser cover ke atas
    document.getElementById('cover-screen').classList.add('opened');
    
    // Buka kunci scroll
    document.body.classList.remove('locked');
    
    // Munculkan tombol musik
    document.getElementById('music-control').style.display = 'flex';
    
    // Auto-play musik
    const audio = document.getElementById('bg-music');
    audio.play();
}

// 3. FUNGSI PLAY/PAUSE MUSIK (TOMBOL KANAN BAWAH)
function toggleMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-control');
    
    if (audio.paused) {
        audio.play();
        btn.classList.remove('music-paused');
    } else {
        audio.pause();
        btn.classList.add('music-paused');
    }
}

// 4. Fitur Salin Rekening
function copyRekening() {
    const noRekening = "1234567890";
    navigator.clipboard.writeText(noRekening).then(() => {
        alert("Nomor rekening berhasil disalin!");
    }).catch(err => {
        alert("Gagal menyalin. Silakan copy manual.");
    });
}

// 5. Fitur Form Buku Tamu
const form = document.getElementById('rsvpForm');
const wishList = document.getElementById('wishList');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const nama = document.getElementById('namaTamu').value;
    const kehadiran = document.getElementById('konfirmasi').value;
    const ucapan = document.getElementById('ucapan').value;

    const newWish = document.createElement('div');
    newWish.classList.add('wish-item');
    
    const badgeColor = kehadiran === 'Hadir' ? 'green' : 'red';

    newWish.innerHTML = `
        <strong>${nama} <span style="font-size:0.7rem; color:${badgeColor};">[${kehadiran}]</span></strong>
        <p>"${ucapan}"</p>
    `;

    wishList.prepend(newWish);
    form.reset();
});