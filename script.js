// ===================================
// DSWP Wind Energy Website
// Enhanced JavaScript with Wind Particles
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initWindParticles();
    initMobileMenu();
    initSmoothScroll();
    initNavbarScroll();
    initScrollAnimations();
    initCharts();
});

// ===================================
// Wind Particle Canvas Animation
// ===================================

function initWindParticles() {
    const canvas = document.getElementById('windCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let scrollSpeed = 0;
    let lastScrollY = 0;

    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track scroll speed
    window.addEventListener('scroll', () => {
        const currentScrollY = window.pageYOffset;
        scrollSpeed = Math.abs(currentScrollY - lastScrollY);
        lastScrollY = currentScrollY;
    });

    // Particle class
    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.5 + 0.1;
            this.speedY = (Math.random() - 0.5) * 0.2;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.color = this.getRandomColor();
        }

        getRandomColor() {
            const colors = [
                'rgba(255, 107, 53,',  // Orange
                'rgba(230, 57, 70,',    // Pink
                'rgba(123, 44, 191,',   // Purple
                'rgba(67, 97, 238,',    // Indigo
                'rgba(6, 182, 212,'     // Teal
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            // Base movement
            this.x += this.speedX + (scrollSpeed * 0.02);
            this.y += this.speedY;

            // Reset particle if it goes off screen
            if (this.x > canvas.width + 10) {
                this.x = -10;
                this.y = Math.random() * canvas.height;
            }
            if (this.x < -10) {
                this.x = canvas.width + 10;
                this.y = Math.random() * canvas.height;
            }
            if (this.y > canvas.height + 10) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
            }
            if (this.y < -10) {
                this.y = canvas.height + 10;
                this.x = Math.random() * canvas.width;
            }

            // Decay scroll speed influence
            scrollSpeed *= 0.95;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.opacity + ')';
            ctx.fill();

            // Draw trail
            if (scrollSpeed > 1) {
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(this.x - (scrollSpeed * 2), this.y);
                ctx.strokeStyle = this.color + (this.opacity * 0.3) + ')';
                ctx.lineWidth = this.size;
                ctx.stroke();
            }
        }
    }

    // Create particles
    const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw connections between nearby particles
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    const opacity = (1 - distance / 100) * 0.15;
                    ctx.strokeStyle = `rgba(255, 107, 53, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// ===================================
// Mobile Menu Toggle
// ===================================

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (!menuToggle || !navLinks) return;

    let isMenuOpen = false;

    menuToggle.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;

        if (isMenuOpen) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'rgba(10, 10, 10, 0.98)';
            navLinks.style.backdropFilter = 'blur(20px)';
            navLinks.style.padding = '2rem';
            navLinks.style.borderTop = '1px solid rgba(255, 107, 53, 0.2)';

            // Animate hamburger to X
            menuToggle.children[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            menuToggle.children[1].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            navLinks.style.display = '';
            navLinks.style.flexDirection = '';
            navLinks.style.position = '';
            navLinks.style.top = '';
            navLinks.style.left = '';
            navLinks.style.right = '';
            navLinks.style.background = '';
            navLinks.style.backdropFilter = '';
            navLinks.style.padding = '';
            navLinks.style.borderTop = '';

            // Reset hamburger
            menuToggle.children[0].style.transform = '';
            menuToggle.children[1].style.transform = '';
        }
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) {
                menuToggle.click();
            }
        });
    });
}

// ===================================
// Smooth Scroll
// ===================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// Navbar Scroll Effect
// ===================================

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const scrollBtn = createScrollToTopButton();

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Show/hide scroll to top button
        if (currentScroll > 600) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }

        lastScroll = currentScroll;
    });

    // Scroll to top functionality
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function createScrollToTopButton() {
    const btn = document.createElement('button');
    btn.className = 'scroll-to-top';
    btn.innerHTML = '↑';
    btn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(btn);
    return btn;
}

// ===================================
// Scroll Animations
// ===================================

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const elementsToAnimate = document.querySelectorAll(`
        .section,
        .overview-card,
        .source-block,
        .notebook-link,
        .step-item,
        .weather-card,
        .eda-card,
        .feature-block,
        .finding-card,
        .stat-card
    `);

    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add visible class styles
    const style = document.createElement('style');
    style.textContent = `
        .section.visible,
        .overview-card.visible,
        .source-block.visible,
        .notebook-link.visible,
        .step-item.visible,
        .weather-card.visible,
        .eda-card.visible,
        .feature-block.visible,
        .finding-card.visible,
        .stat-card.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// ===================================
// Charts with Bold Colors
// ===================================

