/* =========================================
   STATFOLIO
   DASHBOARD DE ESTADÍSTICA APLICADA
========================================= */


/* =========================================
   1. CONFIGURACIÓN GENERAL
========================================= */

let graficoBarras = null;
let graficoDona = null;
let graficoLinea = null;

const coloresEstadisticos = [

    "#8B5CF6",
    "#6366F1",
    "#A855F7",
    "#22D3EE",
    "#E879F9",
    "#FB7185",
    "#C084FC",
    "#60A5FA",
    "#A78BFA"

];

const coloresUnidades = [

    "#8B5CF6",
    "#6366F1",
    "#D946EF",
    "#06B6D4"

];

const formatoNumero = new Intl.NumberFormat("es-EC", {

    maximumFractionDigits: 2

});

const reducirAnimacion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* =========================================
   2. CONFIGURACIÓN VISUAL DE CHART.JS
========================================= */

if (window.Chart) {

    Chart.defaults.color = "#B9B9CF";

    Chart.defaults.font.family = "'Outfit', sans-serif";

    Chart.defaults.font.size = 14;

    Chart.defaults.borderColor =
        "rgba(255,255,255,0.07)";

    Chart.defaults.animation.duration =
        reducirAnimacion ? 0 : 1200;

    Chart.defaults.animation.easing =
        "easeOutQuart";

}


/* =========================================
   3. CONTADORES ANIMADOS
========================================= */

const animacionesContadores = new Map();

function animarContador(id, valorFinal) {

    const elemento = document.getElementById(id);

    if (!elemento) return;

    cancelAnimationFrame(
        animacionesContadores.get(id)
    );

    const duracion = 1000;

    const inicio = performance.now();

    const decimales =
        Number.isInteger(valorFinal) ? 0 : 2;


    if (reducirAnimacion) {

        elemento.textContent =
            formatoNumero.format(valorFinal);

        return;

    }


    function actualizarContador(tiempo) {

        const progreso = Math.min(

            (tiempo - inicio) / duracion,

            1

        );

        const suavizado =
            1 - Math.pow(1 - progreso, 3);

        const valorActual =
            valorFinal * suavizado;

        elemento.textContent = formatoNumero.format(
            Number(valorActual.toFixed(decimales))
        );

        if (progreso < 1) {

            animacionesContadores.set(

                id,

                requestAnimationFrame(actualizarContador)

            );

        }

    }

    animacionesContadores.set(

        id,

        requestAnimationFrame(actualizarContador)

    );

}


/* =========================================
   4. IDENTIFICAR LAS UNIDADES
========================================= */

/* =========================================
   4. RECONOCIMIENTO DE UNIDADES
========================================= */




/* =========================================
   5. CÁLCULOS ESTADÍSTICOS
========================================= */

function calcularEstadisticas(datos) {

    const total = datos.length;

    const frecuenciaCategorias = categorias.map(

        categoria => datos.filter(

            evidencia =>

                normalizarTexto(evidencia.categoria) ===
                normalizarTexto(categoria.nombre)

        ).length

    );


    const frecuenciaUnidades = [0, 0, 0, 0];


    datos.forEach(evidencia => {

        const unidad =
            obtenerNumeroUnidad(evidencia.unidad);

        if (unidad !== null) {

            frecuenciaUnidades[unidad - 1]++;

        }

    });


    const categoriasActivas =
        frecuenciaCategorias.filter(

            cantidad => cantidad > 0

        ).length;


    const unidadesActivas =
        frecuenciaUnidades.filter(

            cantidad => cantidad > 0

        ).length;


    const totalClasificado =
        frecuenciaUnidades.reduce(

            (suma, valor) => suma + valor,

            0

        );


    const promedio = totalClasificado / 4;


    const porcentajes = frecuenciaUnidades.map(

        frecuencia => totalClasificado > 0

            ? (frecuencia / totalClasificado) * 100

            : 0

    );


    return {

        total,

        frecuenciaCategorias,

        frecuenciaUnidades,

        categoriasActivas,

        unidadesActivas,

        totalClasificado,

        promedio,

        porcentajes

    };

}


/* =========================================
   6. ACTUALIZAR INDICADORES
========================================= */

