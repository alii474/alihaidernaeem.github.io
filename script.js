// Typing Animation
const typingText = document.querySelector('.typing-text');
const texts = ['AI Developer', 'Web Scraper', 'Python Enthusiast', 'Freelancer'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => isDeleting = true, 1000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
    }
    
    setTimeout(typeWriter, isDeleting ? 100 : 200);
}

// Theme Toggle Functionality
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const html = document.documentElement;

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    html.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    updateNavbarColors(newTheme);
});

function updateNavbarColors(theme) {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const logo = document.querySelector('.logo');
    
    if (theme === 'light') {
        navbar.style.backgroundColor = 'rgba(248, 249, 250, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        logo.style.color = '#1a1a2e';
        navLinks.forEach(link => {
            link.style.color = '#6c757d';
        });
    } else {
        navbar.style.backgroundColor = 'rgba(15, 15, 35, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        logo.style.color = '#ffffff';
        navLinks.forEach(link => {
            link.style.color = '#b8c5d6';
        });
    }
}

function updateThemeIcon(theme) {
    if (theme === 'light') {
        themeToggle.classList.remove('fa-moon');
        themeToggle.classList.add('fa-sun');
    } else {
        themeToggle.classList.remove('fa-sun');
        themeToggle.classList.add('fa-moon');
    }
}

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

mobileMenuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenuToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    }
});

// Close mobile menu when clicking on nav links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// Start typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    typeWriter();
    updateNavbarColors(html.getAttribute('data-theme'));
    updateThemeIcon(html.getAttribute('data-theme'));
    
    // Force theme update on load
    setTimeout(() => {
        const currentTheme = html.getAttribute('data-theme');
        updateNavbarColors(currentTheme);
        updateThemeIcon(currentTheme);
    }, 100);
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            // Calculate offset for fixed navbar
            const navbarHeight = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (window.scrollY > 50) {
        if (currentTheme === 'light') {
            navbar.style.backgroundColor = 'rgba(248, 249, 250, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.backgroundColor = 'rgba(15, 15, 35, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        }
    } else {
        if (currentTheme === 'light') {
            navbar.style.backgroundColor = 'rgba(248, 249, 250, 0.9)';
            navbar.style.boxShadow = 'none';
        } else {
            navbar.style.backgroundColor = 'rgba(15, 15, 35, 0.9)';
            navbar.style.boxShadow = 'none';
        }
    }
});

// Animate Progress Bars on Scroll
const animateProgressBars = () => {
    const progressBars = document.querySelectorAll('.skill-progress');
    progressBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const width = bar.parentElement.previousElementSibling.lastElementChild.textContent;
            bar.style.width = width;
        }
    });
};

// Subtle 3D Tilt Effect for Skill Cards
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.skill-category-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.02)`;
        } else {
            card.style.transform = '';
        }
    });
});

window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);

// Contact Form Handling with Web3Forms
const contactForm = document.getElementById('contact-form');
const formResult = document.getElementById('form-result');
const formBtn = document.getElementById('form-submit-btn');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Check if user has updated the Access Key
    const accessKey = contactForm.querySelector('input[name="access_key"]').value;
    if (accessKey === 'YOUR_ACCESS_KEY_HERE') {
        formResult.innerHTML = '<p style="color: #ff4d4d; margin-top: 1rem;">Please update your Web3Forms Access Key in index.html!</p>';
        return;
    }

    const formData = new FormData(contactForm);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    formResult.innerHTML = "Please wait...";
    formBtn.disabled = true;
    formBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: json
    })
    .then(async (response) => {
        let json = await response.json();
        if (response.status == 200) {
            formResult.innerHTML = '<p style="color: #00ff88; margin-top: 1rem;">' + json.message + '</p>';
            contactForm.reset();
        } else {
            console.log(response);
            formResult.innerHTML = '<p style="color: #ff4d4d; margin-top: 1rem;">' + json.message + '</p>';
        }
    })
    .catch(error => {
        console.log(error);
        formResult.innerHTML = '<p style="color: #ff4d4d; margin-top: 1rem;">Something went wrong!</p>';
    })
    .then(function() {
        formBtn.disabled = false;
        formBtn.innerHTML = "Send Message";
        setTimeout(() => {
            formResult.innerHTML = "";
        }, 5000);
    });
});

// Intersection Observer for Animations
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

// Observe sections for fade-in animations
document.querySelectorAll('section').forEach(section => {
    if (section.id !== 'home') {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 1s ease, transform 1s ease';
        observer.observe(section);
    }
});

// Mobile Menu Toggle (if needed in the future)
const createMobileMenu = () => {
    const nav = document.querySelector('.navbar .container');
    const navLinks = document.querySelector('.nav-links');
    
    // Create hamburger menu button
    const menuBtn = document.createElement('div');
    menuBtn.className = 'menu-btn';
    menuBtn.innerHTML = '<span></span><span></span><span></span>';
    nav.appendChild(menuBtn);
    
    // Toggle menu on click
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuBtn.classList.toggle('active');
    });
};

// Uncomment the line below if you want to add mobile menu functionality
// createMobileMenu();
// Video Modal Functionality
const modal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
const closeModal = document.querySelector('.close-modal');
const videoLinks = document.querySelectorAll('a[href$=".mp4"]');

videoLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const videoSrc = link.getAttribute('href');
        modalVideo.querySelector('source').src = videoSrc;
        modalVideo.load();
        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('active'), 10);
        modalVideo.play();
    });
});

function hideModal() {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        modalVideo.pause();
        modalVideo.currentTime = 0;
    }, 300);
}

closeModal.addEventListener('click', hideModal);
window.addEventListener('click', (e) => {
    if (e.target === modal) hideModal();
});
// Gallery Modal Functionality
const galleryModal = document.getElementById('gallery-modal');
const galleryImg = document.getElementById('gallery-img');
const galleryCounter = document.getElementById('gallery-counter');
const galleryCaption = document.getElementById('gallery-caption');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const closeGallery = document.querySelector('.close-gallery');

let currentGalleryImages = [];
let currentImageIndex = 0;

document.querySelectorAll('.project-demo-gallery').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        currentGalleryImages = JSON.parse(btn.getAttribute('data-images'));
        currentImageIndex = 0;
        updateGallery();
        galleryModal.style.display = 'flex';
        setTimeout(() => galleryModal.classList.add('active'), 10);
    });
});

function updateGallery() {
    const fullPath = currentGalleryImages[currentImageIndex];
    galleryImg.src = fullPath;
    
    // Extract caption from filename
    const fileName = fullPath.split('/').pop().split('.')[0];
    galleryCaption.textContent = fileName;
    galleryCounter.textContent = `${currentImageIndex + 1} / ${currentGalleryImages.length}`;
}

nextBtn.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex + 1) % currentGalleryImages.length;
    updateGallery();
});

prevBtn.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
    updateGallery();
});

function hideGallery() {
    galleryModal.classList.remove('active');
    setTimeout(() => {
        galleryModal.style.display = 'none';
    }, 300);
}

closeGallery.addEventListener('click', hideGallery);
window.addEventListener('click', (e) => {
    if (e.target === galleryModal) hideGallery();
});

// Keyboard navigation for gallery
document.addEventListener('keydown', (e) => {
    if (!galleryModal.classList.contains('active')) return;
    
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'Escape') hideGallery();
});
