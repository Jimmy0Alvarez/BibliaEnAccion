/* =========================
   CAROUSEL LOGIC
========================= */
const track = document.querySelector(".carousel-track");
const slides = document.querySelectorAll(".carousel-slide");
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;
let autoSlideInterval = null;

function updateCarousel(index) {
    track.style.transform = `translateX(-${index * 100}%)`;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel(currentIndex);
}

function prevSlide() {
    currentIndex =
        (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel(currentIndex);
}

/* =========================
   BUTTON EVENTS
========================= */
nextBtn.addEventListener("click", () => {
    nextSlide();
    resetAutoSlide();
});

prevBtn.addEventListener("click", () => {
    prevSlide();
    resetAutoSlide();
});

/* =========================
   DOT EVENTS
========================= */
dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        currentIndex = index;
        updateCarousel(currentIndex);
        resetAutoSlide();
    });
});

/* =========================
   AUTO SLIDE
========================= */
function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 3000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

/* =========================
   INIT
========================= */
updateCarousel(currentIndex);
startAutoSlide();

/* =========================
   PROFILE MODAL
========================= */
// Asegurar que el modal esté cerrado inmediatamente (antes de DOMContentLoaded)
(function() {
    const profileModal = document.getElementById("profileModal");
    if (profileModal) {
        profileModal.classList.remove("active");
        profileModal.style.display = "none";
    }
    if (document.body) {
        document.body.style.overflow = "";
    }
})();

// Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    const profileBtn = document.getElementById("profileBtn");
    const profileModal = document.getElementById("profileModal");
    const closeModal = document.getElementById("closeModal");
    const btnMessage = document.getElementById("btnMessage");
    const menuBtn = document.querySelector(".menu-btn");
    const sidebarMenu = document.getElementById("sidebarMenu");
    const sidebarOverlay = document.getElementById("sidebarOverlay");
    const closeSidebar = document.getElementById("closeSidebar");
    const btnCatalog = document.getElementById("btnCatalog");
    const btnShare = document.getElementById("btnShare");

    // Verificar que los elementos existan antes de agregar event listeners
    if (!profileBtn || !profileModal || !closeModal) {
        console.error("Elementos del modal no encontrados");
        return;
    }

    // Asegurarse de que el modal esté cerrado al cargar (forzar cierre)
    profileModal.classList.remove("active");
    profileModal.style.display = "none";
    document.body.style.overflow = "";
    
    // Prevenir que se abra automáticamente por cualquier razón
    setTimeout(() => {
        profileModal.classList.remove("active");
        profileModal.style.display = "none";
        document.body.style.overflow = "";
    }, 100);

    // Función para abrir el modal
    function openModal() {
        profileModal.style.display = "";
        profileModal.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevenir scroll del body
    }

    // Función para cerrar el modal
    function closeModalFunc() {
        profileModal.classList.remove("active");
        profileModal.style.display = "none";
        document.body.style.overflow = ""; // Restaurar scroll
    }

    // Abrir modal solo con click explícito
    profileBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openModal();
    });

    // Cerrar modal (botón volver)
    closeModal.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeModalFunc();
    });

    // Cerrar al hacer clic fuera del modal
    profileModal.addEventListener("click", (e) => {
        if (e.target === profileModal) {
            closeModalFunc();
        }
    });

    // =========================
    // SIDEBAR MENU LOGIC
    // =========================
    function toggleSidebar() {
        sidebarMenu.classList.toggle("active");
        sidebarOverlay.classList.toggle("active");
        // Prevenir scroll en el body si el menú está abierto
        if (sidebarMenu.classList.contains("active")) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }

    if (menuBtn) menuBtn.addEventListener("click", toggleSidebar);
    if (closeSidebar) closeSidebar.addEventListener("click", toggleSidebar);
    if (sidebarOverlay) sidebarOverlay.addEventListener("click", toggleSidebar);

    // Acciones de los botones
    if (btnMessage) {
        btnMessage.addEventListener("click", () => {
            // Redirigir a WhatsApp con mensaje predefinido
            // Reemplaza el número con el número real del distribuidor
            const phoneNumber = "1234567890"; // Cambiar por el número real
            const message = encodeURIComponent("Hola, me interesa La Biblia en Acción");
            window.location.href = `https://wa.me/${phoneNumber}?text=${message}`;
        });
    }

    if (btnCatalog) {
        btnCatalog.addEventListener("click", () => {
            // Abrir catálogo de WhatsApp
            // Reemplaza con el link directo a tu catálogo si es diferente
            window.location.href = "https://wa.me/c/593963287989";
        });
    }

    if (btnShare) {
        btnShare.addEventListener("click", () => {
            // Compartir URL en WhatsApp con mensaje de invitación
            const message = "¡Hola! Te invito a visitar Librería Javier, tienen materiales excelentes: https://libreria-javier.com";
            window.location.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
        });
    }
});