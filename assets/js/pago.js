document.addEventListener('DOMContentLoaded', async () => {

    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    let reservaState = {
        plan: null,
        precio: 0,
        id: null,
        categoria: null,
        personas: null,
        fecha: null,
        hora: null,
    };

    const params = new URLSearchParams(window.location.search);
    const plan = params.get('plan');
    const precio = params.get('precio');
    const id = params.get('id');
    const categoria = params.get('categoria');
    const personas = params.get('personas');
    const fecha = params.get('fecha');
    const hora = params.get('hora');

    const paso1 = document.getElementById('paso1');
    const paso2 = document.getElementById('paso2');

    const resumenReserva = document.getElementById('resumen-reserva');
    const botonesHora = document.getElementById('botones-hora');
    const continuarBtn = document.getElementById('continuar-reserva');
    const volverAtrasBtn = document.getElementById('volver-atras');
    const formReserva = document.getElementById('form-reserva');
    const numeroReserva = document.getElementById('numero-reserva');
    const volverInicioBtn = document.getElementById('volver-inicio');
    const infoServicio = document.getElementById('info-servicio');

    const telefonoInput = document.querySelector("#telefono");
    const iti = window.intlTelInput(telefonoInput, {
        initialCountry: "co",
        autoHideDialCode: false,
        separateDialCode: true,
        preferredCountries: ["co", "us", "mx"],
        nationalMode: false,
        autoPlaceholder: "polite",
        utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.19/js/utils.js"
    });

    function formatearPrecio(valor) {
        return valor.toLocaleString('es-CO');
    }

    if (plan && precio && id && categoria && personas && fecha && hora) {
        reservaState = {
            plan: plan,
            precio: parseInt(precio) || 0,
            id: parseInt(id),
            categoria: categoria.toLowerCase(),
            personas: parseInt(personas),
            fecha: fecha,
            precioTotal: (parseInt(precio) || 0),
            hora: hora
        };

        paso1.style.display = 'block';
        paso2.style.display = 'none';

        actualizarResumenReserva();

    } else {
        window.location.href = '../index.html';
        return;
    }

    // Función para ocultar elementos ya seleccionados
    // function ocultarSeleccionesYaRealizadas() {
    //     // Ocultar sección de número de personas
    //     const seccionPersonas = document.querySelector('.personas-selection');
    //     if (seccionPersonas) {
    //         seccionPersonas.style.display = 'none';
    //     }

    //     // Ocultar sección de fecha
    //     const seccionFecha = document.querySelector('.fecha-selection');
    //     if (seccionFecha) {
    //         seccionFecha.style.display = 'none';
    //     }

    //     // Ocultar sección de servicio si solo hay una categoría
    //     const seccionServicio = document.querySelector('.servicio-selection');
    //     if (seccionServicio) {
    //         seccionServicio.style.display = 'none';
    //     }

    //     // Mostrar resumen de la selección previa
    //     mostrarResumenSeleccionPrevia();
    // }

    // // Mostrar resumen de lo que se seleccionó previamente
    // function mostrarResumenSeleccionPrevia() {
    //     const fechaObj = new Date(reservaState.fecha);
    //     const fechaFormateada = fechaObj.toLocaleDateString('es-ES', {
    //         weekday: 'long',
    //         year: 'numeric',
    //         month: 'long',
    //         day: 'numeric'
    //     });

    //     const resumenHTML = `
    //         <div class="selection-summary">
    //             <h3>Resumen de tu selección</h3>
    //             <div class="summary-details">
    //                 <p><strong>Servicio:</strong> ${categoria}</p>
    //                 <p><strong>Plan:</strong> ${plan}</p>
    //                 <p><strong>Personas:</strong> ${reservaState.personas} ${reservaState.personas === 1 ? 'persona' : 'personas'}</p>
    //                 <p><strong>Fecha:</strong> ${fechaFormateada}</p>
    //                 <p><strong>Precio total:</strong> $${formatearPrecio(reservaState.precioTotal)} COP</p>
    //             </div>
    //             <button class="btn back-btn" onclick="volverASeleccion()">← Cambiar Selección</button>
    //         </div>
    //     `;

    //     // Insertar el resumen al inicio del paso 1
    //     const primerElemento = paso1.firstElementChild;
    //     const resumenDiv = document.createElement('div');
    //     resumenDiv.innerHTML = resumenHTML;
    //     paso1.insertBefore(resumenDiv, primerElemento);
    // }

    // Función para volver a la selección anterior
    window.volverASeleccion = function () {
        window.location.href = '../index.html';
    }



    // Cargar y mostrar horarios para la fecha seleccionada
    // async function cargarYMostrarHorarios() {
    //     try {
    //         const espacios = await obtenerEspaciosDisponibles();
    //         const espacio = espacios.find(item => item.id == reservaState.idEspacio);

    //         if (espacio) {
    //             const horaInicio = espacio.horaInicio.slice(0, 5);
    //             const horaCierre = espacio.horaCierre.slice(0, 5);
    //             generarBotonesHora(horaInicio, horaCierre);
    //         }
    //     } catch (error) {
    //         console.error('Error cargando horarios:', error);
    //     }
    // }

    // function generarBotonesHora(horaInicio, horaCierre) {
    //     botonesHora.innerHTML = '';

    //     const inicioHoras = parseInt(horaInicio.split(':')[0]);
    //     const inicioMinutos = parseInt(horaInicio.split(':')[1]);
    //     const cierreHoras = parseInt(horaCierre.split(':')[0]);
    //     const cierreMinutos = parseInt(horaCierre.split(':')[1]);

    //     let horaActual = new Date();
    //     horaActual.setHours(inicioHoras, inicioMinutos, 0);

    //     const horaFinal = new Date();
    //     horaFinal.setHours(cierreHoras, cierreMinutos, 0);

    //     while (horaActual < horaFinal) {
    //         const horaStr = horaActual.getHours().toString().padStart(2, '0');
    //         const minutosStr = horaActual.getMinutes().toString().padStart(2, '0');
    //         const horaCompleta = `${horaStr}:${minutosStr}`;

    //         const botonHora = document.createElement('button');
    //         botonHora.type = 'button';
    //         botonHora.classList.add('boton-hora');
    //         botonHora.textContent = horaCompleta;
    //         botonHora.dataset.hora = horaCompleta;

    //         botonHora.addEventListener('click', () => {
    //             const horasSeleccionadas = document.querySelectorAll('.boton-hora.seleccionado');
    //             horasSeleccionadas.forEach(h => h.classList.remove('seleccionado'));
    //             botonHora.classList.add('seleccionado');
    //             reservaState.hora = horaCompleta;
    //         });

    //         botonesHora.appendChild(botonHora);
    //         horaActual.setMinutes(horaActual.getMinutes() + 30);
    //     }
    // }

    async function obtenerEspaciosDisponibles() {
        try {
            const respuesta = await fetch('https://backendserver.cloud/b8-app/b8/espacios-comida');
            const datos = await respuesta.json();
            return datos;
        } catch (error) {
            console.error("Error al obtener los espacios disponibles:", error);
            return [];
        }
    }

    function validarPaso1() {
        return (
            reservaState.personas !== null &&
            reservaState.servicio !== null &&
            reservaState.fecha !== null &&
            reservaState.hora !== null
        );
    }

    // Event listeners
    // continuarBtn.addEventListener('click', () => {
    //     if (validarPaso1()) {
    //         actualizarResumenReserva();
    //         paso1.style.display = 'none';
    //         paso2.style.display = 'block';
    //     } else {
    //         Swal.fire({
    //             icon: 'warning',
    //             title: 'Información incompleta',
    //             text: 'Por favor, selecciona una hora para continuar.',
    //             confirmButtonColor: '#054ea9'
    //         });
    //     }
    // });

    volverAtrasBtn.addEventListener('click', (e) => {
        e.preventDefault();
        paso2.style.display = 'none';
        paso1.style.display = 'block';
    });

    formReserva.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!iti.isValidNumber()) {
            Swal.fire({
                icon: 'error',
                title: 'Número de teléfono inválido',
                text: 'Por favor, introduce un número de teléfono válido.',
                confirmButtonColor: '#054ea9'
            });
            return;
        }

        await enviarReserva();
    });

    volverInicioBtn.addEventListener('click', () => {
        window.location.href = '../index.html';
    });


    function actualizarResumenReserva() {
        const [year, month, day] = reservaState.fecha.split('-').map(Number);
        const fechaObj = new Date(year, month - 1, day); // Esto ya es local
        
        const dia = fechaObj.getDate(); // Ojo: getDate, NO getUTCDate
        const mes = fechaObj.toLocaleString('es', { month: 'long' });
        const año = fechaObj.getFullYear();
        const diaSemana = fechaObj.toLocaleString('es', { weekday: 'long' });

        resumenReserva.innerHTML = `
            Reservar una mesa para ${reservaState.personas} ${reservaState.personas === 1 ? 'persona' : 'personas'} ${diaSemana}, ${dia} de ${mes} de ${año}, ${reservaState.hora}
            <br><strong>Plan: ${plan}</strong>
            <br><strong>Precio total: ${formatearPrecio(reservaState.precioTotal)} COP</strong>
        `;
    }

    async function enviarReserva() {
        const nuevaReserva = {
            idTitular: document.getElementById('identificacion').value,
            tipoIdTitular: document.getElementById('tipo-documento').value,
            nombreTitular: document.getElementById('nombre').value + ' ' + document.getElementById('apellido').value,
            emailTitular: document.getElementById('email').value,
            telefonoTitular: iti.getNumber(),
            fecha: reservaState.fecha,
            horaEstimada: reservaState.hora,
            cantidadComensales: reservaState.personas,
            idEspacio: reservaState.id,
            notas: document.getElementById('notas').value,
            precioTotal: reservaState.precioTotal
        };
        console.log("Datos de la reserva:", nuevaReserva);

        try {
            Swal.fire({
                title: 'Dirigiendote a la pasarela de pago',
                text: 'Por favor espera un momento...',
                allowOutsideClick: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });

            const respuesta = await fetch('https://backendserver.cloud/restaurant-app/reservas/espacios', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Restaurant-Id': 'b8'
                },
                body: JSON.stringify(nuevaReserva)
            });
            console.log("Respuesta de la reserva:", respuesta);
            const data = await respuesta.json();

            if (respuesta.ok) {
                const numReserva = data?.numReserva;

                try {
                    const consultaReservaResponse = await fetch(`https://backendserver.cloud/restaurant-app/reservas/${numReserva}`, {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-Restaurant-Id': 'b8' 
                        }
                    });
                    const reservaCompleta = await consultaReservaResponse.json();

                    if (consultaReservaResponse.ok) {
                        reservaCompleta.enlace = CONFIG.ENLACE_VOUCHER;
                        reservaCompleta.totalPago = reservaState.precioTotal;
                        reservaCompleta.cuposReservados = reservaState.personas;
                        reservaCompleta.horaEstimada = reservaState.hora;
                        reservaCompleta.precioPorPersona = reservaState.precioPorPersona;
                        const notificacionResponse = await fetch(`https://backendserver.cloud/messaging-app/regatta/email/reserva/confirmar`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(reservaCompleta)
                        });

                        await notificacionResponse.json();
                    }
                } catch (error) {
                    console.error("Error al consultar o notificar la reserva:", error.message);
                }

                Swal.close();
                numeroReserva.textContent = numReserva;
                paso1.style.display = 'none';
                paso2.style.display = 'block';

            } else {
                throw new Error(data.message || 'Error en la reserva');
            }
        } catch (error) {
            Swal.close();

            Swal.fire({
                icon: 'error',
                title: 'Ocurrió un error al guardar la reserva',
                text: error.message,
                confirmButtonText: 'Aceptar',
                confirmButtonColor: '#054ea9'
            });
        }
    }
});