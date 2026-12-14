/* =========================================
   STATFOLIO - LABORATORIO INTERACTIVO
========================================= */


/* =========================================
   1. NAVEGACIÓN ENTRE HERRAMIENTAS
========================================= */

const botonesLaboratorio =
    document.querySelectorAll(".herramienta-btn");

const panelesLaboratorio =
    document.querySelectorAll(".panel-laboratorio");


botonesLaboratorio.forEach(boton => {

    boton.addEventListener("click", () => {

        // Desactivar los botones

        botonesLaboratorio.forEach(elemento => {

            elemento.classList.remove("activa");

            elemento.setAttribute(
                "aria-pressed",
                "false"
            );

        });


        // Ocultar los paneles

        panelesLaboratorio.forEach(panel => {

            panel.hidden = true;

        });


        // Activar el botón seleccionado

        boton.classList.add("activa");

        boton.setAttribute(
            "aria-pressed",
            "true"
        );


        // Mostrar la herramienta correspondiente

        const panelSeleccionado =
            document.getElementById(
                boton.dataset.panel
            );

        if (panelSeleccionado) {

            panelSeleccionado.hidden = false;

        }

    });

});


/* =========================================
   2. CARGAR EJEMPLO
========================================= */

const datosCalculadora =
    document.getElementById("datosCalculadora");

const btnEjemplo =
    document.getElementById("btnEjemplo");

const btnLimpiar =
    document.getElementById("btnLimpiar");


btnEjemplo.addEventListener("click", () => {

    datosCalculadora.value =
        "5, 8, 10, 12, 15, 15, 18, 20";

    datosCalculadora.focus();

});


/* =========================================
   3. LIMPIAR CALCULADORA
========================================= */

btnLimpiar.addEventListener("click", () => {

    datosCalculadora.value = "";

    document.getElementById(
        "resultadosCalculadora"
    ).replaceChildren();

    document.getElementById(
        "errorCalculadora"
    ).textContent = "";

    document.getElementById(
        "procedimientoCalculadora"
    ).hidden = true;

    datosCalculadora.focus();

});

/* =========================================
   4. ELEMENTOS DE LA CALCULADORA
========================================= */

const btnCalcular =
    document.getElementById("btnCalcular");

const resultadosCalculadora =
    document.getElementById("resultadosCalculadora");

const errorCalculadora =
    document.getElementById("errorCalculadora");

const procedimientoCalculadora =
    document.getElementById("procedimientoCalculadora");


/* =========================================
   5. FORMATEAR RESULTADOS
========================================= */

function formatoLab(numero) {

    return new Intl.NumberFormat("es-EC", {

        maximumFractionDigits: 4

    }).format(numero);

}


/* =========================================
   6. VALIDAR DATOS INGRESADOS
========================================= */

function leerDatosLab(texto) {

    if (!texto.trim()) {

        throw new Error(
            "Ingresa un conjunto de datos."
        );

    }

    const valores = texto
        .trim()
        .split(/,|\n/)
        .map(valor => valor.trim());

    if (valores.length > 5000) {

        throw new Error(
            "Introduce un máximo de 5000 datos."
        );

    }

    const numeros = valores.map(valor => {

        if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(valor)) {

            throw new Error(
                "Revisa los datos. Utiliza números separados por comas y punto para los decimales."
            );

        }

        const numero = Number(valor);

        if (!Number.isFinite(numero)) {

            throw new Error(
                "Se encontró un número fuera del rango permitido."
            );

        }

        return numero;

    });

    return numeros;

}


/* =========================================
   7. CALCULAR MEDIANA
========================================= */

function calcularMedianaLab(datos) {

    const n = datos.length;

    const mitad = Math.floor(n / 2);

    if (n % 2 === 0) {

        return (
            datos[mitad - 1] +
            datos[mitad]
        ) / 2;

    }

    return datos[mitad];

}


/* =========================================
   8. CALCULAR MODA
========================================= */

function calcularModaLab(datos) {

    const frecuencias = new Map();

    datos.forEach(numero => {

        frecuencias.set(

            numero,

            (frecuencias.get(numero) || 0) + 1

        );

    });

    const maximaFrecuencia = Math.max(
        ...frecuencias.values()
    );

    if (maximaFrecuencia === 1) {

        return "Sin moda";

    }

    const modas = [];

    frecuencias.forEach((cantidad, numero) => {

        if (cantidad === maximaFrecuencia) {

            modas.push(numero);

        }

    });

    if (
        modas.length === frecuencias.size &&
        frecuencias.size > 1
    ) {

        return "Sin moda predominante";

    }

    return modas
        .map(numero => formatoLab(numero))
        .join(" · ");

}


/* =========================================
   9. CALCULAR CUARTILES
========================================= */

function calcularCuartilesLab(datos) {

    const n = datos.length;

    if (n === 1) {

        return {

            q1: datos[0],

            q3: datos[0]

        };

    }

    const mitad = Math.floor(n / 2);

    const inferior = datos.slice(0, mitad);

    const superior = datos.slice(
        Math.ceil(n / 2)
    );

    return {

        q1: calcularMedianaLab(inferior),

        q3: calcularMedianaLab(superior)

    };

}


