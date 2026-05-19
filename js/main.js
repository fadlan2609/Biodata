// ========== NAVIGATION MOBILE TOGGLE ==========
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== FITUR 2: COUNTER ANIMATION ==========
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Trigger counter when visible
const counterSection = document.querySelector('.counter-section');
let counterTriggered = false;

function startCounters() {
    if (counterTriggered) return;
    counterTriggered = true;
    
    const clients = document.getElementById('counterClients');
    const designs = document.getElementById('counterDesigns');
    const weddings = document.getElementById('counterWeddings');
    const events = document.getElementById('counterEvents');
    
    if (clients) animateCounter(clients, 150);
    if (designs) animateCounter(designs, 200);
    if (weddings) animateCounter(weddings, 50);
    if (events) animateCounter(events, 120);
}

// Intersection Observer for counter
const observerCounter = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounters();
            observerCounter.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (counterSection) {
    observerCounter.observe(counterSection);
}

// ========== FITUR 1: TESTIMONIAL SLIDER ==========
const track = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');
const dotsContainer = document.getElementById('testimonialDots');

let currentIndex = 0;
let totalSlides = 0;
let autoSlideInterval;

if (track) {
    totalSlides = track.children.length;
    
    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    function goToSlide(index) {
        currentIndex = index;
        if (currentIndex < 0) currentIndex = totalSlides - 1;
        if (currentIndex >= totalSlides) currentIndex = 0;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update active dot
        document.querySelectorAll('.dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
    
    function nextSlide() { goToSlide(currentIndex + 1); }
    function prevSlide() { goToSlide(currentIndex - 1); }
    
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
    
    // Auto slide every 5 seconds
    function startAutoSlide() { autoSlideInterval = setInterval(nextSlide, 5000); }
    function resetAutoSlide() { clearInterval(autoSlideInterval); startAutoSlide(); }
    startAutoSlide();
}

// ========== FITUR 4: DARK MODE TOGGLE ==========
const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeIcon = darkModeToggle ? darkModeToggle.querySelector('i') : null;

// Check saved preference
if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    if (darkModeIcon) darkModeIcon.classList.replace('fa-moon', 'fa-sun');
}

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
            darkModeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            localStorage.setItem('darkMode', 'disabled');
            darkModeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    });
}

// ========== FITUR 3: DOWNLOAD PORTFOLIO PDF ==========
const downloadBtn = document.getElementById('downloadPDFBtn');

function generateAndDownloadPDF() {
    // Buat konten PDF sederhana (bisa diganti dengan file PDF asli)
    const pdfContent = `
        PORTOFOLIO AMRI - FOTOGRAFER & DESAINER
        ========================================
        
        Biodata:
        - Nama: Amri, S.Kom
        - Usia: 33 tahun
        - Alamat: Pematangsiantar
        
        Layanan:
        ✓ Fotografer Profesional
        ✓ Jasa Desain Grafis  
        ✓ Undangan Digital
        
        Pencapaian:
        ✓ 150+ Klien Puas
        ✓ 200+ Desain Karya
        ✓ 50+ Wedding
        ✓ 120+ Event Dokumentasi
        
        Kontak:
        WhatsApp: 0852 6237 8799
        Email: amri.motret@email.com
        Instagram: @movephoto_
        
        Website: https://amri-portfolio.com
        
        Terima kasih telah mempercayai saya!
    `;
    
    // Buat blob dan download
    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Portofolio_Amri.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

if (downloadBtn) {
    downloadBtn.addEventListener('click', generateAndDownloadPDF);
}

// ========== PORTOFOLIO GALLERY ==========
const portfolioImages = [
    { src: 'assets/usaha/usaha1.jpg', title: 'Hasil Foto Pre-Wedding' },
    { src: 'assets/usaha/usaha2.jpg', title: 'Hasil Foto Family Portrait' },
    { src: 'assets/usaha/usaha3.jpg', title: 'Hasil Foto Graduation' },
    { src: 'assets/usaha/usaha4.png', title: 'Design Undangan Digital' },
    { src: 'assets/usaha/usaha5.png', title: 'Koleksi Undangan Premium' },
    { src: 'assets/usaha/usaha6.png', title: 'Design Undangan Digital' },
    { src: 'assets/usaha/usaha7.jpg', title: 'Hasil Foto Wedding' },
    { src: 'assets/usaha/usaha8.jpg', title: 'Hasil Foto Wedding' },
    { src: 'assets/usaha/usaha9.jpg', title: 'Hasil Foto Wedding' },
    
];

function loadPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;
    
    let html = '';
    portfolioImages.forEach(img => {
        html += `
            <div class="portfolio-item">
                <img src="${img.src}" alt="${img.title}" onerror="this.src='https://placehold.co/600x600?text=Bukti+Usaha'">
                <div class="portfolio-overlay">
                    <p>${img.title}</p>
                </div>
            </div>
        `;
    });
    
    grid.innerHTML = html;
    
    document.querySelectorAll('.portfolio-item').forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            openLightbox(imgSrc);
        });
    });
}

function openLightbox(imgSrc) {
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        cursor: pointer;
    `;
    lightbox.innerHTML = `
        <img src="${imgSrc}" style="max-width: 90%; max-height: 90%; object-fit: contain;">
        <span style="position: absolute; top: 20px; right: 30px; color: white; font-size: 40px; cursor: pointer;">&times;</span>
    `;
    document.body.appendChild(lightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightbox.querySelector('img')) {
            lightbox.remove();
        }
    });
}

// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        navbar.style.background = 'rgba(255,255,255,0.98)';
    } else {
        navbar.style.boxShadow = '0 1px 3px 0 rgba(0,0,0,0.1)';
        navbar.style.background = 'rgba(255,255,255,0.95)';
    }
});

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
    loadPortfolio();
    
    // Animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.about-card, .service-card, .portfolio-item, .contact-info, .contact-note, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});