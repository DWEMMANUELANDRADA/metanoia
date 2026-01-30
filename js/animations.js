// Animations JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            }
        });
    }, observerOptions);
    
    // Observe elements to animate
    const elementsToAnimate = document.querySelectorAll(
        '.course-card, .value-item, .about-img, .about-text, .section-content, ' +
        '.process-step, .payment-method, .form-group, .footer-logo, .footer-links, .footer-contact'
    );
    
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
    
    // Efecto de escritura para el título principal
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Iniciar efecto después de un breve retraso
        setTimeout(typeWriter, 500);
    }
    
    // Contador animado para estadísticas (ejemplo)
    const stats = [
        { element: null, target: 10, suffix: '+', text: 'Años de experiencia' },
        { element: null, target: 500, suffix: '+', text: 'Estudiantes graduados' },
        { element: null, target: 15, suffix: '', text: 'Cursos activos' },
        { element: null, target: 20, suffix: '+', text: 'Profesores expertos' }
    ];
    
    // Crear sección de estadísticas si no existe
    const aboutSection = document.getElementById('acerca');
    if (aboutSection && !document.getElementById('stats-section')) {
        const statsHTML = `
            <div class="stats-section" id="stats-section">
                <div class="container">
                    <div class="stats-grid">
                        ${stats.map(stat => `
                            <div class="stat-item">
                                <div class="stat-number" data-target="${stat.target}">0${stat.suffix}</div>
                                <div class="stat-text">${stat.text}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        aboutSection.insertAdjacentHTML('afterend', statsHTML);
        
        // Estilos para la sección de estadísticas
        const statsStyle = document.createElement('style');
        statsStyle.textContent = `
            .stats-section {
                background: linear-gradient(to right, var(--primary), var(--secondary));
                color: white;
                padding: 60px 0;
            }
            
            .stats-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 30px;
                text-align: center;
            }
            
            .stat-item {
                padding: 20px;
            }
            
            .stat-number {
                font-size: 3rem;
                font-weight: bold;
                margin-bottom: 10px;
                font-family: 'Montserrat', sans-serif;
            }
            
            .stat-text {
                font-size: 1.1rem;
                opacity: 0.9;
            }
        `;
        document.head.appendChild(statsStyle);
        
        // Inicializar contadores
        stats.forEach((stat, index) => {
            stat.element = document.querySelectorAll('.stat-number')[index];
        });
        
        // Animar contadores al hacer scroll
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    stats.forEach(stat => {
                        animateCounter(stat.element, stat.target, stat.suffix);
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(document.getElementById('stats-section'));
    }
    
    // Función para animar contadores
    function animateCounter(element, target, suffix) {
        let current = 0;
        const increment = target / 50; // 50 pasos para la animación
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 30);
    }
    
    // Efecto de hover en tarjetas de cursos
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px)';
        });
    });
    
    // Efecto de parallax en hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-background');
        
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Animación para botones
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efecto de carga para imágenes
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Añadir clase para transición
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        // Cuando la imagen se carga
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Si la imagen ya está cargada
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
    
    // Animación para elementos del formulario
    const formInputs = document.querySelectorAll('.form-control');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-5px)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
    
    // Efecto de onda en botones (ripple effect)
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Crear elemento de onda
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.7);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
            `;
            
            this.appendChild(ripple);
            
            // Remover después de la animación
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Añadir estilo para la animación ripple
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .btn {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(rippleStyle);
});