/* =========================================
   10. CÁLCULOS ESTADÍSTICOS PRINCIPALES
========================================= */

function calcularEstadisticaLab(datos, tipo) {

    const ordenados = [...datos].sort(
        (a, b) => a - b
    );

    const cantidad = ordenados.length;


    // Validar tamaño de muestra

    if (tipo === "muestra" && cantidad < 2) {

        throw new Error(
            "Para calcular la varianza muestral necesitas al menos dos datos."
        );

    }


    // Sumatoria

    const suma = ordenados.reduce(

        (acumulador, numero) =>
            acumulador + numero,

        0

    );


    // Media aritmética

    const media = suma / cantidad;


    // Mediana

    const mediana =
        calcularMedianaLab(ordenados);


    // Moda

    const moda =
        calcularModaLab(ordenados);


    // Valores extremos

    const minimo = ordenados[0];

    const maximo = ordenados[cantidad - 1];


    // Rango

    const rango = maximo - minimo;


    // Suma de desviaciones al cuadrado

    const sumaCuadrados = ordenados.reduce(

        (acumulador, numero) =>

            acumulador +

            Math.pow(numero - media, 2),

        0

    );


    // Diferencia entre población y muestra

    const denominador =

        tipo === "muestra"

            ? cantidad - 1

            : cantidad;


    // Varianza

    const varianza =
        sumaCuadrados / denominador;


    // Desviación estándar

    const desviacion =
        Math.sqrt(varianza);


    // Cuartiles

    const cuartiles =
        calcularCuartilesLab(ordenados);


    // Comprobar los resultados numéricos

    if (![suma, media, mediana, rango, varianza,
        desviacion, cuartiles.q1, cuartiles.q3]
        .every(Number.isFinite)) {

        throw new Error(
            "Los valores son demasiado grandes para realizar el cálculo."
        );

    }


    return {

        cantidad,

        suma,

        media,

        mediana,

        moda,

        minimo,

        maximo,

        rango,

        varianza,

        desviacion,

        q1: cuartiles.q1,

        q3: cuartiles.q3,

        ordenados,

        sumaCuadrados,

        denominador,

        tipo

    };

}

/* =========================================
   11. MOSTRAR RESULTADOS
========================================= */

function mostrarResultadosLab(datos) {

    const tipoTexto =

        datos.tipo === "muestra"

            ? "muestral"

            : "poblacional";


    const indicadores = [

        {
            nombre: "Cantidad de datos",
            valor: datos.cantidad,
            icono: "hash",
            color: "#A78BFA"
        },

        {
            nombre: "Sumatoria",
            valor: datos.suma,
            icono: "sigma",
            color: "#C084FC"
        },

        {
            nombre: "Media aritmética",
            valor: datos.media,
            icono: "calculator",
            color: "#818CF8"
        },

        {
            nombre: "Mediana",
            valor: datos.mediana,
            icono: "align-center",
            color: "#22D3EE"
        },

        {
            nombre: "Moda",
            valor: datos.moda,
            icono: "bar-chart-3",
            color: "#E879F9"
        },

        {
            nombre: "Valor mínimo",
            valor: datos.minimo,
            icono: "trending-down",
            color: "#60A5FA"
        },

        {
            nombre: "Valor máximo",
            valor: datos.maximo,
            icono: "trending-up",
            color: "#34D399"
        },

        {
            nombre: "Rango",
            valor: datos.rango,
            icono: "move-horizontal",
            color: "#FBBF24"
        },

        {
            nombre: "Varianza " + tipoTexto,
            valor: datos.varianza,
            icono: "activity",
            color: "#F472B6"
        },

        {
            nombre: "Desviación estándar",
            valor: datos.desviacion,
            icono: "chart-line",
            color: "#A855F7"
        },

        {
            nombre: "Primer cuartil",
            valor: datos.q1,
            icono: "pie-chart",
            color: "#2DD4BF"
        },

        {
            nombre: "Tercer cuartil",
            valor: datos.q3,
            icono: "pie-chart",
            color: "#FB923C"
        }

    ];


    resultadosCalculadora.innerHTML = "";

    indicadores.forEach((indicador, indice) => {

        const tarjeta =
            document.createElement("article");

        tarjeta.className = "resultado-lab";

        tarjeta.style.setProperty(

            "--color-resultado",

            indicador.color

        );

        tarjeta.style.animationDelay =
            `${indice * 0.05}s`;


        const valor =

            typeof indicador.valor === "number"

                ? formatoLab(indicador.valor)

                : indicador.valor;


        tarjeta.innerHTML = `

            <div class="resultado-icono">

                <i data-lucide="${indicador.icono}"></i>

            </div>

            <strong>${valor}</strong>

            <span>${indicador.nombre}</span>

        `;

        resultadosCalculadora.appendChild(tarjeta);

    });


    if (window.lucide) {

        lucide.createIcons();

    }

}


/* =========================================
   12. ACTIVAR BOTÓN CALCULAR
========================================= */

btnCalcular.addEventListener("click", () => {

    try {

        errorCalculadora.textContent = "";

        const datos = leerDatosLab(
            datosCalculadora.value
        );

        const tipo = document.querySelector(
            'input[name="tipoDatos"]:checked'
        ).value;

        const resultado =
            calcularEstadisticaLab(datos, tipo);

        mostrarResultadosLab(resultado);
        generarProcedimientoLab(resultado);

    } catch (error) {

        resultadosCalculadora.innerHTML = "";

        procedimientoCalculadora.hidden = true;

        errorCalculadora.textContent =
            error.message;

    }

});


