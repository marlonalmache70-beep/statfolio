/* =========================================
   STATFOLIO
   SISTEMA DE EVIDENCIAS ACADÉMICAS
========================================= */


/* =========================================
   1. ELEMENTOS DEL VISUALIZADOR
========================================= */

const modalPDF = document.getElementById("modalPDF");

const visorPDF = document.getElementById("visorPDF");

const pdfTitulo = document.getElementById("pdfTitulo");

const pdfCategoria = document.getElementById("pdfCategoria");

const pdfDescripcion = document.getElementById("pdfDescripcion");

const enlaceDrive = document.getElementById("enlaceDrive");

const cerrarPDF = document.getElementById("cerrarPDF");


/* =========================================
   2. OBTENER EL ID DE GOOGLE DRIVE
========================================= */

function obtenerIdDrive(enlace) {

    try {

        const url = new URL(enlace);

        if (
            url.protocol !== "https:" ||
            url.hostname !== "drive.google.com"
        ) {

            return null;

        }

        const coincidencia = url.pathname.match(
            /\/file\/d\/([a-zA-Z0-9_-]+)/
        );

        if (coincidencia) {

            return coincidencia[1];

        }

        if (url.pathname === "/open") {

            const id = url.searchParams.get("id");

            if (id && /^[a-zA-Z0-9_-]+$/.test(id)) {

                return id;

            }

        }

        return null;

    } catch {

        return null;

    }

}


/* =========================================
   3. ABRIR EVIDENCIA
========================================= */

function abrirEvidencia(evidencia) {

    const idArchivo = obtenerIdDrive(evidencia.enlace);

    if (!idArchivo) {

        alert(
            "El enlace del archivo de Google Drive no es válido."
        );

        return;

    }

    pdfTitulo.textContent = evidencia.titulo;

    pdfCategoria.textContent =
        evidencia.categoria + " • " + evidencia.unidad;

    pdfDescripcion.textContent =
        evidencia.descripcion || "";

    const vistaPrevia = new URL(
        `https://drive.google.com/file/d/${idArchivo}/preview`
    );

    const enlaceOriginal = new URL(evidencia.enlace);

    const clave = enlaceOriginal.searchParams.get("resourcekey");

    if (clave) {

        vistaPrevia.searchParams.set("resourcekey", clave);

    }

    visorPDF.src = vistaPrevia.href;

    enlaceDrive.href = enlaceOriginal.href;

    modalPDF.showModal();

}


/* =========================================
   4. CERRAR EVIDENCIA
========================================= */

cerrarPDF.addEventListener("click", () => {

    modalPDF.close();

});


/* Limpiar el PDF cuando se cierre */

modalPDF.addEventListener("close", () => {

    visorPDF.removeAttribute("src");

    enlaceDrive.removeAttribute("href");

});


/* Cerrar al pulsar fuera de la ventana */

modalPDF.addEventListener("click", evento => {

    if (evento.target === modalPDF) {

        const limites = modalPDF.getBoundingClientRect();

        const fuera =
            evento.clientX < limites.left ||
            evento.clientX > limites.right ||
            evento.clientY < limites.top ||
            evento.clientY > limites.bottom;

        if (fuera) {

            modalPDF.close();

        }

    }

});

/* =========================================
   5. CONFIGURACIÓN DE CATEGORÍAS
========================================= */

