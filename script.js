// ====== Tanggal Otomatis di header ======
(function showDate(){
  const el = document.getElementById('currentDate');
  if(!el) return;
  const now = new Date();
  const opt = { year:'numeric', month:'long', day:'numeric' };
  el.textContent = now.toLocaleDateString('id-ID', opt);
})();


// ====== Musik Background (toggle) ======
const musicBtn = document.getElementById('musicToggle');
const audio = document.getElementById('bgMusic');

// Jika sumber audio invalid atau placeholder (contoh CDN palsu), sembunyikan tombol
(function initAudio(){
  if(!audio) return;
  // Jika src tidak valid atau contoh placeholder, sembunyikan tombol
  const src = audio.querySelector('source')?.getAttribute('src') || audio.getAttribute('src');
  const isPlaceholder = !src || src.includes('simple-music.example');
  if(isPlaceholder){
    musicBtn.style.display = 'none';
    audio.style.display = 'none';
    return;
  }

  // tombol toggle play/pause
  musicBtn.addEventListener('click', function(){
    if(audio.paused){
      audio.play().catch(()=>{ /* autoplay blocked */ });
      musicBtn.textContent = 'Pause Music';
      musicBtn.classList.remove('btn-outline-light');
      musicBtn.classList.add('btn-light');
    } else {
      audio.pause();
      musicBtn.textContent = 'Play Music';
      musicBtn.classList.remove('btn-light');
      musicBtn.classList.add('btn-outline-light');
    }
  });
})();


// ====== Reveal on scroll (IntersectionObserver) ======
(function revealOnScroll(){
  const observerOptions = {
    threshold: 0.18
  };
  const elements = document.querySelectorAll('.reveal-left, .reveal-right, .card-bg');

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
      }
    });
  }, observerOptions);

  elements.forEach(el => {
    io.observe(el);
  });
})();


// ====== Enhancement: klik gambar buka modal sederhana (opsional) ======
// Jika mau fitur zoom gambar, bisa tambahkan modal. (Sengaja dibiarkan minimal)