/* Actualizar resultados al cambiar el tipo */

document.querySelectorAll(
    'input[name="tipoDatos"]'
).forEach(opcion => {

    opcion.addEventListener("change", () => {

        if (datosCalculadora.value.trim()) {

            btnCalcular.click();

        }

    });

});


/* Evitar mostrar resultados desactualizados */

function reiniciarResultadosLab() {

    resultadosCalculadora.replaceChildren();

    procedimientoCalculadora.hidden = true;

    errorCalculadora.textContent = "";

}

datosCalculadora.addEventListener(
    "input",
    reiniciarResultadosLab
);

btnEjemplo.addEventListener(
    "click",
    reiniciarResultadosLab
);

/* =========================================
   13. PROCEDIMIENTOS MATEMÁTICOS
========================================= */

function generarProcedimientoLab(datos) {

    const numeros = datos.ordenados;

    const n = datos.cantidad;

    const mitad = Math.floor(n / 2);

    const f = formatoLab;


    // Presentación de los números

    const listaNumeros = numeros
        .map(numero => f(numero))
        .join(" · ");


    // Operación de sumatoria

    const operacionSuma = numeros
        .map(numero => numero < 0
            ? `(${f(numero)})`
            : f(numero)
        )
        .join(" + ");


    // Procedimiento de la mediana

    let procedimientoMediana = "";

    if (n % 2 === 0) {

        procedimientoMediana = `

            Me = (${f(numeros[mitad - 1])}
            + ${f(numeros[mitad])}) / 2

            ≈ ${f(datos.mediana)}

        `;

    } else {

        procedimientoMediana = `

            Posición central = (${n} + 1) / 2

            = ${mitad + 1}

            · Me = ${f(datos.mediana)}

        `;

    }


    // Identificar población o muestra

    const esMuestra =
        datos.tipo === "muestra";

    const simboloMedia =
        esMuestra ? "x̄" : "μ";

    const simboloVarianza =
        esMuestra ? "s²" : "σ²";

    const simboloDesviacion =
        esMuestra ? "s" : "σ";

    const formulaDenominador =
        esMuestra ? "(n − 1)" : "N";


    // Operaciones de la varianza

    const cuadrados = numeros
        .map(numero => {

            const valor = numero < 0
                ? `(${f(numero)})`
                : f(numero);

            const media = datos.media < 0
                ? `(${f(datos.media)})`
                : f(datos.media);

            return `(${valor} − ${media})²`;

        })
        .join(" + ");


    // Mitades para los cuartiles

    const mitadInferior =
        numeros.slice(0, mitad);

    const mitadSuperior =
        numeros.slice(Math.ceil(n / 2));


    // Mostrar el contenedor

    procedimientoCalculadora.hidden = false;


    procedimientoCalculadora.innerHTML = `

        <details class="procedimiento-general">

            <summary class="btn-procedimiento">

                <span>

                    <i data-lucide="book-open"></i>

                    Ver procedimiento matemático

                </span>

                <i data-lucide="chevron-down"></i>

            </summary>


            <div class="contenido-procedimiento">

                <div class="intro-procedimiento">

                    <h3>

                        Desarrollo paso a paso

                    </h3>

                    <p>

                        Análisis de ${n} datos mediante
                        estadística ${esMuestra
            ? "muestral"
            : "poblacional"}.

                    </p>

                    <p>

                        Los resultados se presentan con
                        hasta cuatro decimales. Los cálculos
                        internos conservan mayor precisión.

                    </p>

                </div>


                <!-- PASO 1 -->

                <article class="paso-matematico">

                    <div class="numero-paso">01</div>

                    <div class="contenido-paso">

                        <h4>Organización de los datos</h4>

                        <p>

                            Ordenamos los valores de menor
                            a mayor para facilitar su análisis.

                        </p>

                        <div class="formula-lab">

                            ${listaNumeros}

                        </div>

                        <strong>

                            Cantidad de datos = ${n}

                        </strong>

                    </div>

                </article>


                <!-- PASO 2 -->

                <article class="paso-matematico">

                    <div class="numero-paso">02</div>

                    <div class="contenido-paso">

                        <h4>Sumatoria</h4>

                        <p>

                            Sumamos todos los valores
                            del conjunto de datos.

                        </p>

                        <div class="formula-lab">

                            Σxᵢ = ${operacionSuma}

                        </div>

                        <strong>

                            Σxᵢ ≈ ${f(datos.suma)}

                        </strong>

                    </div>

                </article>


                <!-- PASO 3 -->

                <article class="paso-matematico">

                    <div class="numero-paso">03</div>

                    <div class="contenido-paso">

                        <h4>Media aritmética</h4>

                        <p>

                            Dividimos la sumatoria entre
                            la cantidad total de datos.

                        </p>

                        <div class="formula-lab">

                            ${simboloMedia} =
                            Σxᵢ / ${esMuestra ? "n" : "N"}

                            <br><br>

                            ${simboloMedia} =
                            ${f(datos.suma)} / ${n}

                        </div>

                        <strong>

                            ${simboloMedia} ≈ ${f(datos.media)}

                        </strong>

                    </div>

                </article>


                <!-- PASO 4 -->

                <article class="paso-matematico">

                    <div class="numero-paso">04</div>

                    <div class="contenido-paso">

                        <h4>Mediana</h4>

                        <p>

                            ${n % 2 === 0

            ? "Como la cantidad de datos es par, promediamos los dos valores centrales."

            : "Como la cantidad de datos es impar, seleccionamos el valor central."}

                        </p>

                        <div class="formula-lab">

                            ${procedimientoMediana}

                        </div>

                        <strong>

                            Me ≈ ${f(datos.mediana)}

                        </strong>

                    </div>

                </article>


                <!-- PASO 5 -->

                <article class="paso-matematico">

                    <div class="numero-paso">05</div>

                    <div class="contenido-paso">

                        <h4>Moda</h4>

                        <p>

                            Contamos las repeticiones de cada
                            valor e identificamos aquellos
                            con mayor frecuencia.

                        </p>

                        <div class="formula-lab">

                            ${generarFrecuenciasModa(numeros)}

                        </div>

                        <strong>

                            Mo = ${datos.moda}

                        </strong>

                    </div>

                </article>


                <!-- PASO 6 -->

                <article class="paso-matematico">

                    <div class="numero-paso">06</div>

                    <div class="contenido-paso">

                        <h4>Rango</h4>

                        <p>

                            Restamos el valor mínimo
                            al valor máximo.

                        </p>

                        <div class="formula-lab">

                            R = Xmáx − Xmín

                            <br><br>

                            R = ${f(datos.maximo)}
                            − (${f(datos.minimo)})

                        </div>

                        <strong>

                            R ≈ ${f(datos.rango)}

                        </strong>

                    </div>

                </article>


                <!-- PASO 7 -->

                <article class="paso-matematico">

                    <div class="numero-paso">07</div>

                    <div class="contenido-paso">

                        <h4>

                            Varianza ${esMuestra
            ? "muestral"
            : "poblacional"}

                        </h4>

                        <p>

                            Calculamos la diferencia entre
                            cada dato y la media, elevamos
                            al cuadrado y sumamos los resultados.

                        </p>

                        <div class="formula-lab">

                            ${simboloVarianza} =
                            Σ(xᵢ − ${simboloMedia})²
                            / ${formulaDenominador}

                            <br><br>

                            Σ(xᵢ − ${simboloMedia})² ≈

                            <br><br>

                            ${cuadrados}

                            <br><br>

                            Suma de cuadrados ≈
                            ${f(datos.sumaCuadrados)}

                            <br><br>

                            ${simboloVarianza} ≈
                            ${f(datos.sumaCuadrados)}
                            / ${datos.denominador}

                        </div>

                        <strong>

                            ${simboloVarianza} ≈
                            ${f(datos.varianza)}

                        </strong>

                    </div>

                </article>


                <!-- PASO 8 -->

                <article class="paso-matematico">

                    <div class="numero-paso">08</div>

                    <div class="contenido-paso">

                        <h4>Desviación estándar</h4>

                        <p>

                            Obtenemos la raíz cuadrada
                            de la varianza.

                        </p>

                        <div class="formula-lab">

                            ${simboloDesviacion} =
                            √${simboloVarianza}

                            <br><br>

                            ${simboloDesviacion} ≈
                            √${f(datos.varianza)}

                        </div>

                        <strong>

                            ${simboloDesviacion} ≈
                            ${f(datos.desviacion)}

                        </strong>

                    </div>

                </article>


                <!-- PASO 9 -->

                <article class="paso-matematico">

                    <div class="numero-paso">09</div>

                    <div class="contenido-paso">

                        <h4>Cuartiles</h4>

                        <p>

                            ${n === 1

            ? "Con un único dato, ambos cuartiles coinciden con ese valor."

            : "Dividimos los datos ordenados en dos mitades y calculamos la mediana de cada una. Si hay un número impar de datos, excluimos la mediana general."}

                        </p>

                        <div class="formula-lab">

                            Mitad inferior

                            <br>

                            ${mitadInferior.map(f).join(" · ")
        || f(numeros[0])}

                            <br><br>

                            Mitad superior

                            <br>

                            ${mitadSuperior.map(f).join(" · ")
        || f(numeros[0])}

                        </div>

                        <strong>

                            Q₁ ≈ ${f(datos.q1)}

                            <br>

                            Q₃ ≈ ${f(datos.q3)}

                        </strong>

                    </div>

                </article>

            </div>

        </details>

    `;


    if (window.lucide) {

        lucide.createIcons();

    }

}