const categorias = [

    {
        nombre: "Laboratorios",
        icono: "flask-conical",
        color: "#A78BFA",
        descripcion:
            "Prácticas, experimentación y análisis de datos estadísticos."
    },

    {
        nombre: "Mapas mentales",
        icono: "brain",
        color: "#818CF8",
        descripcion:
            "Representaciones gráficas de conceptos y relaciones estadísticas."
    },

    {
        nombre: "Deberes",
        icono: "clipboard-list",
        color: "#C084FC",
        descripcion:
            "Ejercicios y actividades de aplicación de los conocimientos."
    },

    {
        nombre: "Lecciones grupales",
        icono: "users",
        color: "#67E8F9",
        descripcion:
            "Actividades colaborativas y resolución de problemas en equipo."
    },

    {
        nombre: "Ensayos",
        icono: "feather",
        color: "#F0ABFC",
        descripcion:
            "Análisis crítico y argumentación sobre temas estadísticos."
    },

    {
        nombre: "Exámenes escritos",
        icono: "file-check",
        color: "#FDA4AF",
        descripcion:
            "Evaluaciones de los conocimientos adquiridos durante el semestre."
    },

    {
        nombre: "Dramatización",
        icono: "drama",
        color: "#D8B4FE",
        descripcion:
            "Representaciones creativas de situaciones relacionadas con la asignatura."
    },

    {
        nombre: "Glosario",
        icono: "book-open",
        color: "#93C5FD",
        descripcion:
            "Definiciones y terminología fundamental de Estadística Aplicada."
    },

    {
        nombre: "Otras actividades",
        icono: "folder-open",
        color: "#C4B5FD",
        descripcion:
            "Recursos complementarios y actividades adicionales de aprendizaje."
    }

];


/* =========================================
   6. ALMACENAMIENTO DE EVIDENCIAS
========================================= */

// Aquí recibiremos los datos de Google Sheets.

let evidencias = [];

let reflexiones = {};

let categoriaActiva = null;


/* =========================================
   7. ELEMENTOS DEL HTML
========================================= */

const contenedorCategorias =
    document.getElementById("contenedorCategorias");

const totalEvidencias =
    document.getElementById("totalEvidencias");

const buscarEvidencia =
    document.getElementById("buscarEvidencia");

const filtroUnidad =
    document.getElementById("filtroUnidad");

const resultadosEvidencias =
    document.getElementById("resultadosEvidencias");

const tituloCategoria =
    document.getElementById("tituloCategoria");

const listaEvidencias =
    document.getElementById("listaEvidencias");

const cerrarCategoria =
    document.getElementById("cerrarCategoria");

const reflexionCategoria =
    document.getElementById("reflexionCategoria");


/* =========================================
   8. NORMALIZAR TEXTOS
========================================= */

function normalizarTexto(texto) {

    return String(texto || "")

        .toLowerCase()

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g, "")

        .trim();

}
function obtenerNumeroUnidad(unidad) {

    if (!unidad) return null;

    const texto = normalizarTexto(unidad);

    const palabras = texto
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
        .split(/\s+/);

    const equivalencias = {

        "primera": 1,
        "primer": 1,
        "uno": 1,
        "i": 1,

        "segunda": 2,
        "segundo": 2,
        "dos": 2,
        "ii": 2,

        "tercera": 3,
        "tercer": 3,
        "tres": 3,
        "iii": 3,

        "cuarta": 4,
        "cuarto": 4,
        "cuatro": 4,
        "iv": 4

    };

    for (const palabra of palabras) {

        if (Object.hasOwn(equivalencias, palabra)) {

            return equivalencias[palabra];

        }

        const numero = palabra.match(
            /^(?:unidad|u)?0*([1-4])$/
        );

        if (numero) {

            return Number(numero[1]);

        }

    }

    console.warn(
        "Unidad no reconocida:",
        unidad
    );

    return null;

}

/* =========================================
   9. FILTRAR EVIDENCIAS
========================================= */

function obtenerEvidenciasFiltradas() {

    const busqueda =
        normalizarTexto(buscarEvidencia.value);

    const unidad =
        filtroUnidad.value;

    return evidencias.filter(evidencia => {

        const contenido = normalizarTexto(

            evidencia.titulo + " " +

            evidencia.descripcion + " " +

            evidencia.categoria

        );

        const coincideBusqueda =
            contenido.includes(busqueda);

        const numeroUnidad = String(
            obtenerNumeroUnidad(evidencia.unidad)
        );

        const coincideUnidad =
            unidad === "todas" ||
            numeroUnidad === unidad;

        return coincideBusqueda && coincideUnidad;

    });

}


/* =========================================
   10. CREAR TARJETAS AUTOMÁTICAMENTE
========================================= */

