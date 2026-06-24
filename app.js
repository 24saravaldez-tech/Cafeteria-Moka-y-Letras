document.addEventListener("DOMContentLoaded", () => {
    // 1. Obtener todos los botones de la barra lateral y los bloques de sección
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    // 2. Añadir un escuchador de eventos a cada botón
    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Obtener el identificador de la pestaña destino (ej. "mesas", "catalogo")
            const targetTab = button.getAttribute("data-tab");

            // A. Remover la clase activa de todos los botones
            tabButtons.forEach(btn => btn.classList.remove("active"));
            
            // B. Ocultar todas las secciones removiendo la clase activa
            tabContents.forEach(content => content.classList.remove("active"));

            // C. Activar el botón al que se le dio clic
            button.classList.add("active");

            // D. Mostrar el contenedor que coincida con el ID de la pestaña seleccionada
            const activeSection = document.getElementById(targetTab);
            if (activeSection) {
                activeSection.classList.add("active");
            }
        });
    });
});