/* =========================================
   14. FRECUENCIAS PARA EXPLICAR LA MODA
========================================= */

function generarFrecuenciasModa(numeros) {

    const frecuencias = new Map();

    numeros.forEach(numero => {

        frecuencias.set(

            numero,

            (frecuencias.get(numero) || 0) + 1

        );

    });

    const resultados = [];

    frecuencias.forEach((cantidad, numero) => {

        resultados.push(

            `${formatoLab(numero)} → ${cantidad}
            ${cantidad === 1 ? "vez" : "veces"}`

        );

    });

    return resultados.join("<br>");

}

/* =========================================
   15. ELEMENTOS DE FRECUENCIAS
========================================= */

const datosFrecuencias =
    document.getElementById("datosFrecuencias");

const btnGenerarTabla =
    document.getElementById("btnGenerarTabla");

const btnEjemploFrecuencia =
    document.getElementById("btnEjemploFrecuencia");

const btnImportarDatos =
    document.getElementById("btnImportarDatos");

const btnLimpiarFrecuencia =
    document.getElementById("btnLimpiarFrecuencia");

const errorFrecuencias =
    document.getElementById("errorFrecuencias");

const resultadoFrecuencias =
    document.getElementById("resultadoFrecuencias");

const cuerpoFrecuencias =
    document.getElementById("cuerpoFrecuencias");