function generarCategorias() {

    contenedorCategorias.innerHTML = "";

    const filtradas = obtenerEvidenciasFiltradas();

    totalEvidencias.textContent = filtradas.length;
    document.getElementById("textoTotalEvidencias")
        .textContent = filtradas.length === 1
            ? "Evidencia"
            : "Evidencias";


    categorias.forEach(categoria => {

        const cantidad = filtradas.filter(

            evidencia =>

                normalizarTexto(evidencia.categoria) ===
                normalizarTexto(categoria.nombre)

        ).length;


        const tarjeta = document.createElement("button");

        tarjeta.type = "button";

        tarjeta.className = "tarjeta-categoria";

        tarjeta.style.setProperty(
            "--color-categoria",
            categoria.color
        );

        tarjeta.setAttribute(
            "aria-expanded",
            String(categoriaActiva === categoria.nombre)
        );

        tarjeta.setAttribute(
            "aria-controls",
            "resultadosEvidencias"
        );


        tarjeta.innerHTML = `

            <span class="categoria-superior">

                <span class="categoria-icono">

                    <i data-lucide="${categoria.icono}"></i>

                </span>

                <span class="categoria-contador">

                    ${cantidad}

                    ${cantidad === 1
                ? "evidencia"
                : "evidencias"}

                </span>

            </span>


            <span class="categoria-nombre">

                ${categoria.nombre}

            </span>


            <span class="categoria-descripcion">

                ${categoria.descripcion}

            </span>


            <span class="categoria-acceso">

                Ver evidencias

                <i data-lucide="arrow-right"></i>

            </span>

        `;


        tarjeta.addEventListener("click", () => {

            if (categoriaActiva === categoria.nombre) {

                ocultarCategoria();

            } else {

                mostrarCategoria(categoria.nombre);

            }

        });


        contenedorCategorias.appendChild(tarjeta);

    });


    if (window.lucide) {

        lucide.createIcons();

    }

}


/* =========================================
   11. MOSTRAR UNA CATEGORÍA
========================================= */

function mostrarCategoria(nombre, desplazar = true) {

    categoriaActiva = nombre;

    tituloCategoria.textContent = nombre;

    listaEvidencias.innerHTML = "";

    resultadosEvidencias.hidden = false;


    const actividades = obtenerEvidenciasFiltradas()

        .filter(evidencia =>

            normalizarTexto(evidencia.categoria) ===
            normalizarTexto(nombre)

        );


    if (actividades.length === 0) {

        const mensaje = document.createElement("p");

        mensaje.className = "sin-evidencias";

        mensaje.textContent =
            "No hay evidencias disponibles para esta selección.";

        listaEvidencias.appendChild(mensaje);

    }


    actividades.forEach(evidencia => {

        const item = document.createElement("article");

        item.className = "item-evidencia";


        const informacion = document.createElement("div");

        const unidad = document.createElement("small");

        unidad.textContent =
            `${evidencia.unidad} · ${evidencia.fecha}`;


        const titulo = document.createElement("h4");

        titulo.textContent = evidencia.titulo;


        const descripcion = document.createElement("p");

        descripcion.textContent = evidencia.descripcion;


        const boton = document.createElement("button");

        boton.type = "button";

        boton.className = "btn-principal";

        boton.textContent = "Ver PDF";


        boton.addEventListener("click", () => {

            abrirEvidencia(evidencia);

        });


        informacion.append(
            unidad,
            titulo,
            descripcion
        );

        item.append(informacion, boton);

        listaEvidencias.appendChild(item);

    });


    /* Reflexión de la categoría */

    const reflexion = reflexiones[nombre];

    reflexionCategoria.hidden = !reflexion;

    reflexionCategoria.textContent =
        reflexion || "";


    generarCategorias();


    if (desplazar) {

        resultadosEvidencias.scrollIntoView({

            behavior: movimientoReducido.matches
                ? "instant"
                : "smooth",

            block: "start"

        });

    }

}


/* =========================================
   12. CERRAR CATEGORÍA
========================================= */

