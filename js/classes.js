// JavaScript para la funcionalidad de acceso a clases

document.addEventListener('DOMContentLoaded', function() {
    // Elementos principales
    const classAccessBtns = document.querySelectorAll('.btn-class-access, .btn-class-access-mobile, .btn-success');
    const loginForms = {
        student: document.getElementById('login-estudiante'),
        teacher: document.getElementById('login-profesor'),
        admin: document.getElementById('login-admin')
    };
    const closeLoginBtns = document.querySelectorAll('.close-login');
    const accessMethodCards = document.querySelectorAll('.access-method-card');
    const loginLinks = document.querySelectorAll('.access-btn');
    
    // Botón de acceso rápido flotante
    createQuickAccessButton();
    
    // Función para crear botón de acceso rápido
    function createQuickAccessButton() {
        const quickAccess = document.createElement('div');
        quickAccess.className = 'access-quick';
        quickAccess.innerHTML = `
            <a href="#acceso-clases" class="access-quick-btn">
                <i class="fas fa-chalkboard-teacher"></i>
            </a>
        `;
        document.body.appendChild(quickAccess);
        
        // Agregar funcionalidad al botón
        quickAccess.querySelector('a').addEventListener('click', function(e) {
            e.preventDefault();
            scrollToSection('#acceso-clases');
        });
    }
    
    // Funcionalidad para botones de acceso a clases
    classAccessBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            scrollToSection('#acceso-clases');
        });
    });
    
    // Funcionalidad para las tarjetas de acceso
    accessMethodCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('access-btn')) {
                const btn = this.querySelector('.access-btn');
                if (btn) btn.click();
            }
        });
    });
    
    // Funcionalidad para los enlaces de login
    loginLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            showLoginForm(targetId);
        });
    });
    
    // Funcionalidad para cerrar formularios de login
    closeLoginBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            hideAllLoginForms();
        });
    });
    
    // Mostrar formulario de login específico
    function showLoginForm(formId) {
        // Ocultar todos los formularios primero
        hideAllLoginForms();
        
        // Mostrar el formulario solicitado
        switch(formId) {
            case 'login-estudiante':
                loginForms.student.style.display = 'block';
                break;
            case 'login-profesor':
                loginForms.teacher.style.display = 'block';
                break;
            case 'login-admin':
                loginForms.admin.style.display = 'block';
                break;
        }
        
        // Scroll al formulario
        setTimeout(() => {
            const formElement = document.getElementById(formId);
            if (formElement) {
                formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 100);
    }
    
    // Ocultar todos los formularios de login
    function hideAllLoginForms() {
        Object.values(loginForms).forEach(form => {
            if (form) form.style.display = 'none';
        });
    }
    
    // Funcionalidad para mostrar/ocultar contraseñas
    const passwordToggles = document.querySelectorAll('.password-toggle i');
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const inputId = this.id.replace('toggle', '').toLowerCase();
            const passwordInput = document.getElementById(inputId);
            
            if (passwordInput) {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    this.classList.remove('fa-eye');
                    this.classList.add('fa-eye-slash');
                } else {
                    passwordInput.type = 'password';
                    this.classList.remove('fa-eye-slash');
                    this.classList.add('fa-eye');
                }
            }
        });
    });
    
    // Manejo de formularios de login
    const loginFormsElements = {
        student: document.getElementById('studentLoginForm'),
        teacher: document.getElementById('teacherLoginForm'),
        admin: document.getElementById('adminLoginForm')
    };
    
    // Formulario de estudiante
    if (loginFormsElements.student) {
        loginFormsElements.student.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin('student', this);
        });
    }
    
    // Formulario de profesor
    if (loginFormsElements.teacher) {
        loginFormsElements.teacher.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin('teacher', this);
        });
    }
    
    // Formulario de administrador
    if (loginFormsElements.admin) {
        loginFormsElements.admin.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin('admin', this);
        });
    }
    
    // Función para manejar el login
    function handleLogin(userType, form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Mostrar estado de carga
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verificando...';
        submitBtn.disabled = true;
        
        // Simular proceso de autenticación
        setTimeout(() => {
            // Credenciales de demostración
            let isValid = false;
            let message = '';
            
            switch(userType) {
                case 'student':
                    isValid = form.querySelector('#studentEmail').value === 'demo@estudiante.com' && 
                              form.querySelector('#studentPassword').value === 'demo123';
                    message = isValid ? 
                        '¡Bienvenido estudiante! Redirigiendo a tu panel...' :
                        'Credenciales incorrectas. Usa: demo@estudiante.com / demo123';
                    break;
                    
                case 'teacher':
                    isValid = form.querySelector('#teacherEmail').value === 'profesor@academia.com' && 
                              form.querySelector('#teacherPassword').value === 'profesor123';
                    message = isValid ? 
                        '¡Bienvenido profesor! Accediendo al panel de enseñanza...' :
                        'Credenciales incorrectas. Usa: profesor@academia.com / profesor123';
                    break;
                    
                case 'admin':
                    isValid = form.querySelector('#adminUsername').value === 'admin' && 
                              form.querySelector('#adminPassword').value === 'admin123';
                    message = isValid ? 
                        '¡Acceso administrativo concedido! Redirigiendo al panel de control...' :
                        'Credenciales incorrectas. Usa: admin / admin123';
                    break;
            }
            
            if (isValid) {
                // Simular redirección exitosa
                submitBtn.innerHTML = '<i class="fas fa-check"></i> ¡Acceso concedido!';
                submitBtn.style.backgroundColor = 'var(--success)';
                
                // Simular redirección después de 1.5 segundos
                setTimeout(() => {
                    showPlatformDemo(userType);
                }, 1500);
            } else {
                // Mostrar error
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                alert(message);
            }
        }, 2000);
    }
    
    // Función para mostrar demo de la plataforma
    function showPlatformDemo(userType) {
        // Crear overlay para la demo
        const demoOverlay = document.createElement('div');
        demoOverlay.className = 'platform-demo-overlay';
        demoOverlay.innerHTML = `
            <div class="platform-demo">
                <div class="demo-header">
                    <h3><i class="fas fa-chalkboard-teacher"></i> Demo de Plataforma Educativa</h3>
                    <button class="close-demo"><i class="fas fa-times"></i></button>
                </div>
                <div class="demo-content">
                    <div class="demo-info">
                        <h4>¡Bienvenido a la plataforma educativa!</h4>
                        <p>Esta es una demostración de cómo se vería el panel de ${getUserTypeName(userType)}.</p>
                        <p>En una implementación real, aquí encontrarías:</p>
                        <ul>
                            <li>Panel de control personalizado</li>
                            <li>Lista de cursos activos</li>
                            <li>Calendario de clases</li>
                            <li>Material de estudio</li>
                            <li>Herramientas de comunicación</li>
                            <li>Reportes de progreso</li>
                        </ul>
                        <p class="demo-note"><i class="fas fa-info-circle"></i> Esta es solo una demostración. La plataforma real se integraría con un sistema de gestión de aprendizaje (LMS).</p>
                    </div>
                    <div class="demo-screenshot">
                        <div class="screenshot-placeholder">
                            <i class="fas fa-laptop"></i>
                            <p>Vista previa del panel de ${getUserTypeName(userType)}</p>
                        </div>
                    </div>
                </div>
                <div class="demo-footer">
                    <button class="btn btn-primary" id="exploreDemo">Explorar Demo</button>
                    <button class="btn btn-secondary close-demo-btn">Cerrar Demo</button>
                </div>
            </div>
        `;
        
        // Estilos para la demo
        const demoStyles = document.createElement('style');
        demoStyles.textContent = `
            .platform-demo-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            }
            
            .platform-demo {
                background: white;
                border-radius: var(--radius);
                width: 90%;
                max-width: 1000px;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
                animation: slideUp 0.4s ease;
            }
            
            .demo-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 25px 30px;
                background: linear-gradient(135deg, var(--primary), var(--secondary));
                color: white;
                border-radius: var(--radius) var(--radius) 0 0;
            }
            
            .demo-header h3 {
                margin: 0;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .close-demo {
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.2rem;
                transition: var(--transition);
            }
            
            .close-demo:hover {
                background: rgba(255, 255, 255, 0.3);
                transform: rotate(90deg);
            }
            
            .demo-content {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 40px;
                padding: 40px;
            }
            
            .demo-info h4 {
                color: var(--primary);
                margin-bottom: 20px;
                font-size: 1.4rem;
            }
            
            .demo-info ul {
                margin: 20px 0;
                padding-left: 20px;
            }
            
            .demo-info li {
                margin-bottom: 10px;
                color: #555;
            }
            
            .demo-note {
                background: #e3f2fd;
                padding: 15px;
                border-radius: var(--radius);
                border-left: 4px solid var(--info);
                margin-top: 25px;
                color: #1565c0;
            }
            
            .demo-note i {
                margin-right: 8px;
            }
            
            .screenshot-placeholder {
                background: linear-gradient(135deg, #f5f5f5, #e0e0e0);
                border-radius: var(--radius);
                height: 300px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                color: #666;
                border: 2px dashed #ccc;
            }
            
            .screenshot-placeholder i {
                font-size: 4rem;
                margin-bottom: 20px;
                color: var(--primary);
            }
            
            .demo-footer {
                padding: 25px 30px;
                background: #f8f9fa;
                border-top: 1px solid #eee;
                display: flex;
                justify-content: flex-end;
                gap: 15px;
                border-radius: 0 0 var(--radius) var(--radius);
            }
            
            .close-demo-btn {
                background: #6c757d;
                color: white;
            }
            
            .close-demo-btn:hover {
                background: #5a6268;
            }
            
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        
        document.head.appendChild(demoStyles);
        document.body.appendChild(demoOverlay);
        
        // Funcionalidad de cierre
        const closeDemoBtns = demoOverlay.querySelectorAll('.close-demo, .close-demo-btn');
        closeDemoBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                demoOverlay.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    demoOverlay.remove();
                    demoStyles.remove();
                }, 300);
            });
        });
        
        // Funcionalidad para explorar demo
        const exploreBtn = demoOverlay.querySelector('#exploreDemo');
        if (exploreBtn) {
            exploreBtn.addEventListener('click', () => {
                alert('En una implementación real, aquí se cargaría la plataforma educativa completa con todas sus funcionalidades.');
            });
        }
        
        // Agregar animación de salida
        const fadeOutStyle = document.createElement('style');
        fadeOutStyle.textContent = `
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(fadeOutStyle);
    }
    
    // Función auxiliar para obtener nombre del tipo de usuario
    function getUserTypeName(userType) {
        switch(userType) {
            case 'student': return 'estudiante';
            case 'teacher': return 'profesor';
            case 'admin': return 'administrador';
            default: return 'usuario';
        }
    }
    
    // Función para scroll suave a sección
    function scrollToSection(sectionId) {
        const section = document.querySelector(sectionId);
        if (section) {
            window.scrollTo({
                top: section.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    }
    
    // Cerrar formularios al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('login-form-container')) {
            hideAllLoginForms();
        }
    });
    
    // Prevenir cierre al hacer clic dentro del formulario
    document.querySelectorAll('.login-form').forEach(form => {
        form.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
});