const pieFrecuencias =
    document.getElementById("pieFrecuencias");

const totalDatosFrecuencia =
    document.getElementById("totalDatosFrecuencia");

const textoInterpretacionFrecuencia =
    document.getElementById("textoInterpretacionFrecuencia");

let graficoFrecuenciasLab = null;


/* =========================================
   16. CALCULAR FRECUENCIAS
========================================= */

function calcularFrecuenciasLab(datos) {

    const total = datos.length;

    const conteo = new Map();


    // Contar repeticiones

    datos.forEach(numero => {

        conteo.set(

            numero,

            (conteo.get(numero) || 0) + 1

        );

    });


    // Ordenar los valores

    const valores = [...conteo.keys()]

        .sort((a, b) => a - b);


    let acumulada = 0;


    const tabla = valores.map(valor => {

        const absoluta = conteo.get(valor);

        acumulada += absoluta;

        const relativa = absoluta / total;

        const relativaAcumulada =
            acumulada / total;

        const porcentaje = relativa * 100;


        return {

            valor: valor,

            fi: absoluta,

            Fi: acumulada,

            hi: relativa,

            Hi: relativaAcumulada,

            porcentaje: porcentaje

        };

    });


    return {

        total,

        tabla

    };

}


/* =========================================
   17. MOSTRAR LA TABLA
========================================= */

function mostrarTablaFrecuencias(resultado) {

    cuerpoFrecuencias.innerHTML = "";

    pieFrecuencias.innerHTML = "";


    resultado.tabla.forEach(fila => {

        const tr = document.createElement("tr");

        tr.innerHTML = `

            <td>${fila.valor.toLocaleString(
            "es-EC",
            { maximumSignificantDigits: 17 }
        )}</td>

            <td>${fila.fi}</td>

            <td>${fila.Fi}</td>

            <td>${formatoLab(fila.hi)}</td>

            <td>${formatoLab(fila.Hi)}</td>

            <td>
                ${formatoLab(fila.porcentaje)} %
            </td>

        `;

        cuerpoFrecuencias.appendChild(tr);

    });


    // Fila de totales

    pieFrecuencias.innerHTML = `

        <tr>

            <td>Total</td>

            <td>${resultado.total}</td>

            <td>—</td>

            <td>1</td>

            <td>—</td>

            <td>100 %</td>

        </tr>

    `;


    totalDatosFrecuencia.textContent =

        `${resultado.total} datos ·
        ${resultado.tabla.length} valores diferentes`;


    resultadoFrecuencias.hidden = false;

}


/* =========================================
   18. GRÁFICO DE BARRAS
========================================= */

function dibujarFrecuenciasLab(resultado) {

    const canvas = document.getElementById(
        "graficoFrecuenciasLab"
    );


    if (!window.Chart) {

        errorFrecuencias.textContent =
            "La tabla se generó, pero no se pudo cargar Chart.js.";

        return;

    }


    if (graficoFrecuenciasLab) {

        graficoFrecuenciasLab.destroy();

    }


    const contexto = canvas.getContext("2d");


    // Degradado de las barras

    const degradado =
        contexto.createLinearGradient(

            0, 0, 0, 350

        );

    degradado.addColorStop(0, "#D8B4FE");

    degradado.addColorStop(0.5, "#A855F7");

    degradado.addColorStop(1, "#6366F1");


    graficoFrecuenciasLab = new Chart(canvas, {

        type: "bar",

        data: {

            labels: resultado.tabla.map(

                fila => fila.valor.toLocaleString(
                    "es-EC",
                    { maximumSignificantDigits: 17 }
                )

            ),

            datasets: [{

                label: "Frecuencia absoluta",

                data: resultado.tabla.map(

                    fila => fila.fi

                ),

                backgroundColor: degradado,

                hoverBackgroundColor: "#22D3EE",

                borderRadius: 10,

                borderSkipped: false,

                maxBarThickness: 75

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

                    padding: 15,

                    cornerRadius: 12,

                    callbacks: {

                        afterLabel: contexto => {

                            const fila =
                                resultado.tabla[
                                contexto.dataIndex
                                ];

                            return (

                                "Porcentaje: " +

                                formatoLab(fila.porcentaje) +

                                " %"

                            );

                        }

                    }

                }

            },

            scales: {

                x: {

                    title: {

                        display: true,

                        text: "Valores observados",

                        color: "#C4B5FD"

                    },

                    grid: {

                        display: false

                    }

                },

                y: {

                    beginAtZero: true,

                    title: {

                        display: true,

                        text: "Frecuencia absoluta",

                        color: "#C4B5FD"

                    },

                    ticks: {

                        precision: 0

                    },

                    grid: {

                        color: "rgba(255,255,255,0.07)"

                    }

                }

            }

        }

    });

}


