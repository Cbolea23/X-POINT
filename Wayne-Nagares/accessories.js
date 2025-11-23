document.addEventListener('DOMContentLoaded', function() {
 
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav') || document.querySelector('.navigation');
    const headerEl = document.querySelector('.main-header');

    mobileMenuToggle?.addEventListener('click', () => {
        
        headerEl?.classList.toggle('nav-open');
    });

    
    const titleText = 'PlayStation Accessories';
    const subtitleText = 'Enhance your gaming experience with official PlayStation gear';
    const titleElement = document.getElementById('bannerTitle');
    const subtitleElement = document.getElementById('bannerSubtitle');
    
    let titleIndex = 0;
    let subtitleIndex = 0;
    const typingSpeed = 80; 
    const pauseBetween = 500; 

    function typeTitle() {
        if (titleIndex < titleText.length) {
            titleElement.textContent += titleText.charAt(titleIndex);
            titleIndex++;
            setTimeout(typeTitle, typingSpeed);
        } else {

            titleElement.classList.add('typing-complete');
            setTimeout(typeSubtitle, pauseBetween);
        }
    }

    function typeSubtitle() {
        if (subtitleIndex < subtitleText.length) {
            subtitleElement.textContent += subtitleText.charAt(subtitleIndex);
            subtitleIndex++;
            setTimeout(typeSubtitle, typingSpeed);
        } else {

            subtitleElement.classList.add('typing-complete');
        }
    }


    typeTitle();

 
    class ProductCarousel {
        constructor(carouselElement) {
            this.carousel = carouselElement;
            this.track = this.carousel.querySelector('.carousel-track');
            this.slides = Array.from(this.track.querySelectorAll('.product-slide'));
            this.dots = Array.from(this.carousel.querySelectorAll('.control-dot'));
            this.currentIndex = 0;
            this.autoSlideInterval = null;
            
            this.init();
        }
        
        init() {

            this.slides[0].classList.add('active');
            this.dots[0].classList.add('active');
            

            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    this.goToSlide(index);
                });
            });
            
 
            this.startAutoSlide();
            
         
            this.carousel.addEventListener('mouseenter', () => this.stopAutoSlide());
            this.carousel.addEventListener('mouseleave', () => this.startAutoSlide());
        }
        
        goToSlide(index) {
            
            this.slides[this.currentIndex].classList.remove('active');
            this.dots[this.currentIndex].classList.remove('active');
            
            
            this.currentIndex = index;
            
         
            this.slides[this.currentIndex].classList.add('active');
            this.dots[this.currentIndex].classList.add('active');
        }
        
        nextSlide() {
            const nextIndex = (this.currentIndex + 1) % this.slides.length;
            this.goToSlide(nextIndex);
        }
        
        startAutoSlide() {
            this.stopAutoSlide(); 
            this.autoSlideInterval = setInterval(() => {
                this.nextSlide();
            }, 5000); 
        }
        
        stopAutoSlide() {
            if (this.autoSlideInterval) {
                clearInterval(this.autoSlideInterval);
                this.autoSlideInterval = null;
            }
        }
    }

    
    const carousels = document.querySelectorAll('.product-carousel');
    carousels.forEach(carousel => {
        new ProductCarousel(carousel);
    });

   
    document.querySelectorAll('.link-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = card.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 70; 
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
