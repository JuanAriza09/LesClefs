// MENÚ HAMBURGUESA
const menuToggle = document.getElementById('menuToggle');
const navFullscreen = document.getElementById('navFullscreen');
const navLinks = document.querySelectorAll('.nav-fullscreen a');



// Toggle del menú
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navFullscreen.classList.toggle('active');
    document.body.style.overflow = navFullscreen.classList.contains('active') ? 'hidden' : '';
});

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navFullscreen.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Cerrar menú con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navFullscreen.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navFullscreen.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// FORMULARIO DE CONTACTO

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const button = contactForm.querySelector('button[type="submit"]');
        const originalText = button.textContent;

        // Cambiar texto del botón
        button.textContent = 'Enviando...';
        button.disabled = true;

        try {
            // Simulación para desarrollo (elimina esto cuando tengas el backend)
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Crear mensaje con los datos del formulario
            const nombre = formData.get('nombre');
            const email = formData.get('email');
            const telefono = formData.get('telefono') || 'No proporcionado';
            const mensaje = formData.get('mensaje');

            // Opción 1: Enviar por WhatsApp
            const whatsappMessage = `Hola, soy ${nombre}.\n\nEmail: ${email}\nTeléfono: ${telefono}\n\nMensaje: ${mensaje}`;
            const whatsappUrl = `https://wa.me/573157739739?text=${encodeURIComponent(whatsappMessage)}`;
            
            // Opción 2: Enviar por Email
            const mailtoUrl = `mailto:lesclefsfoodesign@gmail.com?subject=Consulta desde la web&body=${encodeURIComponent(`Nombre: ${nombre}\nEmail: ${email}\nTeléfono: ${telefono}\n\nMensaje:\n${mensaje}`)}`;

            // Preguntar al usuario cómo prefiere enviar
            const useWhatsApp = confirm('¿Deseas enviar tu consulta por WhatsApp? (Cancelar para enviar por correo electrónico)');

            if (useWhatsApp) {
                window.open(whatsappUrl, '_blank');
            } else {
                window.location.href = mailtoUrl;
            }

            alert('¡Gracias por contactarnos! Te redirigiremos para completar el envío.');
            contactForm.reset();

        } catch (error) {
            console.error('Error:', error);
            alert('Hubo un error al enviar el mensaje. Por favor, intenta contactarnos directamente por WhatsApp o email.');
        } finally {
            button.textContent = originalText;
            button.disabled = false;
        }
    });

    // Validación en tiempo real
    const emailInput = document.getElementById('email');
    const telefonoInput = document.getElementById('telefono');

    if (emailInput) {
        emailInput.addEventListener('blur', () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value && !emailRegex.test(emailInput.value)) {
                emailInput.style.borderColor = 'red';
                setTimeout(() => {
                    emailInput.style.borderColor = '';
                }, 2000);
            }
        });
    }

    if (telefonoInput) {
        telefonoInput.addEventListener('input', (e) => {
            // Permitir solo números, espacios, guiones y paréntesis
            e.target.value = e.target.value.replace(/[^\d\s\-()]/g, '');
        });
    }
}

// NAVEGACIÓN SUAVE (SMOOTH SCROLL)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ANIMACIÓN DE ELEMENTOS AL HACER SCROLL
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar todas las secciones
document.querySelectorAll('.glass, .service-card, .portfolio-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});


// HEADER SCROLL EFFECT

let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.boxShadow = '0 6px 20px rgba(0,0,0,0.4)';
    } else {
        header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
    }

    lastScroll = currentScroll;
});


// PORTAFOLIO: LAZY LOADING DE IMÁGENES

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('.portfolio-image img').forEach(img => {
    imageObserver.observe(img);
});


// CONSOLE MESSAGE

console.log('%c Les Clefs Food Design ', 'color: #C9A86A; font-size: 24px; font-weight: bold;');
console.log('%cDesde 2006 creando experiencias gastronómicas excepcionales', 'color: #8B4049; font-size: 14px;');
console.log('%cDesarrollado con pasión y dedicación', 'color: #3D4F5C; font-size: 12px;');