/* =========================================
   19. INTERPRETACIÓN AUTOMÁTICA
========================================= */

function interpretarFrecuenciasLab(resultado) {

    const maximaFrecuencia = Math.max(

        ...resultado.tabla.map(fila => fila.fi)

    );


    const predominantes = resultado.tabla.filter(

        fila => fila.fi === maximaFrecuencia

    );


    const porcentaje =

        (maximaFrecuencia / resultado.total) * 100;


    let texto =

        `El conjunto contiene ${resultado.total}
        observaciones distribuidas en
        ${resultado.tabla.length} valores diferentes. `;


    if (

        predominantes.length === resultado.tabla.length &&

        resultado.tabla.length > 1

    ) {

        texto +=

            `Todos los valores presentan la misma
            frecuencia absoluta de ${maximaFrecuencia}.
            No existe un valor predominante.`;

    } else if (predominantes.length === 1) {

        texto +=

            `El valor ${formatoLab(predominantes[0].valor)}
            presenta la mayor frecuencia, con
            ${maximaFrecuencia} observaciones,
            equivalentes al ${formatoLab(porcentaje)} %
            del total.`;

    } else {

        const valores = predominantes.map(

            fila => formatoLab(fila.valor)

        ).join(" · ");


        texto +=

            `Los valores ${valores} comparten
            la mayor frecuencia absoluta, con
            ${maximaFrecuencia} observaciones cada uno,
            equivalentes individualmente al
            ${formatoLab(porcentaje)} %.`;

    }


    texto +=

        " La suma de las frecuencias relativas es 1, equivalente al 100 % de los datos.";


    textoInterpretacionFrecuencia.textContent = texto;

}


/* =========================================
   20. GENERAR RESULTADOS
========================================= */

btnGenerarTabla.addEventListener("click", () => {

    try {

        errorFrecuencias.textContent = "";

        const datos = leerDatosLab(
            datosFrecuencias.value
        );

        const resultado =
            calcularFrecuenciasLab(datos);

        mostrarTablaFrecuencias(resultado);

        interpretarFrecuenciasLab(resultado);

        dibujarFrecuenciasLab(resultado);

    } catch (error) {

        resultadoFrecuencias.hidden = true;

        errorFrecuencias.textContent =
            error.message;

    }

});


/* =========================================
   21. CARGAR EJEMPLO
========================================= */

btnEjemploFrecuencia.addEventListener("click", () => {

    datosFrecuencias.value =
        "2, 3, 3, 4, 4, 4, 5, 5, 6, 6";

    errorFrecuencias.textContent = "";

    resultadoFrecuencias.hidden = true;

    datosFrecuencias.focus();

});


/* =========================================
   22. IMPORTAR DATOS DE CALCULADORA
========================================= */

btnImportarDatos.addEventListener("click", () => {

    if (!datosCalculadora.value.trim()) {

        errorFrecuencias.textContent =
            "Primero ingresa datos en la calculadora.";

        return;

    }

    datosFrecuencias.value =
        datosCalculadora.value;

    errorFrecuencias.textContent = "";

    resultadoFrecuencias.hidden = true;

    btnGenerarTabla.click();

});


/* =========================================
   23. LIMPIAR TABLA
========================================= */

btnLimpiarFrecuencia.addEventListener("click", () => {

    datosFrecuencias.value = "";

    errorFrecuencias.textContent = "";

    resultadoFrecuencias.hidden = true;

    cuerpoFrecuencias.innerHTML = "";

    pieFrecuencias.innerHTML = "";

    if (graficoFrecuenciasLab) {

        graficoFrecuenciasLab.destroy();

        graficoFrecuenciasLab = null;

    }

    datosFrecuencias.focus();

});


/* Ocultar resultados al modificar datos */

datosFrecuencias.addEventListener("input", () => {

    resultadoFrecuencias.hidden = true;

    errorFrecuencias.textContent = "";

});

/* =========================================
   24. SIMULADOR DE PROBABILIDAD
========================================= */

const dadoVirtual =
    document.getElementById("dadoVirtual");

const btnLanzarDado =
    document.getElementById("btnLanzarDado");

const btnReiniciarDado =
    document.getElementById("btnReiniciarDado");

const botonesSimulacion =
    document.querySelectorAll(".simulacion-btn");

const totalLanzamientos =
    document.getElementById("totalLanzamientos");

const caraFrecuente =
    document.getElementById("caraFrecuente");

const mayorFrecuenciaDado =
    document.getElementById("mayorFrecuenciaDado");

const ultimoLanzamiento =
    document.getElementById("ultimoLanzamiento");

const carasDado =
    document.getElementById("carasDado");

const interpretacionDado =
    document.getElementById("interpretacionDado");


/* =========================================
   25. VARIABLES DEL EXPERIMENTO
========================================= */

let conteoDados = [0, 0, 0, 0, 0, 0];

