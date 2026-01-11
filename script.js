// ===================================
// DSWP Website - Enhanced JavaScript
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initSmoothScroll();
    initNavbarScroll();
    initScrollAnimations();
    initCharts();
    initAccordions();
});

// ===================================
// Accordion Functionality
// ===================================

function initAccordions() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        
        header.addEventListener('click', () => {
            toggleAccordion(header);
        });
    });
}

function toggleAccordion(header) {
    const content = header.nextElementSibling;
    const arrow = header.querySelector('.accordion-arrow');
    const isActive = content.classList.contains('active');
    
    // Close all other accordions
    document.querySelectorAll('.accordion-content').forEach(item => {
        if (item !== content) {
            item.classList.remove('active');
            item.style.maxHeight = null;
            const itemArrow = item.previousElementSibling.querySelector('.accordion-arrow');
            if (itemArrow) {
                itemArrow.textContent = '▼';
            }
        }
    });
    
    // Toggle current accordion
    if (isActive) {
        content.classList.remove('active');
        content.style.maxHeight = null;
        arrow.textContent = '▼';
    } else {
        content.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
        arrow.textContent = '▲';
    }
}

// ===================================
// Navbar Scroll Effect
// ===================================
// Mobile Menu Toggle
// ===================================

function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (!mobileMenuBtn || !navMenu) return;

    let isMenuOpen = false;

    mobileMenuBtn.addEventListener('click', function() {
        isMenuOpen = !isMenuOpen;

        if (isMenuOpen) {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'rgba(13, 31, 26, 0.98)';
            navMenu.style.backdropFilter = 'blur(20px)';
            navMenu.style.padding = '2rem';
            navMenu.style.borderTop = '1px solid rgba(0, 245, 212, 0.1)';
            navMenu.style.borderRadius = '0 0 24px 24px';
            navMenu.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.5)';
            
            // Animate hamburger to X
            mobileMenuBtn.querySelector('span:nth-child(1)').style.transform = 'rotate(45deg) translate(6px, 6px)';
            mobileMenuBtn.querySelector('span:nth-child(2)').style.opacity = '0';
            mobileMenuBtn.querySelector('span:nth-child(3)').style.transform = 'rotate(-45deg) translate(5px, -6px)';
        } else {
            navMenu.style.display = '';
            navMenu.style.flexDirection = '';
            navMenu.style.position = '';
            navMenu.style.top = '';
            navMenu.style.left = '';
            navMenu.style.right = '';
            navMenu.style.background = '';
            navMenu.style.backdropFilter = '';
            navMenu.style.padding = '';
            navMenu.style.borderTop = '';
            navMenu.style.borderRadius = '';
            navMenu.style.boxShadow = '';
            
            // Reset hamburger
            mobileMenuBtn.querySelector('span:nth-child(1)').style.transform = '';
            mobileMenuBtn.querySelector('span:nth-child(2)').style.opacity = '1';
            mobileMenuBtn.querySelector('span:nth-child(3)').style.transform = '';
        }
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) {
                mobileMenuBtn.click();
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (isMenuOpen && !mobileMenuBtn.contains(e.target) && !navMenu.contains(e.target)) {
            mobileMenuBtn.click();
        }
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
                const offsetTop = targetElement.offsetTop - 100;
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
// Scroll Animations with Stagger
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
                
                // For stagger containers, ensure children animate
                if (entry.target.classList.contains('stagger-container')) {
                    entry.target.classList.add('visible');
                }
            }
        });
    }, observerOptions);

    // Observe all scroll-reveal elements
    document.querySelectorAll('.scroll-reveal, .stagger-container').forEach(el => {
        observer.observe(el);
    });
}

// ===================================
// Mouse Tracking for Cards
// ===================================