function actualizarIndicadores(datos) {

    animarContador(
        "statTotal",
        datos.total
    );

    animarContador(
        "statCategorias",
        datos.categoriasActivas
    );

    animarContador(
        "statUnidades",
        datos.unidadesActivas
    );

    animarContador(
        "statPromedio",
        datos.promedio
    );

}


/* =========================================
   7. GRÁFICO DE BARRAS
========================================= */

function crearGraficoCategorias(datos) {

    const canvas = document.getElementById(
        "graficoCategorias"
    );

    if (graficoBarras) {

        graficoBarras.destroy();

    }

    graficoBarras = new Chart(canvas, {

        type: "bar",

        data: {

            labels: categorias.map(
                categoria => categoria.nombre
            ),

            datasets: [{

                label: "Evidencias",

                data: datos.frecuenciaCategorias,

                backgroundColor: coloresEstadisticos,

                borderRadius: 8,

                borderSkipped: false,

                barThickness: 17

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            indexAxis: "y",

            plugins: {

                legend: {

                    display: false

                },

                tooltip: {

                    backgroundColor: "#191727",

                    titleColor: "#E9D5FF",

                    bodyColor: "#FFFFFF",

                    padding: 14,

                    cornerRadius: 12

                }

            },

            scales: {

                x: {

                    beginAtZero: true,

                    suggestedMax: 1,

                    ticks: {

                        precision: 0

                    },

                    grid: {

                        color: "rgba(255,255,255,0.06)"

                    }

                },

                y: {

                    ticks: {

                        font: {

                            size: 12

                        }

                    },

                    grid: {

                        display: false

                    }

                }

            }

        }

    });

}


/* =========================================
   8. GRÁFICO DE DONA
========================================= */

function crearGraficoUnidades(datos) {

    const canvas = document.getElementById(
        "graficoUnidades"
    );

    if (graficoDona) {

        graficoDona.destroy();

    }

    graficoDona = new Chart(canvas, {

        type: "doughnut",

        data: {

            labels: [

                "Unidad 1",

                "Unidad 2",

                "Unidad 3",

                "Unidad 4"

            ],

            datasets: [{

                data: datos.frecuenciaUnidades,

                backgroundColor: coloresUnidades,

                borderColor: "#14121F",

                borderWidth: 4,

                borderRadius: 7,

                hoverOffset: 12,

                spacing: 3

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            cutout: "72%",

            layout: {

                padding: 12

            },

            plugins: {

                legend: {

                    position: "bottom",

                    labels: {

                        usePointStyle: true,

                        padding: 18,

                        color: "#D1CBE7"

                    }

                },

                tooltip: {

                    backgroundColor: "#191727",

                    padding: 14,

                    callbacks: {

                        label: function (contexto) {

                            const cantidad =
                                contexto.raw;

                            const porcentaje =
                                datos.porcentajes[
                                contexto.dataIndex
                                ];

                            return (
                                cantidad +
                                " registros · " +
                                formatoNumero.format(
                                    porcentaje
                                ) +
                                " %"
                            );

                        }

                    }

                }

            }

        }

    });

}


/* =========================================
   9. PROCESAR FECHAS
========================================= */

function convertirFecha(fecha) {

    const partes = String(fecha).trim().match(
        /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/
    );

    if (!partes) return null;

    const dia = Number(partes[1]);

    const mes = Number(partes[2]);

    const anio = Number(partes[3]);

    const resultado = new Date(

        anio,

        mes - 1,

        dia

    );

    if (

        resultado.getDate() !== dia ||

        resultado.getMonth() !== mes - 1 ||

        resultado.getFullYear() !== anio

    ) {

        return null;

    }

    return resultado.getTime();

}


/* =========================================
   10. GRÁFICO DE EVOLUCIÓN
========================================= */

function crearGraficoEvolucion(datos) {

    const canvas = document.getElementById(
        "graficoEvolucion"
    );

    if (graficoLinea) {

        graficoLinea.destroy();

    }


    const fechas = new Map();


    datos.forEach(evidencia => {

        const fecha =
            convertirFecha(evidencia.fecha);

        if (fecha !== null) {

            fechas.set(

                fecha,

                (fechas.get(fecha) || 0) + 1

            );

        }

    });


    const fechasOrdenadas = [...fechas.keys()]

        .sort((a, b) => a - b);


    const etiquetas = fechasOrdenadas.map(

        fecha => new Date(fecha).toLocaleDateString(

            "es-EC",

            {

                day: "2-digit",

                month: "short",

                year: "numeric"

            }

        )

    );


    let acumulado = 0;

    const cantidades = fechasOrdenadas.map(

        fecha => {

            acumulado += fechas.get(fecha);

            return acumulado;

        }

    );


    const contexto = canvas.getContext("2d");

    const degradado = contexto.createLinearGradient(

        0, 0, 0, 340

    );

    degradado.addColorStop(

        0,

        "rgba(168,85,247,0.45)"

    );

    degradado.addColorStop(

        1,

        "rgba(168,85,247,0.01)"

    );


    graficoLinea = new Chart(canvas, {

        type: "line",

        data: {

            labels: etiquetas,

            datasets: [{

                label: "Evidencias acumuladas",

                data: cantidades,

                borderColor: "#A855F7",

                backgroundColor: degradado,

                borderWidth: 3,

                pointBackgroundColor: "#E9D5FF",

                pointBorderColor: "#A855F7",

                pointRadius: 5,

                pointHoverRadius: 8,

                fill: true,

                stepped: true

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: false

                },

                tooltip: {

                    backgroundColor: "#191727",

                    padding: 15

                }

            },

            scales: {

                y: {

                    beginAtZero: true,

                    suggestedMax: 1,

                    ticks: {

                        precision: 0

                    }

                },

                x: {

                    grid: {

                        display: false

                    }

                }

            }

        }

    });

}


/* =========================================
   11. INTERPRETACIÓN AUTOMÁTICA
========================================= */

function generarInterpretacion(datos) {

    const contenedor = document.getElementById(
        "interpretacionEstadistica"
    );


    if (datos.total === 0) {

        contenedor.textContent =
            "Todavía no existen evidencias registradas para realizar un análisis estadístico.";

        return;

    }


    const maximo = Math.max(
        ...datos.frecuenciaUnidades
    );


    const unidadesPredominantes =

        datos.frecuenciaUnidades

            .map((cantidad, indice) =>

                cantidad === maximo

                    ? indice + 1

                    : null

            )

            .filter(valor => valor !== null);


    const porcentaje = datos.totalClasificado

        ? (maximo / datos.totalClasificado) * 100

        : 0;


    const promedio = formatoNumero.format(
        datos.promedio
    );


    let texto =

        datos.total === 1

            ? "Se ha registrado una evidencia académica."

            : `Se han registrado ${datos.total} evidencias académicas.`;



    texto += ` Estas actividades se distribuyen en ${datos.categoriasActivas} de las ${categorias.length} categorías disponibles.`;


    if (datos.totalClasificado > 0) {

        texto += `\\n\\nEl promedio de evidencias por unidad es de ${promedio}, considerando las cuatro unidades de la asignatura.`;


        if (unidadesPredominantes.length === 1) {

            texto += ` La unidad ${unidadesPredominantes[0]} presenta la mayor frecuencia, con ${maximo} de los ${datos.totalClasificado} registros clasificados, equivalente al ${formatoNumero.format(porcentaje)} % del total clasificado.`;

        } else if (
            unidadesPredominantes.length === 4
        ) {

            texto += " Las cuatro unidades presentan la misma cantidad de evidencias.";

        } else {

            texto += ` Las unidades ${unidadesPredominantes.join(", ")} comparten la mayor frecuencia, con ${maximo} registros cada una.`;

        }

    }


    if (datos.totalClasificado < datos.total) {

        texto += `\\n\\nExisten ${datos.total - datos.totalClasificado} registros cuya unidad requiere revisión.`;

    }


    contenedor.textContent =
        texto.replaceAll("\\n", "\n");

}


/* =========================================
   12. ACTUALIZACIÓN GENERAL
========================================= */

function actualizarDashboard() {

    const resultados =
        calcularEstadisticas(evidencias);


    actualizarIndicadores(resultados);

    generarInterpretacion(resultados);


    if (!window.Chart) {

        console.error(
            "No se pudo cargar Chart.js"
        );

        return;

    }


    crearGraficoCategorias(resultados);

    crearGraficoUnidades(resultados);

    crearGraficoEvolucion(evidencias);

}


/* =========================================
   13. INICIALIZACIÓN
========================================= */

actualizarDashboard();