let cantidadLanzamientos = 0;

let graficoDados = null;

let dadoEnMovimiento = false;

const simbolosDados = [

    "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"

];

const probabilidadTeorica = 100 / 6;


/* =========================================
   26. GENERAR NÚMERO ALEATORIO
========================================= */

function generarNumeroDado() {

    return Math.floor(
        Math.random() * 6
    ) + 1;

}


/* =========================================
   27. DIBUJAR LAS CARAS DEL DADO
========================================= */

function mostrarCaraDado(numero) {

    const posiciones = {

        1: [5],

        2: [1, 9],

        3: [1, 5, 9],

        4: [1, 3, 7, 9],

        5: [1, 3, 5, 7, 9],

        6: [1, 3, 4, 6, 7, 9]

    };


    dadoVirtual.innerHTML = "";


    for (let i = 1; i <= 9; i++) {

        const punto =
            document.createElement("div");

        punto.className = "punto-dado";

        if (!posiciones[numero].includes(i)) {

            punto.classList.add("oculto");

        }

        dadoVirtual.appendChild(punto);

    }

}


/* =========================================
   28. CONTROLAR LOS BOTONES
========================================= */

function bloquearBotonesDado(estado) {

    btnLanzarDado.disabled = estado;

    btnReiniciarDado.disabled = estado;

    botonesSimulacion.forEach(boton => {

        boton.disabled = estado;

    });

}


/* =========================================
   29. REALIZAR LANZAMIENTOS
========================================= */

function lanzarDados(cantidad) {

    if (dadoEnMovimiento) return;

    dadoEnMovimiento = true;

    bloquearBotonesDado(true);

    dadoVirtual.classList.add("lanzando");


    const reducirMovimiento = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;


    const duracion = reducirMovimiento ? 0 : 650;


    setTimeout(() => {

        let resultado = 0;


        for (let i = 0; i < cantidad; i++) {

            resultado = generarNumeroDado();

            conteoDados[resultado - 1]++;

            cantidadLanzamientos++;

        }


        mostrarCaraDado(resultado);

        dadoVirtual.classList.remove("lanzando");


        if (cantidad === 1) {

            ultimoLanzamiento.textContent =
                `Obtuviste un ${resultado}`;

        } else {

            ultimoLanzamiento.textContent =

                `${cantidad} lanzamientos realizados.
                Último resultado: ${resultado}`;

        }


        dadoEnMovimiento = false;

        bloquearBotonesDado(false);

        actualizarExperimento();


    }, duracion);

}


/* =========================================
   30. ACTUALIZAR INDICADORES
========================================= */

function actualizarExperimento() {

    totalLanzamientos.textContent =
        cantidadLanzamientos.toLocaleString("es-EC");


    const maximaFrecuencia =
        Math.max(...conteoDados);


    mayorFrecuenciaDado.textContent =
        maximaFrecuencia.toLocaleString("es-EC");


    const carasPredominantes = conteoDados

        .map((cantidad, indice) =>

            cantidad === maximaFrecuencia

                ? indice + 1

                : null

        )

        .filter(valor => valor !== null);


    if (cantidadLanzamientos === 0) {

        caraFrecuente.textContent = "—";

    } else if (carasPredominantes.length === 1) {

        caraFrecuente.textContent =
            carasPredominantes[0];

    } else {

        caraFrecuente.textContent = "Empate";

    }


    mostrarResultadosDados(maximaFrecuencia);

    interpretarExperimento();

    actualizarGraficoDados();

}


/* =========================================
   31. MOSTRAR RESULTADOS DE CADA CARA
========================================= */

function mostrarResultadosDados(maximaFrecuencia) {

    carasDado.innerHTML = "";


    conteoDados.forEach((cantidad, indice) => {

        const porcentaje = cantidadLanzamientos > 0

            ? (cantidad / cantidadLanzamientos) * 100

            : 0;


        const tarjeta =
            document.createElement("article");

        tarjeta.className = "cara-resultado";


        if (

            cantidad === maximaFrecuencia &&

            cantidadLanzamientos > 0

        ) {

            tarjeta.classList.add("destacada");

        }


        tarjeta.innerHTML = `

            <span class="simbolo-dado"
                  aria-hidden="true">

                ${simbolosDados[indice]}

            </span>

            <small>Cara ${indice + 1}</small>

            <strong>

                ${cantidad.toLocaleString("es-EC")}

            </strong>

            <small>Apariciones</small>

            <span class="porcentaje-cara">

                ${cantidadLanzamientos > 0

                ? porcentaje.toLocaleString(
                    "es-EC",
                    {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    }
                ) + " %"

                : "—"}

            </span>

        `;

        carasDado.appendChild(tarjeta);

    });

}


/* =========================================
   32. GRÁFICO COMPARATIVO
========================================= */

