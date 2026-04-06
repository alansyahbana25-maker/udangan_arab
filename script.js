// Get URL Params for Guest Name
document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const to = urlParams.get('to');
    
    if (to) {
        document.getElementById('guest-name').innerText = to;
    }
    
    // Initialize AOS immediately
    AOS.init({
        duration: 1000,
        once: true,
        offset: 50,
    });
    
    updateWishCount();
});

// Opening Cover & Play Music & Auto Scroll
const btnOpen = document.getElementById('open-invitation');
const coverScreen = document.getElementById('cover');
const mainContent = document.getElementById('main-content');
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
let isPlaying = false;

btnOpen.addEventListener('click', () => {
    // Stage 1: Hide cover
    coverScreen.classList.add('slide-up');
    
    setTimeout(() => {
        coverScreen.style.display = 'none';
        mainContent.style.display = 'block';
        
        // Refresh AOS for inner content
        AOS.refresh();

        // Initialize Swiper
        initSwiper();
        
        // Show audio button & play
        musicBtn.style.display = 'flex';
        playAudio();

        // Stage 2: AUTO SCROLL (User requested "auto scroll ke bawah")
        // We wait a bit for transitions then start a smooth slow scroll
        setTimeout(() => {
            window.scrollTo({
                top: window.innerHeight, 
                behavior: 'smooth'
            });
        }, 500);

    }, 1000);
});

// Audio Control
function playAudio() {
    bgMusic.play().then(() => {
        isPlaying = true;
        musicBtn.classList.add('spinning');
        musicBtn.innerHTML = '<i class="fas fa-compact-disc"></i>';
    }).catch((e) => {
        console.log("Play failed", e);
    });
}

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        isPlaying = false;
        musicBtn.classList.remove('spinning');
    } else {
        playAudio();
    }
});

// Countdown (Dec 20, 2026)
const countdownDate = new Date("Dec 20, 2026 08:00:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const dist = countdownDate - now;
    if (dist < 0) return;

    document.getElementById("days").innerHTML = Math.floor(dist / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerHTML = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("minutes").innerHTML = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("seconds").innerHTML = Math.floor((dist % (1000 * 60)) / 1000);
}, 1000);

// Swiper
function initSwiper() {
    new Swiper(".galeriSwiper", {
        autoplay: { delay: 3000 },
        loop: true,
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            320: { slidesPerView: 1 },
            480: { slidesPerView: 1 }
        }
    });
}

// RSVP
document.getElementById('rsvp-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value;
    const msg = document.getElementById('message').value;
    
    const div = document.createElement('div');
    div.classList.add('wish-item');
    div.innerHTML = `
        <div class="wish-header">
            <div class="wish-avatar">${name[0]}</div>
            <div class="wish-info">
                <h4>${name}</h4>
                <p class="time">الآن</p>
            </div>
        </div>
        <p class="wish-text">${msg}</p>
    `;
    document.getElementById('wishes-list').prepend(div);
    updateWishCount();
    e.target.reset();
    Swal.fire({ icon: 'success', title: 'شكراً لك!', text: 'تم إرسال تهنئتك بنجاح', confirmButtonColor: '#d18d9b' });
});

function updateWishCount() {
    document.getElementById('wish-count').innerText = document.querySelectorAll('.wish-item').length;
}

// Copy
function copyText(id) {
    const txt = document.getElementById(id).innerText;
    navigator.clipboard.writeText(txt).then(() => {
        Swal.fire({ icon: 'success', title: 'تم النسخ!', text: txt, timer: 1500, showConfirmButton: false });
    });
}

// Petals
function createPetal() {
    const p = document.createElement('div');
    p.classList.add('petal');
    const size = Math.random() * 10 + 5;
    p.style.width = p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${Math.random() * 5 + 5}s`;
    document.getElementById('petals-container').appendChild(p);
    setTimeout(() => p.remove(), 10000);
}
setInterval(createPetal, 500);
