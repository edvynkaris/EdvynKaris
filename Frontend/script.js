document.addEventListener("DOMContentLoaded", () => {
    
    console.log("Sistema EdvynKaris v1.0 [ONLINE]");

    // ---------------------------------------------------------
    // 1. LÓGICA DEL MENÚ INTELIGENTE (Aparece al bajar)
    // ---------------------------------------------------------
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        // Calculamos la altura de la ventana
        const triggerHeight = window.innerHeight / 2; // La mitad de la pantalla
        
        if (window.scrollY > triggerHeight) {
            // Si bajamos más de la mitad, mostramos el menú
            header.classList.add('header-visible');
        } else {
            // Si subimos, lo escondemos de nuevo
            header.classList.remove('header-visible');
        }
    });

    // ---------------------------------------------------------
    // 2. ANIMACIÓN DE ENTRADA DE ELEMENTOS
    // ---------------------------------------------------------
    const elements = document.querySelectorAll(".hero-title, .hero-subtitle, .cta-container, .glass-card, .info-card, .section-title");
    
    // Observer: Vigila cuando los elementos entran en la pantalla
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    elements.forEach((el) => {
        // Estado inicial (Invisible y un poco más abajo)
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)"; 
        
        // Configuración de la velocidad de transición
        el.style.transition = "opacity 0.5s ease-out, transform 0.5s ease-out";
        
        // Empezamos a vigilar el elemento
        observer.observe(el);
    });

    // ---------------------------------------------------------
    // 3. BOTÓN EXPLORAR (Acción simple)
    // ---------------------------------------------------------
    const btnExplore = document.getElementById('btnExplore');
    if(btnExplore){
        btnExplore.addEventListener('click', () => {
            alert("Iniciando módulos...");
        });
    }

    // ---------------------------------------------------------
    // 4. LÓGICA DEL MODAL DE CONTACTO (Ventana Flotante)
    // ---------------------------------------------------------
    const modal = document.getElementById('contactModal');
    const closeBtn = document.querySelector('.close-modal');
    const contactForm = document.getElementById('contactForm');
    
    // Seleccionamos TODOS los botones que sean de contacto (Menu y Footer)
    const contactBtns = document.querySelectorAll('.btn-contact');

    // A) Abrir modal al hacer click en "Contacto"
    contactBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Evita que la página salte hacia arriba
            if(modal) modal.classList.add('active');
        });
    });

    // B) Cerrar con la X
    if(closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // C) Cerrar si haces click fuera de la tarjeta (en el fondo oscuro)
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.classList.remove('active');
        }
    });

    // D) Manejo del envío del formulario (Simulación visual)
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Aquí conectaremos con Python después
            alert("Comando recibido. Iniciando protocolo de contacto...");
            modal.classList.remove('active');
            contactForm.reset();
        });
    }

});