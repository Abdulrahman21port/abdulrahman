// Portfolio Website Script for Abdulrahman

document.addEventListener('DOMContentLoaded', function() {
    // Welcome message auto-hide after animation
    const welcomeMessage = document.getElementById('welcome-message');

    // Add click event to close welcome message early
    welcomeMessage.addEventListener('click', function() {
        welcomeMessage.style.display = 'none';
    });

    // Social media button enhanced effects
    const socialButtons = document.querySelectorAll('.social-btn');

    socialButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            // Add floating particles effect
            createFloatingParticles(this);
        });

        button.addEventListener('click', function(e) {
            // Epic click effect
            createClickExplosion(this);
        });
    });

    // Porto image click effects
    const portoImage = document.querySelector('.porto-image');
    if (portoImage) {
        portoImage.addEventListener('click', function(e) {
            e.preventDefault();
            // Porto magic effects
            createPortoMagic(this);
            createPortoExplosion(this);
        });
    }

    // Floating banners fire effects
    const floatingBanners = document.querySelectorAll('.floating-banner span');

    floatingBanners.forEach(banner => {
        banner.addEventListener('mouseenter', function() {
            // Add fire particles effect
            createFireParticles(this);
        });

        banner.addEventListener('click', function(e) {
            // Fire burst effect
            createFireBurst(this);
        });
    });

    function createFloatingParticles(button) {
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'floating-particle';
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: ${button.classList.contains('tiktok-btn') ? '#ff0050' :
                           button.classList.contains('youtube-btn') ? '#ff0000' : '#0088cc'};
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                animation: floatParticle 2s ease-out forwards;
            `;

            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
            const distance = Math.random() * 50 + 20;

            particle.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
            particle.style.setProperty('--ty', Math.sin(angle) * distance + 'px');

            setTimeout(() => particle.remove(), 2000);
        }
    }

    function createClickExplosion(button) {
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'click-explosion';
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: ${button.classList.contains('tiktok-btn') ? '#ff0050' :
                           button.classList.contains('youtube-btn') ? '#ff0000' : '#0088cc'};
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                animation: explodeParticle 1s ease-out forwards;
            `;

            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / 20;
            const velocity = Math.random() * 150 + 50;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            particle.style.setProperty('--vx', vx + 'px');
            particle.style.setProperty('--vy', vy + 'px');

            setTimeout(() => particle.remove(), 1000);
        }
    }

    // Add scroll animations for better user experience
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Add particle effect for social buttons (optional enhancement)
    function createParticles(button) {
        const particles = [];
        const particleCount = 5;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: ${button.classList.contains('tiktok-btn') ? '#ff0050' :
                           button.classList.contains('youtube-btn') ? '#ff0000' : '#0088cc'};
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
            `;

            const rect = button.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';

            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = 50;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            particles.push({
                element: particle,
                x: centerX,
                y: centerY,
                vx: vx,
                vy: vy,
                life: 30
            });
        }

        function animateParticles() {
            particles.forEach((particle, index) => {
                particle.x += particle.vx * 0.1;
                particle.y += particle.vy * 0.1;
                particle.vy += 0.5; // gravity
                particle.life--;

                particle.element.style.left = particle.x + 'px';
                particle.element.style.top = particle.y + 'px';
                particle.element.style.opacity = particle.life / 30;

                if (particle.life <= 0) {
                    particle.element.remove();
                    particles.splice(index, 1);
                }
            });

            if (particles.length > 0) {
                requestAnimationFrame(animateParticles);
            }
        }

        animateParticles();
    }

    // Add particle effect on social button click
    socialButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            createParticles(this);
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // About section click animations
    const aboutItems = document.querySelectorAll('.about-item');

    aboutItems.forEach(item => {
        item.addEventListener('click', function() {
            // Add flash effect
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'flashBang 0.3s ease-out';
            }, 10);

            // Create explosion particles
            createExplosion(this);
        });
    });

    function createExplosion(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'explosion-particle';
            particle.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: ${i % 3 === 0 ? '#ff0050' : i % 3 === 1 ? '#0088cc' : '#ff0000'};
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
            `;

            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / 15;
            const velocity = Math.random() * 100 + 50;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            let x = centerX;
            let y = centerY;
            let life = 60;

            function animateParticle() {
                x += vx * 0.1;
                y += vy * 0.1;
                vy += 0.5; // gravity
                life--;

                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.opacity = life / 60;

                if (life > 0) {
                    requestAnimationFrame(animateParticle);
                } else {
                    particle.remove();
                }
            }

            animateParticle();
        }
    }

    // Mouse click effect on screen
    document.addEventListener('click', function(e) {
        createClickEffect(e.clientX, e.clientY);
    });

    function createFireParticles(banner) {
        const rect = banner.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'fire-particle';
            particle.style.cssText = `
                position: fixed;
                width: ${Math.random() * 8 + 4}px;
                height: ${Math.random() * 8 + 4}px;
                background: radial-gradient(circle, rgba(255, 150, 0, 0.9), rgba(255, 69, 0, 0.7), rgba(255, 0, 0, 0.5));
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                animation: fireParticleRise 2.5s ease-out forwards;
                box-shadow: 0 0 8px rgba(255, 150, 0, 0.8);
            `;

            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / 15 + (Math.random() - 0.5) * 0.8;
            const distance = Math.random() * 80 + 40;
            const riseHeight = Math.random() * 60 + 30;

            particle.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
            particle.style.setProperty('--ty', -riseHeight + 'px');
            particle.style.setProperty('--scale', (Math.random() * 0.5 + 0.5));

            setTimeout(() => particle.remove(), 2500);
        }
    }

    function createPortoMagic(image) {
        const rect = image.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Create magic sparkle rings
        for (let ring = 0; ring < 3; ring++) {
            setTimeout(() => {
                for (let i = 0; i < 12; i++) {
                    const sparkle = document.createElement('div');
                    sparkle.className = 'porto-sparkle';
                    sparkle.style.cssText = `
                        position: fixed;
                        width: 6px;
                        height: 6px;
                        background: radial-gradient(circle, rgba(255, 215, 0, 1), rgba(255, 165, 0, 0.8), rgba(255, 69, 0, 0.6));
                        border-radius: 50%;
                        pointer-events: none;
                        z-index: 1200;
                        left: ${centerX}px;
                        top: ${centerY}px;
                        animation: portoSparkleRing 1.5s ease-out forwards;
                        box-shadow: 0 0 15px rgba(255, 215, 0, 0.9);
                    `;

                    document.body.appendChild(sparkle);

                    const angle = (Math.PI * 2 * i) / 12;
                    const radius = 60 + ring * 40;
                    sparkle.style.setProperty('--angle', angle + 'rad');
                    sparkle.style.setProperty('--radius', radius + 'px');

                    setTimeout(() => sparkle.remove(), 1500);
                }
            }, ring * 200);
        }

        // Create floating hearts
        for (let i = 0; i < 8; i++) {
            const heart = document.createElement('div');
            heart.className = 'porto-heart';
            heart.innerHTML = '💖';
            heart.style.cssText = `
                position: fixed;
                font-size: 24px;
                pointer-events: none;
                z-index: 1200;
                left: ${centerX}px;
                top: ${centerY}px;
                animation: portoHeartFloat 2s ease-out forwards;
            `;

            document.body.appendChild(heart);

            const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
            const distance = Math.random() * 150 + 100;
            const rise = Math.random() * 80 + 40;

            heart.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
            heart.style.setProperty('--ty', -rise + 'px');

            setTimeout(() => heart.remove(), 2000);
        }
    }

    function createPortoExplosion(image) {
        const rect = image.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Create explosion particles
        for (let i = 0; i < 25; i++) {
            const particle = document.createElement('div');
            particle.className = 'porto-explosion';
            particle.style.cssText = `
                position: fixed;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: radial-gradient(circle,
                    rgba(${Math.random() > 0.5 ? '255, 215, 0' : '255, 105, 180'}, 1),
                    rgba(${Math.random() > 0.5 ? '255, 165, 0' : '255, 20, 147'}, 0.8),
                    rgba(${Math.random() > 0.5 ? '255, 69, 0' : '139, 0, 139'}, 0.6));
                border-radius: 50%;
                pointer-events: none;
                z-index: 1200;
                left: ${centerX}px;
                top: ${centerY}px;
                animation: portoExplosionBurst 1.8s ease-out forwards;
                box-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
            `;

            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / 25;
            const velocity = Math.random() * 300 + 200;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            particle.style.setProperty('--vx', vx + 'px');
            particle.style.setProperty('--vy', vy + 'px');

            setTimeout(() => particle.remove(), 1800);
        }

        // Screen flash effect
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.3);
            pointer-events: none;
            z-index: 1100;
            animation: portoFlash 0.3s ease-out;
        `;
        document.body.appendChild(flash);
        setTimeout(() => flash.remove(), 300);
    }

    function createFireBurst(banner) {
        const rect = banner.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'fire-burst';
            particle.style.cssText = `
                position: fixed;
                width: ${Math.random() * 12 + 6}px;
                height: ${Math.random() * 12 + 6}px;
                background: radial-gradient(circle, rgba(255, 200, 0, 1), rgba(255, 100, 0, 0.9), rgba(255, 0, 0, 0.7));
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                animation: fireBurstExplode 1.5s ease-out forwards;
                box-shadow: 0 0 12px rgba(255, 150, 0, 1);
            `;

            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / 30;
            const velocity = Math.random() * 250 + 150;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            particle.style.setProperty('--vx', vx + 'px');
            particle.style.setProperty('--vy', vy + 'px');

            setTimeout(() => particle.remove(), 1500);
        }
    }

    function createClickEffect(x, y) {
        // Create multiple ripple effects
        for (let i = 0; i < 3; i++) {
            const ripple = document.createElement('div');
            ripple.className = 'click-ripple';
            ripple.style.cssText = `
                position: fixed;
                left: ${x - 25}px;
                top: ${y - 25}px;
                width: 50px;
                height: 50px;
                border: 2px solid rgba(255, 255, 255, 0.6);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                animation: rippleExpand 0.8s ease-out forwards;
                animation-delay: ${i * 0.1}s;
            `;
            document.body.appendChild(ripple);
            setTimeout(() => ripple.remove(), 800);
        }

        // Create sparkle particles
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'click-sparkle';
            sparkle.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 4px;
                height: 4px;
                background: ${['#ff0050', '#0088cc', '#ff0000', '#ffffff'][i % 4]};
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                animation: sparkleBurst 1s ease-out forwards;
            `;
            document.body.appendChild(sparkle);

            const angle = (Math.PI * 2 * i) / 8;
            const distance = 100;
            sparkle.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
            sparkle.style.setProperty('--ty', Math.sin(angle) * distance + 'px');

            setTimeout(() => sparkle.remove(), 1000);
        }
    }

    // Auto popup after 20 seconds
    setTimeout(function() {
        const popup = document.getElementById('auto-popup');
        popup.classList.add('show');
    }, 20000);

    // Close popup function
    window.closePopup = function() {
        const popup = document.getElementById('auto-popup');
        popup.classList.remove('show');
    };

    // Close popup when clicking outside
    document.getElementById('auto-popup').addEventListener('click', function(e) {
        if (e.target === this) {
            closePopup();
        }
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});
