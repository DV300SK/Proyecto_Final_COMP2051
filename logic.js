

// ===== Formulario de contacto =====
const nombre = document.querySelector("#nombre");
const horas = document.querySelector("#horas");
const formulario = document.querySelector("#formulario-contacto");
const correo = document.querySelector("#correo");
const comentario = document.querySelector("#comentario");
const aviso = document.querySelector("#aviso-formulario");
const lista = document.querySelector("#lista-solicitudes");
 
// Validación en tiempo real del correo (requisito 29)
correo.addEventListener("input", () => {
    correo.classList.toggle("campo-invalido", !correo.value.includes("@"));
});
 
// Envío del formulario (requisitos 30 y 31)
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault(); // evita que la página se recargue
    
    // Obtener el nivel seleccionado
    const nivel = document.querySelector('input[name=nivel]:checked');

    if (comentario.value.trim().length < 10) {
        aviso.textContent = "El comentario debe tener al menos 10 caracteres.";
    } else if (!nivel){
        aviso.textContent = "Debes seleccionar un nivel de experiencia.";
    } else {
        
        //Crear nueva solicitud
        const solicitud = document.createElement("li");
        solicitud.textContent = `
            Nombre: ${nombre.value}
            | Correo: ${correo.value}
            | Horas disponibles: ${horas.value}
            | Nivel: ${nivel.value}
            | Comentario: ${comentario.value.trim()}

        `;
        
        // Boton de eliminar
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.type = "button";

        //Eliminar solicitud
        botonEliminar.addEventListener("click", () => {
            solicitud.remove();
        });

        //Añadir los elementos al DOM
        solicitud.append(botonEliminar);
        lista.append(solicitud);

        //Mensaje de exito
        aviso.textContent = "Solicitud registrada correctamente";

        //Vaciar formulario
        formulario.reset();

        //Limpiar el estilo de validacion del correo
        correo.classList.remove("campo-invalido");
    }
});

// ===== Preguntas Frecuentes FAQ =====

//Seleccionar todos los botones del FAQ
const preguntas = document.querySelectorAll(".faq-pregunta");

preguntas.forEach((pregunta) => {

    // Obtener la respuesta asociada a la pregunta
    const idRespuesta = pregunta.getAttribute("aria-controls");
    const respuesta = document.querySelector(`#${idRespuesta}`); 

    // Alternar el estado de la respuesta   
    pregunta.addEventListener("click", () => {
        const abierta = respuesta.classList.toggle("activa");

        // Actualizar el estado de accesibilidad del boton
        pregunta.setAttribute("aria-expanded", abierta)
    });
});

// Cerrar todas las respuestas con escape

// Cerrar todas las respuestas con Escape (requisito 27)
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {

        preguntas.forEach((pregunta) => {

            // Obtener la respuesta correspondiente
            const idRespuesta = pregunta.getAttribute("aria-controls");
            const respuesta = document.querySelector(`#${idRespuesta}`);

            // Cerrar la respuesta
            respuesta.classList.remove("activa");

            // Restablecer el estado del botón
            pregunta.setAttribute("aria-expanded", "false");
        });
    }
});

// ===== Menu Hamburguesa =====

// Seleccionar los elementos del menú
const menuToggle = document.querySelector(".menu-toggle");
const menuNav = document.querySelector(".menu-nav");

// Alternar el estado del menú
menuToggle.addEventListener("click", () => {
    const abierto = menuNav.classList.toggle("activa");

    // Actualizar el atributo de accesibilidad
    menuToggle.setAttribute("aria-expanded", abierto);
});

//Cerrar el menu con Escape
document.addEventListener("keydown", (evento) => {
    if (evento.key == "Escape") {
        menuNav.classList.remove("activa");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});