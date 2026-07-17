document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('mobile-open');
            });
        });
    }

    // Scroll effect for navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
            navbar.style.padding = '15px 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '20px 0';
        }
    });

    // Add simple reveal animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.feature-card, .step-card, .brand-card, .vendor-split > div, .app-cta-card');
    
    animateElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(el);
    });
    // Vendor Modal Logic
    const vendorModal = document.getElementById('vendor-modal');
    const vendorBtns = document.querySelectorAll('.open-vendor-modal');
    const closeBtns = document.querySelectorAll('.close-modal, .close-modal-btn');
    const vendorForm = document.getElementById('vendor-form');
    const vendorSuccess = document.getElementById('vendor-success');

    vendorBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            vendorModal.classList.add('active');
            vendorForm.classList.remove('hidden');
            vendorSuccess.classList.add('hidden');
            vendorForm.reset();
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            vendorModal.classList.remove('active');
        });
    });

    vendorModal.addEventListener('click', (e) => {
        if (e.target === vendorModal) {
            vendorModal.classList.remove('active');
        }
    });

    vendorForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const businessName = document.getElementById('business-name').value;
        const contactPerson = document.getElementById('contact-person').value;
        const phone = document.getElementById('contact-number').value;
        const email = document.getElementById('email').value;
        const handle = document.getElementById('social-handle').value;
        const location = document.getElementById('location').value;
        const category = document.getElementById('category').value;

        const subject = encodeURIComponent(`New Vendor Application: ${businessName}`);
        const body = encodeURIComponent(
            `Business Name: ${businessName}\nContact Person: ${contactPerson}\nPhone/WhatsApp: ${phone}\nEmail: ${email}\nSocial Handle: ${handle}\nLocation: ${location}\nCategory: ${category}\n`
        );

        window.location.href = `mailto:info@lokaleapp.co.za?subject=${subject}&body=${body}`;

        vendorForm.classList.add('hidden');
        vendorSuccess.classList.remove('hidden');
    });
});
