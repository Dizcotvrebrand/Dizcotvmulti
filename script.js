document.addEventListener('DOMContentLoaded', () => {
    // ============================================
    // THEME MANAGEMENT
    // ============================================
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    // Get current theme from localStorage or default to 'dark'
    const currentTheme = localStorage.getItem('theme') || 'dark';

    // Apply theme on page load
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    function updateThemeIcon(theme) {
        if (!themeIcon) return;
        if (theme === 'light') {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        } else {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
    }

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        updateThemeIcon(theme);
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = current === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = mobileToggle?.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (navbar) {
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // LANGUAGE SELECTOR
    // ============================================
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const langOptions = document.querySelectorAll('.lang-option');

    // Store original nav link text for translation mapping (English text)
    const navLinksOriginal = {};
    const englishNavText = ['Home', 'About', 'Service', 'VPN App', 'App Rebrand', 'App Development', 'Reseller Panel', 'Subscription'];
    document.querySelectorAll('.nav-link').forEach((link, index) => {
        navLinksOriginal[index] = englishNavText[index] || link.innerText.trim();
    });

    let currentLang = localStorage.getItem('selectedLang') || 'en';

    // Language name mapping
    const langNames = {
        'en': 'English',
        'es': 'Spanish',
        'fr': 'French',
        'it': 'Italian',
        'pt': 'Portuguese',
        'ar': 'Arabic'
    };

    // Navigation key mapping
    const navKeyMap = {
        'Home': 'nav_home',
        'About': 'nav_about',
        'Service': 'nav_service',
        'VPN App': 'nav_vpn',
        'App Rebrand': 'nav_rebrand',
        'App Development': 'nav_dev',
        'Reseller Panel': 'nav_reseller',
        'Subscription': 'nav_subscription'
    };

    function updateTranslations(lang) {
        console.log('Updating translations to:', lang);

        // Wait for translations to be available
        if (!window.translations) {
            console.log('Translations not loaded yet, retrying...');
            setTimeout(() => updateTranslations(lang), 100);
            return;
        }

        if (window.translations[lang]) {
            const t = window.translations[lang];
            console.log('Found translations for', lang, t);

            // Update elements with data-i18n attribute
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (t[key]) {
                    el.innerHTML = t[key];
                }
            });

            // Update navigation links
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach((link, index) => {
                const originalText = navLinksOriginal[index];
                const key = navKeyMap[originalText];
                if (key && t[key]) {
                    console.log('Translating nav:', originalText, '->', t[key]);
                    link.innerText = t[key];
                }
            });
        } else {
            console.log('No translations found for:', lang);
        }
    }

    function updateLangButton(lang) {
        if (langBtn) {
            const btnText = langBtn.querySelector('span');
            if (btnText) {
                btnText.innerText = langNames[lang] || 'English';
            }
        }
    }

    function updateCheckMark(selectedLang) {
        langOptions.forEach(opt => {
            const lang = opt.getAttribute('data-lang');
            const existingCheck = opt.querySelector('.fa-check');

            if (lang === selectedLang) {
                if (!existingCheck) {
                    opt.insertAdjacentHTML('afterbegin', '<i class="fas fa-check" style="margin-right: 8px; color: var(--emerald);"></i>');
                }
            } else {
                if (existingCheck) {
                    existingCheck.remove();
                }
            }
        });
    }

    // Initialize language on page load
    if (langBtn && langDropdown) {
        console.log('Language selector initialized');

        // Set initial state
        updateLangButton(currentLang);
        updateCheckMark(currentLang);

        // Apply translations if not English
        if (currentLang !== 'en') {
            setTimeout(() => updateTranslations(currentLang), 100);
        }

        // Toggle dropdown on button click
        langBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            langDropdown.classList.toggle('show');
            console.log('Dropdown toggled');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
                langDropdown.classList.remove('show');
            }
        });

        // Handle language option selection
        langOptions.forEach(option => {
            option.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();

                const lang = this.getAttribute('data-lang');
                console.log('Language selected:', lang);

                // Update UI
                updateLangButton(lang);
                updateCheckMark(lang);

                // Close dropdown
                langDropdown.classList.remove('show');

                // Save preference
                currentLang = lang;
                localStorage.setItem('selectedLang', lang);

                // Apply translations
                updateTranslations(lang);
            });
        });
    } else {
        console.log('Language selector elements not found');
    }

    // ============================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // ============================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate number counters if present
                const counters = entry.target.querySelectorAll('[data-count]');
                counters.forEach(counter => animateCounter(counter));

                observer.unobserve(entry.target);
            }
        });
    };

    const scrollObserver = new IntersectionObserver(animateOnScroll, observerOptions);

    // Observe all animate-on-scroll elements
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        scrollObserver.observe(el);
    });

    // Also animate service cards, pricing cards, etc.
    document.querySelectorAll('.service-card, .pricing-card, .glass-card').forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.1}s`;
        scrollObserver.observe(el);
    });

    // ============================================
    // ANIMATED NUMBER COUNTER
    // ============================================
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'), 10);
        const duration = 2000; // 2 seconds
        const steps = 60;
        const stepDuration = duration / steps;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + (element.getAttribute('data-suffix') || '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (element.getAttribute('data-suffix') || '');
            }
        }, stepDuration);
    }

    // Initialize counters that are already visible
    document.querySelectorAll('[data-count]').forEach(counter => {
        const rect = counter.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            animateCounter(counter);
        }
    });

    // ============================================
    // SMOOTH SCROLLING
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // CONTACT FORM HANDLING
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const inputs = contactForm.querySelectorAll('input, textarea');
            let valid = true;

            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    valid = false;
                    input.style.borderColor = '#f87171';
                    input.style.boxShadow = '0 0 0 3px rgba(248, 113, 113, 0.2)';
                } else {
                    input.style.borderColor = 'rgba(255,255,255,0.1)';
                    input.style.boxShadow = 'none';
                }
            });

            if (valid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;

                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.7';

                const data = new FormData(contactForm);

                fetch(contactForm.getAttribute('action'), {
                    method: 'POST',
                    body: data,
                    headers: {
                        'Accept': 'application/json'
                    }
                }).then(response => {
                    if (response.ok) {
                        submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
                        submitBtn.style.background = 'linear-gradient(135deg, #34d399, #10b981)';

                        setTimeout(() => {
                            alert('Thank you! Your message has been sent directly to our team. We will get back to you soon.');
                            contactForm.reset();
                            submitBtn.innerHTML = originalText;
                            submitBtn.disabled = false;
                            submitBtn.style.opacity = '1';
                            submitBtn.style.background = '';
                        }, 1500);
                    } else {
                        response.json().then(data => {
                            if (Object.hasOwn(data, 'errors')) {
                                alert(data["errors"].map(error => error["message"]).join(", "));
                            } else {
                                alert("Oops! There was a problem submitting your form");
                            }
                            submitBtn.innerHTML = originalText;
                            submitBtn.disabled = false;
                            submitBtn.style.opacity = '1';
                        });
                    }
                }).catch(error => {
                    alert("Oops! There was a problem submitting your form");
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                });
            }
        });
    }

    // ============================================
    // BUTTON RIPPLE EFFECT
    // ============================================
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // TILT EFFECT ON CARDS (3D Hover)
    // ============================================
    document.querySelectorAll('.service-card, .pricing-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });

    // ============================================
    // TYPEWRITER EFFECT FOR HERO (Optional)
    // ============================================
    const typewriterElements = document.querySelectorAll('.typewriter');
    typewriterElements.forEach(el => {
        const text = el.textContent;
        el.textContent = '';
        el.style.visibility = 'visible';

        let i = 0;
        const typeInterval = setInterval(() => {
            if (i < text.length) {
                el.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeInterval);
            }
        }, 50);
    });

    // ============================================
    // PARALLAX SCROLL EFFECT
    // ============================================
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        // Parallax on hero section
        const hero = document.querySelector('.hero');
        if (hero) {
            const heroOrbs = hero.querySelectorAll('::before, ::after');
            hero.style.setProperty('--scroll', scrolled * 0.3 + 'px');
        }

        // Stats counter trigger
        document.querySelectorAll('[data-count]:not(.counted)').forEach(counter => {
            const rect = counter.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.8) {
                counter.classList.add('counted');
                animateCounter(counter);
            }
        });
    });

    // ============================================
    // LOADING ANIMATION
    // ============================================
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');

        // Animate hero elements
        const heroElements = document.querySelectorAll('.hero > .container > *');
        heroElements.forEach((el, index) => {
            el.style.animation = `fadeInUp 0.8s ease ${index * 0.15}s forwards`;
            el.style.opacity = '0';
        });
    });
});