function initMouseTracking() {
    const cards = document.querySelectorAll('.metric-card, .stat-card, .insight-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });
}

// ===================================
// Initialize Charts with New Colors
// ===================================

function initCharts() {
    // Chart.js global defaults
    Chart.defaults.color = '#94b5a5';
    Chart.defaults.borderColor = 'rgba(0, 245, 212, 0.1)';
    Chart.defaults.font.family = "'Instrument Serif', 'Georgia', serif";
    
    const chartColors = {
        cyan: 'rgba(0, 245, 212, 0.7)',
        cyanBorder: 'rgba(0, 245, 212, 1)',
        indigo: 'rgba(79, 70, 229, 0.7)',
        indigoBorder: 'rgba(79, 70, 229, 1)',
        amber: 'rgba(255, 149, 0, 0.7)',
        amberBorder: 'rgba(255, 149, 0, 1)',
        rose: 'rgba(255, 107, 107, 0.7)',
        roseBorder: 'rgba(255, 107, 107, 1)',
        teal: 'rgba(13, 74, 74, 0.7)',
        tealBorder: 'rgba(13, 74, 74, 1)',
        bg: 'rgba(13, 31, 26, 0.95)',
        text: '#e8f5f0'
    };

    // TSO Zone Chart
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
                        chartColors.cyan,
                        chartColors.indigo,
                        chartColors.amber,
                        chartColors.rose
                    ],
                    borderColor: [
                        chartColors.cyanBorder,
                        chartColors.indigoBorder,
                        chartColors.amberBorder,
                        chartColors.roseBorder
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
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
                        borderColor: chartColors.cyanBorder,
                        borderWidth: 2,
                        padding: 16,
                        titleFont: {
                            family: "'Syne', sans-serif",
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: "'Instrument Serif', serif",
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
                            color: 'rgba(0, 245, 212, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            callback: function(value) {
                                return (value / 1000) + 'k';
                            },
                            font: {
                                family: "'Syne', sans-serif"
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
                                family: "'Syne', sans-serif",
                                size: 12,
                                weight: '500'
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

    // Feature Importance Chart
    const featureCtx = document.getElementById('featureChart');
    if (featureCtx) {
        new Chart(featureCtx, {
            type: 'bar',
            data: {
                labels: ['Wind Speed', 'Wind Power', 'Wind Potential', 'Temperature', 'Surface Pressure'],
                datasets: [{
                    label: 'Correlation Coefficient',
                    data: [0.95, 0.92, 0.88, -0.45, -0.38],
                    backgroundColor: function(context) {
                        const value = context.raw;
                        return value >= 0 ? chartColors.cyan : chartColors.rose;
                    },
                    borderColor: function(context) {
                        const value = context.raw;
                        return value >= 0 ? chartColors.cyanBorder : chartColors.roseBorder;
                    },
                    borderWidth: 2,
                    borderRadius: 6,
                    borderSkipped: false
                }]
            },
            options: {
                indexAxis: 'y',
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
                        borderColor: chartColors.cyanBorder,
                        borderWidth: 2,
                        padding: 16,
                        titleFont: {
                            family: "'Syne', sans-serif",
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: "'Instrument Serif', serif",
                            size: 13
                        },
                        callbacks: {
                            label: function(context) {
                                return `Correlation: ${context.parsed.x.toFixed(2)}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 245, 212, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: "'Syne', sans-serif"
                            }
                        }
                    },
                    y: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: "'Syne', sans-serif",
                                size: 13,
                                weight: '500'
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

     // Error Rate Chart
     const errorCtx = document.getElementById('errorChart');
     if (errorCtx) {
         new Chart(errorCtx, {
             type: 'bar',
             data: {
                 labels: ['50 Hertz', 'Amprion', 'TransnetBW'],
                 datasets: [{
                     label: 'Error Rate (%)',
                     data: [5.83, 4.81, 4.96],
                     backgroundColor: [
                         chartColors.cyan,
                         chartColors.indigo,
                         chartColors.amber
                     ],
                     borderColor: [
                         chartColors.cyanBorder,
                         chartColors.indigoBorder,
                         chartColors.amberBorder
                     ],
                     borderWidth: 2,
                     borderRadius: 8,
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
                        borderColor: chartColors.cyanBorder,
                        borderWidth: 2,
                        padding: 16,
                        titleFont: {
                            family: "'Syne', sans-serif",
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: "'Instrument Serif', serif",
                            size: 13
                        },
                        callbacks: {
                            label: function(context) {
                                return `${context.parsed.y}% error rate`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 245, 212, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            },
                            font: {
                                family: "'Syne', sans-serif"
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
                                family: "'Syne', sans-serif",
                                size: 12,
                                weight: '500'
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

     // R² Score Chart
     const r2Ctx = document.getElementById('r2Chart');
     if (r2Ctx) {
         new Chart(r2Ctx, {
             type: 'bar',
             data: {
                 labels: ['50 Hertz', 'Amprion', 'TransnetBW'],
                 datasets: [{
                     label: 'R² Score',
                     data: [0.7781, 0.8387, 0.8844],
                     backgroundColor: [
                         chartColors.cyan,
                         chartColors.indigo,
                         chartColors.amber
                     ],
                     borderColor: [
                         chartColors.cyanBorder,
                         chartColors.indigoBorder,
                         chartColors.amberBorder
                     ],
                     borderWidth: 2,
                     borderRadius: 8,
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
                        borderColor: chartColors.indigoBorder,
                        borderWidth: 2,
                        padding: 16,
                        titleFont: {
                            family: "'Syne', sans-serif",
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: "'Instrument Serif', serif",
                            size: 13
                        },
                        callbacks: {
                            label: function(context) {
                                return `R² Score: ${context.parsed.y.toFixed(4)}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 1,
                        grid: {
                            color: 'rgba(0, 245, 212, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: "'Syne', sans-serif"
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
                                family: "'Syne', sans-serif",
                                size: 12,
                                weight: '500'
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
                    borderColor: chartColors.cyanBorder,
                    backgroundColor: (context) => {
                        const ctx = context.chart.ctx;
                        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                        gradient.addColorStop(0, 'rgba(0, 245, 212, 0.3)');
                        gradient.addColorStop(1, 'rgba(0, 245, 212, 0.0)');
                        return gradient;
                    },
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: chartColors.bg,
                    pointBorderColor: chartColors.cyanBorder,
                    pointBorderWidth: 3,
                    pointRadius: 6,
                    pointHoverRadius: 9,
                    pointHoverBackgroundColor: chartColors.cyan,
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
                        borderColor: chartColors.cyanBorder,
                        borderWidth: 2,
                        padding: 16,
                        titleFont: {
                            family: "'Syne', sans-serif",
                            size: 14,
                            weight: '600'
                        },
                        bodyFont: {
                            family: "'Instrument Serif', serif",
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
                            color: 'rgba(0, 245, 212, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: "'Syne', sans-serif"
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
                                family: "'Syne', sans-serif",
                                size: 12,
                                weight: '500'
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