function actualizarGraficoDados() {

    const canvas = document.getElementById(
        "graficoProbabilidad"
    );


    if (!window.Chart) {

        document.getElementById(
            "errorGraficoDado"
        ).textContent =
            "No se pudo cargar la biblioteca de gráficos.";

        return;

    }


    const probabilidades = conteoDados.map(

        cantidad => cantidadLanzamientos > 0

            ? (cantidad / cantidadLanzamientos) * 100

            : null

    );


    if (graficoDados) {

        graficoDados.data.datasets[0].data =
            probabilidades;

        graficoDados.update();

        return;

    }


    graficoDados = new Chart(canvas, {

        type: "bar",

        data: {

            labels: [

                "Cara 1",

                "Cara 2",

                "Cara 3",

                "Cara 4",

                "Cara 5",

                "Cara 6"

            ],

            datasets: [

                {

                    label: "Experimental",

                    data: probabilidades,

                    backgroundColor: [

                        "#8B5CF6",

                        "#6366F1",

                        "#A855F7",

                        "#C084FC",

                        "#818CF8",

                        "#9333EA"

                    ],

                    borderRadius: 9,

                    borderSkipped: false,

                    maxBarThickness: 65,

                    order: 2

                },

                {

                    type: "line",

                    label: "Teórica (16,67 %)",

                    data: Array(6).fill(
                        probabilidadTeorica
                    ),

                    borderColor: "#22D3EE",

                    backgroundColor: "#22D3EE",

                    borderWidth: 3,

                    borderDash: [8, 6],

                    pointRadius: 4,

                    fill: false,

                    order: 1

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    position: "bottom",

                    labels: {

                        color: "#D1CBE7",

                        padding: 20,

                        usePointStyle: true

                    }

                },

                tooltip: {

                    backgroundColor: "#191727",

                    padding: 14,

                    callbacks: {

                        label: contexto => {

                            const porcentaje =
                                contexto.parsed.y;

                            return (

                                contexto.dataset.label +

                                ": " +

                                porcentaje.toLocaleString(

                                    "es-EC",

                                    {
                                        maximumFractionDigits: 2
                                    }

                                ) +

                                " %"

                            );

                        }

                    }

                }

            },

            scales: {

                y: {

                    beginAtZero: true,

                    suggestedMax: 25,

                    ticks: {

                        callback: valor =>
                            valor + " %"

                    },

                    grid: {

                        color: "rgba(255,255,255,0.07)"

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
   33. INTERPRETACIÓN AUTOMÁTICA
========================================= */

function interpretarExperimento() {

    if (cantidadLanzamientos === 0) {

        interpretacionDado.textContent =

            "Realiza lanzamientos para comparar la probabilidad experimental con la probabilidad teórica.";

        return;

    }


    const maximaFrecuencia =
        Math.max(...conteoDados);


    const predominantes = conteoDados

        .map((cantidad, indice) =>

            cantidad === maximaFrecuencia

                ? indice + 1

                : null

        )

        .filter(valor => valor !== null);


    const porcentaje =

        (maximaFrecuencia / cantidadLanzamientos)
        * 100;


    const diferenciaMaxima = Math.max(

        ...conteoDados.map(cantidad =>

            Math.abs(

                (cantidad / cantidadLanzamientos)
                * 100 - probabilidadTeorica

            )

        )

    );


    let texto =

        `Se han realizado ${cantidadLanzamientos}
        lanzamientos de un dado de seis caras. `;


    if (predominantes.length === 1) {

        texto +=

            `La cara ${predominantes[0]}
            presenta la mayor frecuencia, con
            ${maximaFrecuencia} apariciones,
            equivalentes al ${formatoLab(porcentaje)} %
            de los lanzamientos. `;

    } else {

        texto +=

            `Las caras ${predominantes.join(", ")}
            comparten la mayor frecuencia, con
            ${maximaFrecuencia} apariciones cada una. `;

    }


    texto +=

        `La probabilidad teórica de cada cara es
        aproximadamente 16,67 %. La mayor diferencia
        absoluta observada respecto a ese valor es de
        ${formatoLab(diferenciaMaxima)}
        puntos porcentuales. `;


    texto +=

        "Según la ley de los grandes números, al aumentar la cantidad de lanzamientos independientes, las frecuencias relativas tienden a aproximarse a sus probabilidades teóricas, aunque pueden presentarse fluctuaciones.";


    interpretacionDado.textContent = texto;

}


/* =========================================
   34. EVENTOS DE LOS BOTONES
========================================= */

btnLanzarDado.addEventListener("click", () => {

    lanzarDados(1);

});


botonesSimulacion.forEach(boton => {

    boton.addEventListener("click", () => {

        const cantidad = Number(
            boton.dataset.cantidad
        );

        lanzarDados(cantidad);

    });

});


/* =========================================
   35. REINICIAR EXPERIMENTO
========================================= */

btnReiniciarDado.addEventListener("click", () => {

    conteoDados = [0, 0, 0, 0, 0, 0];

    cantidadLanzamientos = 0;

    dadoVirtual.innerHTML = "<span>?</span>";

    ultimoLanzamiento.textContent =
        "Realiza tu primer lanzamiento";

    actualizarExperimento();

});


/* =========================================
   36. INICIALIZAR SIMULADOR
========================================= */

mostrarResultadosDados(0);


const botonPanelProbabilidad =
    document.querySelector(
        '[data-panel="panelProbabilidad"]'
    );


botonPanelProbabilidad.addEventListener(
    "click",

    () => {

        requestAnimationFrame(() => {

            actualizarExperimento();

            if (graficoDados) {

                graficoDados.resize();

            }

        });

    }

);
