document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Cinematic Opening Effect
    // Shrink the cinematic bars on load to reveal the site
    setTimeout(() => {
        const topBar = document.querySelector('.top-bar');
        const bottomBar = document.querySelector('.bottom-bar');
        if (topBar && bottomBar) {
            topBar.style.height = '0';
            bottomBar.style.height = '0';
        }
    }, 500);

    // 4. Intersection Observer for Scroll Animations
    // Targeted classes for different animation styles
    const revealSelectors = [
        '.reveal-up', 
        '.reveal-left', 
        '.reveal-right', 
        '.reveal-fade', 
        '.reveal-scale'
    ].join(', ');

    const revealElements = document.querySelectorAll(revealSelectors);

    const revealOptions = {
        threshold: 0.15, // 15% of the element must be visible
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('is-revealed');
                // Optional: Stop observing once revealed to only animate once
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealOnScroll.observe(element);
    });

    // Trigger initial check for elements already in view (like Hero section)
    setTimeout(() => {
        revealElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                element.classList.add('is-revealed');
            }
        });
    }, 100);

    // 5. Inquiry Modal & Double Conversion System
    const inquiryModal = document.getElementById('inquiryModal');
    const closeBtn = document.getElementById('closeModalBtn');
    const popupForm = document.getElementById('popupForm');
    const formSuccess = document.getElementById('formSuccess');

    // Open modal when any "href='#contact'" button is clicked
    document.querySelectorAll('a[href="#contact"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Only intercept buttons that act as "Book Now" / "Inquire"
            if (btn.classList.contains('btn-primary') || btn.classList.contains('btn-secondary') || btn.classList.contains('btn-outline')) {
                e.preventDefault();
                inquiryModal.classList.add('active');
            }
        });
    });

    // Close modal logic
    const closeInquiryModal = () => {
        inquiryModal.classList.remove('active');
        // Reset after animation
        setTimeout(() => {
            popupForm.reset();
            formSuccess.style.display = 'none';
            popupForm.style.display = 'block';
        }, 300);
    };

    closeBtn.addEventListener('click', closeInquiryModal);

    // Close when clicking outside the box
    inquiryModal.addEventListener('click', (e) => {
        if (e.target === inquiryModal) {
            closeInquiryModal();
        }
    });

    // Handle Form Submission (Double Conversion: G-Form + WhatsApp)
    popupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Gather Form Data
        const name = document.getElementById('entryName').value;
        const phone = document.getElementById('entryPhone').value;
        const email = document.getElementById('entryEmail').value;
        const service = document.getElementById('entryService').value;
        const budget = document.getElementById('entryBudget').value;
        const message = document.getElementById('entryMessage').value;

        // 2. FormSubmit zero-setup integration
        const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/scalewithrishi01@gmail.com';
        
        const formData = new FormData(popupForm);
        // Add implicit configs for formsubmit
        formData.append("_subject", "New Inquiry: Upwalebhaiya Production");
        formData.append("_captcha", "false"); 
        
        fetch(FORMSUBMIT_URL, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        }).catch(error => console.error('Form submission error:', error));

        // 3. UI Update: Show Success
        const submitBtn = document.getElementById('submitInquiryBtn');
        submitBtn.style.display = 'none';
        formSuccess.style.display = 'block';

        // 4. WhatsApp Redirect
        const whatsappNumber = '918188028324';
        const waText = `Hi Upwalebhaiya Production! I'm ${name}.\n\n*Service needed:* ${service}\n*Budget:* ${budget}\n*Email:* ${email}\n\n*Message:* ${message}`;
        const waLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`;
        
        // Wait briefly so they see the success message, then redirect
        setTimeout(() => {
            window.open(waLink, '_blank');
            closeInquiryModal();
            submitBtn.style.display = 'block';
        }, 2000);
    });

});
