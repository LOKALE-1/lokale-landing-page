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
    // Vendor Modal Logic (only present on pages with the vendor application modal)
    const vendorModal = document.getElementById('vendor-modal');
    if (vendorModal) {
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
    }

    // Back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    backToTopBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>';
    document.body.appendChild(backToTopBtn);

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Cookie consent banner
    let hasStoredConsent = true;
    try {
        hasStoredConsent = !!localStorage.getItem('lokale_cookie_consent');
    } catch (err) {
        hasStoredConsent = false;
    }

    if (!hasStoredConsent) {
        const cookieBanner = document.createElement('div');
        cookieBanner.className = 'cookie-consent';
        cookieBanner.setAttribute('role', 'dialog');
        cookieBanner.setAttribute('aria-label', 'Cookie consent');
        cookieBanner.innerHTML = `
            <p>We use cookies to keep you signed in, understand how Lokale is used, and show you relevant content. See our <a href="privacy.html">Privacy Policy</a> for details.</p>
            <div class="cookie-consent-actions">
                <button type="button" class="btn btn-secondary cookie-decline">Decline</button>
                <button type="button" class="btn btn-primary cookie-accept">Accept</button>
            </div>
        `;
        document.body.appendChild(cookieBanner);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => cookieBanner.classList.add('visible'));
        });

        const dismissCookieBanner = (value) => {
            try {
                localStorage.setItem('lokale_cookie_consent', value);
            } catch (err) {
                // localStorage unavailable (e.g. private browsing) — banner will simply reappear next visit
            }
            cookieBanner.classList.remove('visible');
            setTimeout(() => cookieBanner.remove(), 500);
        };

        cookieBanner.querySelector('.cookie-accept').addEventListener('click', () => dismissCookieBanner('accepted'));
        cookieBanner.querySelector('.cookie-decline').addEventListener('click', () => dismissCookieBanner('declined'));
    }
});