function initCharts() {
    Chart.defaults.color = '#f5f5f5';
    Chart.defaults.borderColor = 'rgba(255, 107, 53, 0.1)';
    Chart.defaults.font.family = "'JetBrains Mono', monospace";

    const chartColors = {
        orange: 'rgba(255, 107, 53, 0.8)',
        orangeBorder: 'rgb(255, 107, 53)',
        pink: 'rgba(230, 57, 70, 0.8)',
        pinkBorder: 'rgb(230, 57, 70)',
        purple: 'rgba(123, 44, 191, 0.8)',
        purpleBorder: 'rgb(123, 44, 191)',
        indigo: 'rgba(67, 97, 238, 0.8)',
        indigoBorder: 'rgb(67, 97, 238)',
        teal: 'rgba(6, 182, 212, 0.8)',
        tealBorder: 'rgb(6, 182, 212)',
        bg: 'rgba(10, 10, 10, 0.95)',
        text: '#f5f5f5'
    };

    // TSO Chart
    const tsoCtx = document.getElementById('tsoChart');
    if (tsoCtx) {
        new Chart(tsoCtx, {
            type: 'bar',
            data: {
                labels: ['TenneT', '50Hertz', 'Amprion', 'TransnetBW'],
                datasets: [{
                    label: 'Peak Capacity (MW)',
                    data: [16000, 16000, 9500, 1500],
                    backgroundColor: [
                        chartColors.orange,
                        chartColors.pink,
                        chartColors.purple,
                        chartColors.indigo
                    ],
                    borderColor: [
                        chartColors.orangeBorder,
                        chartColors.pinkBorder,
                        chartColors.purpleBorder,
                        chartColors.indigoBorder
                    ],
                    borderWidth: 2,
                    borderRadius: 0,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: chartColors.bg,
                        titleColor: chartColors.text,
                        bodyColor: chartColors.text,
                        borderColor: chartColors.orangeBorder,
                        borderWidth: 2,
                        padding: 16,
                        titleFont: {
                            family: "'Anton', sans-serif",
                            size: 14,
                            weight: 400
                        },
                        bodyFont: {
                            family: "'JetBrains Mono', monospace",
                            size: 13
                        },
                        callbacks: {
                            label: function(context) {
                                return `${context.parsed.y.toLocaleString()} MW`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 107, 53, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            callback: function(value) {
                                return (value / 1000) + 'k';
                            },
                            font: {
                                family: "'JetBrains Mono', monospace"
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: "'Anton', sans-serif",
                                size: 12,
                                weight: 400
                            }
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }

    // Growth Chart
    const growthCtx = document.getElementById('growthChart');
    if (growthCtx) {
        new Chart(growthCtx, {
            type: 'line',
            data: {
                labels: ['2015', '2016', '2017', '2018', '2019', '2020'],
                datasets: [{
                    label: 'Wind Energy (TWh)',
                    data: [77.2, 95.5, 111.1, 114.1, 123.8, 93.2],
                    borderColor: chartColors.orangeBorder,
                    backgroundColor: function(context) {
                        const ctx = context.chart.ctx;
                        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                        gradient.addColorStop(0, 'rgba(255, 107, 53, 0.3)');
                        gradient.addColorStop(1, 'rgba(255, 107, 53, 0.0)');
                        return gradient;
                    },
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: chartColors.bg,
                    pointBorderColor: chartColors.orangeBorder,
                    pointBorderWidth: 3,
                    pointRadius: 6,
                    pointHoverRadius: 9,
                    pointHoverBackgroundColor: chartColors.orange,
                    pointHoverBorderColor: chartColors.bg,
                    pointHoverBorderWidth: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: chartColors.bg,
                        titleColor: chartColors.text,
                        bodyColor: chartColors.text,
                        borderColor: chartColors.orangeBorder,
                        borderWidth: 2,
                        padding: 16,
                        titleFont: {
                            family: "'Anton', sans-serif",
                            size: 14,
                            weight: 400
                        },
                        bodyFont: {
                            family: "'JetBrains Mono', monospace",
                            size: 13
                        },
                        callbacks: {
                            label: function(context) {
                                return `${context.parsed.y} TWh`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 107, 53, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: "'JetBrains Mono', monospace"
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: "'Anton', sans-serif",
                                size: 12,
                                weight: 400
                            }
                        }
                    }
                },
                animation: {
                    duration: 2500,
                    easing: 'easeOutQuart'
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }
}

// ===================================
// Add hover effects to cards
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.stat-card, .overview-card, .eda-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;

            card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255, 107, 53, 0.1), rgba(255, 255, 255, 0.02))`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.background = 'rgba(255, 255, 255, 0.02)';
        });
    });
});