function ocultarCategoria() {

    categoriaActiva = null;

    resultadosEvidencias.hidden = true;

    generarCategorias();

    contenedorCategorias.scrollIntoView({

        behavior: movimientoReducido.matches
            ? "instant"
            : "smooth",

        block: "start"

    });

}


/* =========================================
   13. ACTUALIZAR FILTROS
========================================= */

function actualizarFiltros() {

    if (categoriaActiva) {

        mostrarCategoria(categoriaActiva, false);

    } else {

        generarCategorias();

    }

}


buscarEvidencia.addEventListener(
    "input",
    actualizarFiltros
);

filtroUnidad.addEventListener(
    "change",
    actualizarFiltros
);

cerrarCategoria.addEventListener(
    "click",
    ocultarCategoria
);


/* =========================================
   14. CONFIGURACIÓN DE GOOGLE SHEETS
========================================= */

const URL_API = "https://script.google.com/macros/s/AKfycbyJthBWX4lZig5PvAag-eJGjLdMdtbHyAf8MvVa2wz41U2mnNuWjRR1WYcdxH770zDPmg/exec";

let sincronizando = false;


/* =========================================
   15. CONEXIÓN CON LA API
========================================= */

async function cargarEvidencias() {

    if (sincronizando) {

        return;

    }

    sincronizando = true;

    actualizarEstado(
        "cargando",
        "Sincronizando evidencias..."
    );

    const controlador = new AbortController();

    const limite = setTimeout(() => {

        controlador.abort();

    }, 20000);


    try {

        const respuesta = await fetch(URL_API, {

            method: "GET",

            redirect: "follow",

            cache: "no-store",

            signal: controlador.signal

        });


        if (!respuesta.ok) {

            throw new Error(
                "Error HTTP: " + respuesta.status
            );

        }


        const datos = await respuesta.json();


        if (
            datos.estado !== "correcto" ||
            !Array.isArray(datos.evidencias)
        ) {

            throw new Error(
                "Respuesta incorrecta de la API"
            );

        }


        // Actualizar las evidencias

        evidencias = datos.evidencias;


        // Actualizar las reflexiones

        reflexiones = datos.reflexiones || {};


        // Actualizar las tarjetas y filtros

        actualizarFiltros();
        // Actualizar dashboard estadístico

        if (typeof actualizarDashboard === "function") {

            try {

                actualizarDashboard();

            } catch (error) {

                console.error(
                    "Error al actualizar gráficos:",
                    error
                );

            }

        }


        // Mostrar conexión exitosa

        actualizarEstado(
            "conectado",
            "Evidencias sincronizadas"
        );


        console.log(
            "STATFOLIO conectado correctamente"
        );

        console.log(
            "Total de evidencias:",
            evidencias.length
        );


    } catch (error) {

        console.error(
            "Error de sincronización:",
            error
        );

        actualizarEstado(
            "error",
            "No se pudo actualizar. Intenta nuevamente."
        );


    } finally {

        clearTimeout(limite);

        sincronizando = false;

    }

}


/* =========================================
   16. ESTADO DE LA CONEXIÓN
========================================= */

function actualizarEstado(tipo, mensaje) {

    const estado =
        document.getElementById("estadoConexion");

    const texto =
        document.getElementById("textoConexion");

    const boton =
        document.getElementById("actualizarEvidencias");


    if (estado && texto) {

        estado.className = "estado-conexion " + tipo;

        texto.textContent = mensaje;

    }


    if (boton) {

        boton.disabled = tipo === "cargando";

        boton.classList.toggle(
            "actualizando",
            tipo === "cargando"
        );

    }

}


/* =========================================
   17. BOTÓN DE ACTUALIZACIÓN MANUAL
========================================= */

const botonActualizar =
    document.getElementById("actualizarEvidencias");


if (botonActualizar) {

    botonActualizar.addEventListener(
        "click",
        cargarEvidencias
    );

}


/* =========================================
   18. INICIALIZAR STATFOLIO
========================================= */

generarCategorias();

cargarEvidencias();