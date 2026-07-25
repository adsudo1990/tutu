// ========================================
// DATA LOADING & RENDERING
// ========================================

// Cargar datos del JSON
async function loadContent() {
    try {
        const response = await fetch('data/content.json');
        const data = await response.json();
        renderContent(data);
        initializeInteractions();
    } catch (error) {
        console.error('Error loading content:', error);
        // Fallback con datos básicos si falla la carga
        initializeInteractions();
    }
}

function renderContent(data) {
    // Renderizar Pain Points
    const painPointsGrid = document.getElementById('painPoints');
    if (painPointsGrid) {
        painPointsGrid.innerHTML = data.painPoints.map(point => `
            <div class="pain-card reveal" style="animation-delay: ${point.id * 0.1}s">
                <span class="pain-card-icon">${point.icon}</span>
                <h3>${point.title}</h3>
                <p>${point.description}</p>
            </div>
        `).join('');
    }

    // Renderizar Features
    const featuresGrid = document.getElementById('featuresGrid');
    if (featuresGrid) {
        featuresGrid.innerHTML = data.features.map(feature => `
            <div class="feature-card reveal" style="animation-delay: ${feature.id * 0.08}s">
                <span class="feature-icon">${feature.icon}</span>
                <h3>${feature.title}</h3>
                <p>${feature.description}</p>
            </div>
        `).join('');
    }

    // Renderizar Pricing
    const pricingGrid = document.getElementById('pricingGrid');
    if (pricingGrid) {
        pricingGrid.innerHTML = data.plans.map((plan, index) => `
            <div class="pricing-card ${plan.featured ? 'featured' : ''} reveal" style="animation-delay: ${index * 0.1}s">
                ${plan.featured ? `<div class="pricing-badge">MAS ELEGIDO</div>` : ''}
                <div class="pricing-header">
                    <h3>${plan.name}</h3>
                    <div class="pricing-price">$${plan.price.toLocaleString('es-CO')}</div>
                    <div class="pricing-period">/mes</div>
                    <p class="pricing-description">${plan.description}</p>
                </div>
                <div class="pricing-highlight">Ahorras $${plan.yearlyDiscount.toLocaleString('es-CO')} al año</div>
                <ul class="pricing-features">
                    ${plan.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <button class="btn-primary">Solicitar Demo</button>
            </div>
        `).join('');
    }

    // Renderizar Testimonios
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    if (testimonialsGrid) {
        testimonialsGrid.innerHTML = data.testimonials.map((testimonial, index) => `
            <div class="testimonial-card reveal" style="animation-delay: ${index * 0.08}s">
                <p class="testimonial-text">"${testimonial.text}"</p>
                <div class="testimonial-author">
                    <div class="testimonial-avatar" style="background: ${testimonial.color}">
                        ${testimonial.avatar}
                    </div>
                    <div>
                        <div class="testimonial-author-name">${testimonial.author}</div>
                        <div class="testimonial-author-company">${testimonial.company} · ${testimonial.city}</div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Renderizar FAQ
    const faqList = document.getElementById('faqList');
    if (faqList) {
        faqList.innerHTML = data.faqs.map((faq, index) => `
            <div class="faq-item reveal" style="animation-delay: ${index * 0.05}s">
                <button class="faq-question">
                    <span>${faq.question}</span>
                    <span class="faq-chevron">▼</span>
                </button>
                <div class="faq-answer">
                    <p>${faq.answer}</p>
                </div>
            </div>
        `).join('');
    }
}

// ========================================
// INTERACTIVE FEATURES
// ========================================

function initializeInteractions() {
    // FAQ Accordion
    setupFAQAccordion();
    
    // Scroll animations
    setupScrollAnimations();
    
    // Button interactions
    setupButtonInteractions();
    
    // Dashboard metrics animation
    animateDashboardMetrics();
}

function setupFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Cerrar otros items
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                }
            });
            
            // Toggle actual item
            item.classList.toggle('active');
        });
    });
}

// ========================================
// SCROLL ANIMATIONS
// ========================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = entry.target.style.animation;
            }
        });
    }, observerOptions);

    // Observar elementos con clase 'reveal'
    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
}

// ========================================
// BUTTON INTERACTIONS
// ========================================

function setupButtonInteractions() {
    const demoButtons = document.querySelectorAll('.btn-primary');
    
    demoButtons.forEach(button => {
        button.addEventListener('click', () => {
            const whatsappNumber = '+573236696888';
            const message = encodeURIComponent('Hola, me gustaría solicitar una demo gratis de DaliWash !🚗✨');
            window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
        });
    });

    // Smooth scroll para nav links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// DASHBOARD METRICS ANIMATION
// ========================================

function animateDashboardMetrics() {
    const metrics = document.querySelectorAll('.metric-value');
    
    metrics.forEach(metric => {
        const finalValue = parseInt(metric.dataset.value);
        const isPrice = finalValue > 10000;
        
        animateCounter(metric, finalValue, isPrice);
    });
}

function animateCounter(element, finalValue, isPrice = false) {
    const duration = 2000;
    const startValue = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const currentValue = Math.floor(startValue + (finalValue - startValue) * easeOutCubic(progress));
        
        if (isPrice) {
            element.textContent = '$' + currentValue.toLocaleString('es-CO');
        } else {
            element.textContent = currentValue;
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

// ========================================
// NAVBAR EFFECTS
// ========================================

function setupNavbarEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            navbar.style.boxShadow = 'var(--shadow-md)';
        } else {
            navbar.style.boxShadow = 'var(--shadow-sm)';
        }

        lastScrollTop = scrollTop;
    });
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚗 DaliWash v2 iniciando...');
    loadContent();
    setupNavbarEffects();
});

// ========================================
// UTILITY: Detectar si se está en viewport
// ========================================

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}
