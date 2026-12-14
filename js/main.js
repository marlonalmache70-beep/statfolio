/* =========================================
   STATFOLIO - SISTEMA DE PARTÍCULAS
========================================= */

const canvas = document.getElementById("particulas");
const ctx = canvas.getContext("2d");

const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let particulas = [];
let animacion;
let ancho;
let alto;

// Posición del cursor

const mouse = {
    x: null,
    y: null,
    radio: 150
};


// =========================================
// CONFIGURAR EL TAMAÑO DEL CANVAS
// =========================================

function ajustarCanvas() {

    ancho = window.innerWidth;
    alto = window.innerHeight;

    const escala = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = ancho * escala;
    canvas.height = alto * escala;

    ctx.setTransform(
        escala, 0, 0, escala, 0, 0
    );

}


// =========================================
// CREAR LA CLASE PARTÍCULA
// =========================================

class Particula {

    constructor() {

        this.x = Math.random() * ancho;
        this.y = Math.random() * alto;

        this.radio = Math.random() * 1.7 + 0.7;

        this.velocidadX = (Math.random() - 0.5) * 0.6;
        this.velocidadY = (Math.random() - 0.5) * 0.6;

        this.opacidad = Math.random() * 0.5 + 0.2;

    }

    dibujar() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radio,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(192, 132, 252, ${this.opacidad})`;

        ctx.fill();

    }

    actualizar() {

        this.x += this.velocidadX;
        this.y += this.velocidadY;

        // Rebote en los bordes

        if (this.x < 0 || this.x > ancho) {

            this.velocidadX *= -1;

            this.x = Math.max(
                0,
                Math.min(ancho, this.x)
            );

        }

        if (this.y < 0 || this.y > alto) {

            this.velocidadY *= -1;

            this.y = Math.max(
                0,
                Math.min(alto, this.y)
            );

        }

        // Interacción con el cursor

        if (mouse.x !== null && mouse.y !== null) {

            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;

            const distancia = Math.hypot(dx, dy);

            if (distancia < mouse.radio && distancia > 0) {

                const fuerza =
                    (mouse.radio - distancia) / mouse.radio;

                this.x += (dx / distancia) * fuerza * 1.5;
                this.y += (dy / distancia) * fuerza * 1.5;

            }

        }

        this.dibujar();

    }

}


// =========================================
// GENERAR LAS PARTÍCULAS
// =========================================

function crearParticulas() {

    particulas = [];

    const cantidad = ancho < 768 ? 35 : 100;

    for (let i = 0; i < cantidad; i++) {

        particulas.push(new Particula());

    }

}


// =========================================
// CONECTAR LAS PARTÍCULAS
// =========================================

function conectarParticulas() {

    const distanciaMaxima = 135;

    for (let i = 0; i < particulas.length; i++) {

        for (let j = i + 1; j < particulas.length; j++) {

            const dx = particulas[i].x - particulas[j].x;
            const dy = particulas[i].y - particulas[j].y;

            const distancia = Math.hypot(dx, dy);

            if (distancia < distanciaMaxima) {

                const opacidad =
                    (1 - distancia / distanciaMaxima) * 0.22;

                ctx.beginPath();

                ctx.strokeStyle =
                    `rgba(168, 85, 247, ${opacidad})`;

                ctx.lineWidth = 0.8;

                ctx.moveTo(
                    particulas[i].x,
                    particulas[i].y
                );

                ctx.lineTo(
                    particulas[j].x,
                    particulas[j].y
                );

                ctx.stroke();

            }

        }

    }

}


// =========================================
// ANIMACIÓN PRINCIPAL
// =========================================

function animar() {

    ctx.clearRect(0, 0, ancho, alto);

    conectarParticulas();

    particulas.forEach(particula => {

        particula.actualizar();

    });

    animacion = requestAnimationFrame(animar);

}


// =========================================
// DETECTAR EL MOVIMIENTO DEL CURSOR
// =========================================

window.addEventListener("mousemove", evento => {

    mouse.x = evento.clientX;
    mouse.y = evento.clientY;

});

document.addEventListener("mouseleave", () => {

    mouse.x = null;
    mouse.y = null;

});


// =========================================
// INICIALIZAR
// =========================================

function iniciarParticulas() {

    cancelAnimationFrame(animacion);

    ajustarCanvas();
    crearParticulas();

    if (!movimientoReducido.matches) {

        animar();

    }

}

window.addEventListener("resize", iniciarParticulas);

movimientoReducido.addEventListener(
    "change",
    iniciarParticulas
);

iniciarParticulas();

/* =========================================
   INICIALIZAR ICONOS LUCIDE
========================================= */

if (window.lucide) {

    lucide.createIcons();

}


/* =========================================
   ANIMACIONES AL HACER SCROLL
========================================= */

const elementosAnimados = document.querySelectorAll(
    ".encabezado-seccion, .perfil-personal, .perfil-academico"
);

if (
    "IntersectionObserver" in window &&
    !movimientoReducido.matches
) {

    const observador = new IntersectionObserver(

        (entradas) => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add("visible");

                    observador.unobserve(entrada.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );

    elementosAnimados.forEach(elemento => {

        elemento.classList.add("revelar");

        observador.observe(elemento);

    });

}

/* =========================================
   VISUALIZADOR DE DOCUMENTOS ACADÉMICOS
========================================= */

document.addEventListener("click", function (evento) {

    const boton = evento.target.closest(
        ".visualizar-documento"
    );

    if (!boton) return;

    const idDocumento = boton.dataset.id;
    const tituloDocumento = boton.dataset.titulo;

    const tarjeta = boton.closest(".documento-card");

    const descripcion = tarjeta
        .querySelector("p")
        .textContent.trim();

    const categoria = tarjeta
        .querySelector(".documento-categoria")
        .textContent.trim();

    const modal = document.getElementById("modalPDF");

    const visor = document.getElementById("visorPDF");

    const titulo = document.getElementById("pdfTitulo");

    const categoriaPDF = document.getElementById(
        "pdfCategoria"
    );

    const descripcionPDF = document.getElementById(
        "pdfDescripcion"
    );

    const enlaceDrive = document.getElementById(
        "enlaceDrive"
    );

    /* Validar los elementos */

    if (
        !modal ||
        !visor ||
        !titulo ||
        !categoriaPDF ||
        !descripcionPDF ||
        !enlaceDrive ||
        !idDocumento
    ) {
        console.error(
            "No se pudo iniciar el visualizador."
        );

        return;
    }

    /* Construir enlace de vista previa */

    const vistaPrevia =
        `https://drive.google.com/file/d/${idDocumento}/preview`;

    const enlaceOriginal = tarjeta.querySelector(
        ".documento-acciones a"
    ).href;

    /* Actualizar información */

    titulo.textContent = tituloDocumento;

    categoriaPDF.textContent = categoria;

    descripcionPDF.textContent = descripcion;

    /* Cargar documento */

    const tituloAnterior = visor.title;

    visor.title = tituloDocumento;

    visor.src = vistaPrevia;

    enlaceDrive.href = enlaceOriginal;

    /* Mostrar ventana emergente */

    modal.showModal();

    modal.scrollTop = 0;

    /* Limpiar documento al cerrar */

    modal.addEventListener("close", function () {

        visor.removeAttribute("src");

        visor.title = tituloAnterior;

    }, { once: true });

});