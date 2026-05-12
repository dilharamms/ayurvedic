document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Header & Navbar Dynamic Scroll ---
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });

    // Close mobile menu on clicking a link
    const navItems = navLinks.querySelectorAll('a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileToggle.textContent = '☰';
        });
    });


    // --- 2. Interactive 3D Aloe Vera Pop-up Hero Effect ---
    const heroSection = document.getElementById('hero');
    const botanicalWrapper = document.getElementById('botanical-wrapper');
    const plantContainer = document.getElementById('plant-image-container');

    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual && botanicalWrapper && plantContainer) {
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = botanicalWrapper.getBoundingClientRect();
            // Calculate mouse position relative to the center of the botanical wrapper
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;
            
            // Calculate dynamic rotation degrees (max 20 degrees tilt)
            const rotateX = -(mouseY / (rect.height / 2)) * 18;
            const rotateY = (mouseX / (rect.width / 2)) * 18;
            
            // Apply subtle immediate transform for parallax depth
            botanicalWrapper.style.transition = 'transform 0.1s ease-out';
            botanicalWrapper.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            
            // Apply increased depth translate to the plant layer itself
            plantContainer.style.transition = 'transform 0.1s ease-out';
            plantContainer.style.transform = `translateZ(80px) translateX(${mouseX * 0.08}px) translateY(${mouseY * 0.08}px)`;
        });

        heroVisual.addEventListener('mouseleave', () => {
            // Gracefully reset transforms on cursor leave
            botanicalWrapper.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
            botanicalWrapper.style.transform = 'rotateX(0deg) rotateY(0deg)';
            
            plantContainer.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
            plantContainer.style.transform = 'translateZ(60px) translateX(0px) translateY(0px)';
        });
    }


    // --- 2b. Dynamic Randomized Spawning Hero Cards ---
    const dynamicWidgetsContainer = document.getElementById('dynamic-widgets-container');
    if (dynamicWidgetsContainer) {
        // Array of 5 different randomized premium card objects
        const cardData = [
            { icon: '🌿', title: 'Pure Extracts', desc: 'In-House Distilled' },
            { icon: '✨', title: 'Panchakarma', desc: 'Deep Cellular Detox' },
            { icon: '🧘', title: 'Doshic Harmony', desc: 'Vata Pitta Kapha' },
            { icon: '🌱', title: '100% Organic', desc: 'Native Cultivated Potency' },
            { icon: '⭐', title: 'Vaidya Certified', desc: 'Ancient Protocols' }
        ];

        // Create 2 independent floating widget DOM elements to cycle around the image
        const numActiveWidgets = 2;
        const widgets = [];

        for (let i = 0; i < numActiveWidgets; i++) {
            const widgetEl = document.createElement('div');
            widgetEl.className = 'floating-widget';
            dynamicWidgetsContainer.appendChild(widgetEl);
            widgets.push(widgetEl);
            
            // Start cycles with staggered delays so they don't pop up simultaneously
            setTimeout(() => cycleWidget(widgetEl, i), i * 2000 + 500);
        }

        function cycleWidget(widgetEl, index) {
            // Pick a random card from the 5 options
            const randomCard = cardData[Math.floor(Math.random() * cardData.length)];
            
            // Populate inner layout
            widgetEl.innerHTML = `
                <div class="widget-icon">${randomCard.icon}</div>
                <div class="widget-text">
                    <h5>${randomCard.title}</h5>
                    <p>${randomCard.desc}</p>
                </div>
            `;

            // Calculate randomized safe positions around the central plant image
            // Let widget 0 spawn predominantly on the left/top-left area, widget 1 on the right/bottom-right area
            let randomX, randomY;
            if (index === 0) {
                // Left zone: X from 0% to 25%, Y from 10% to 75%
                randomX = Math.floor(Math.random() * 26);
                randomY = Math.floor(Math.random() * 66) + 10;
            } else {
                // Right zone: X from 65% to 85%, Y from 15% to 80%
                randomX = Math.floor(Math.random() * 21) + 65;
                randomY = Math.floor(Math.random() * 66) + 15;
            }

            widgetEl.style.left = `${randomX}%`;
            widgetEl.style.top = `${randomY}%`;

            // Force reflow/apply slightly randomized animation delays or depth
            widgetEl.style.transitionDelay = '0s';
            
            // Trigger Fade-In & Popup Scale
            setTimeout(() => {
                widgetEl.classList.add('visible');
            }, 100);

            // Let it float visible for random duration between 3.5s and 5s
            const floatDuration = Math.floor(Math.random() * 1500) + 3500;
            
            setTimeout(() => {
                // Trigger Fade-Away
                widgetEl.classList.remove('visible');
                
                // Wait while hidden before respawning in a fresh random location with fresh content
                const hiddenDuration = Math.floor(Math.random() * 1000) + 1000;
                setTimeout(() => {
                    cycleWidget(widgetEl, index);
                }, hiddenDuration);

            }, floatDuration);
        }
    }


    // --- 3. Treatments Carousel Functionality ---
    const track = document.getElementById('carousel-track');
    const cards = Array.from(document.querySelectorAll('.treatment-card'));
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const dots = Array.from(document.querySelectorAll('.dot'));
    
    let currentIndex = 0;
    const maxIndex = cards.length - 1;

    function updateCarousel(index) {
        if (!track) return;
        
        // Ensure bounds
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        
        // Update Active Classes
        cards.forEach((card, idx) => {
            card.classList.toggle('active', idx === currentIndex);
        });

        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentIndex);
        });

        // Calculate shift amount based on card width and gap
        // Card flex basis is 400px (or dynamic on mobile) + 32px gap
        const cardWidth = cards[0].offsetWidth;
        const gap = 32;
        const shiftAmount = -(currentIndex * (cardWidth + gap));
        
        track.style.transform = `translateX(${shiftAmount}px)`;
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => updateCarousel(currentIndex - 1));
        nextBtn.addEventListener('click', () => updateCarousel(currentIndex + 1));
    }

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const targetIndex = parseInt(e.target.getAttribute('data-dot'), 10);
            updateCarousel(targetIndex);
        });
    });

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const targetIndex = parseInt(card.getAttribute('data-index'), 10);
            updateCarousel(targetIndex);
        });
    });

    // Touch/Swipe drag functionality for Carousel
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    const trackWrapper = document.getElementById('carousel-track-wrapper');

    if (trackWrapper) {
        trackWrapper.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        }, { passive: true });

        trackWrapper.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
        }, { passive: true });

        trackWrapper.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;
            const diffX = startX - currentX;
            
            // Threshold for swipe trigger is 50px
            if (Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    updateCarousel(currentIndex + 1); // Swiped left -> Next
                } else {
                    updateCarousel(currentIndex - 1); // Swiped right -> Prev
                }
            }
        });
    }

    // Initialize initial view layout smoothly after fonts load
    setTimeout(() => updateCarousel(0), 150);
    window.addEventListener('resize', () => updateCarousel(currentIndex));


    // --- 4. Product Detail & Treatment Modals ---
    const modal = document.getElementById('detail-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalExtra = document.getElementById('modal-extra');

    function openModal(title, desc, extra = '') {
        if (!modal) return;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modalExtra.innerHTML = extra ? `<span>🎯 Core Protocol / Duration: ${extra}</span>` : '';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Unlock scroll
    }

    // Bind product detail buttons
    const detailButtons = document.querySelectorAll('.product-detail-btn');
    detailButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const title = btn.getAttribute('data-title');
            const desc = btn.getAttribute('data-desc');
            openModal(title, desc, 'Available for Certified Global Delivery');
        });
    });

    // Bind treatment explore links inside cards
    cards.forEach(card => {
        const exploreLink = card.querySelector('.explore-link');
        if (exploreLink) {
            exploreLink.addEventListener('click', (e) => {
                e.stopPropagation();
                const title = card.getAttribute('data-title');
                const desc = card.getAttribute('data-desc');
                const duration = card.getAttribute('data-duration');
                openModal(title, desc, duration);
            });
        }
    });

    if (modalClose && modalBackdrop) {
        modalClose.addEventListener('click', closeModal);
        modalBackdrop.addEventListener('click', closeModal);
    }

    // Close modal on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });


    // --- 5. Consultation Booking Inquiry Submission ---
    const consultationForm = document.getElementById('consultation-form');
    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullName = document.getElementById('fullName').value;
            const objective = document.getElementById('interest').value;
            
            // Simulate sending payload
            openModal(
                `Namaste, ${fullName}!`, 
                `Your priority consultation inquiry regarding "${objective}" has been transmitted successfully to our Chief Medical Advisory Board. Our international concierge will respond within 12 hours with customized clinical itineraries.`,
                'Status: Secure Verified Direct Path'
            );

            consultationForm.reset();
        });
    }


    // --- 6. Active Section Highlighting on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    });
});
