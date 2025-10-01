const typesContainer = document.getElementById('typesContainer');


let selectionState = {
    categoria: null,
    personas: null,
    fecha: null,
    espaciosDisponibles: []
};



function loadCategories() {
    fetch('https://backendserver.cloud/restaurant-app/configs', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'X-Restaurant-Id': 'b8'
        }
    })
        .then(response => response.json())
        .then(configs => {
            const categoriasComida = configs.filter(item => item.entidad === "CATEGORIA_ESPACIO_COMIDA");
            displayCategoryCards(categoriasComida);
        })
        .catch(error => {
            console.error('Error cargando categorías:', error);
            typesContainer.innerHTML = '<p>Error al cargar las categorías.</p>';
        });
}


function displayCategoryCards(categories) {
    typesContainer.innerHTML = '';

    categories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'type-card';
        categoryCard.innerHTML = `
            <img src="assets/img/${category.detalle.toLowerCase()}.jpg" alt="${category.detalle}">
            <div class="type-content">
                <h3>${category.detalle}</h3>
                <button class="btn reserve-btn" onclick="selectCategoryAndShowPersonsDate('${category.codigo}', '${category.detalle}')">Seleccionar</button>
            </div>
        `;
        typesContainer.appendChild(categoryCard);
    });
}


function selectCategoryAndShowPersonsDate(categoryCode, categoryDetalle) {
    selectionState.categoria = categoryCode;
    selectionState.detalleCategoria = categoryDetalle;
    displayPersonsDateSelector();
}


function displayPersonsDateSelector() {

    const today = new Date();
    const formattedToday = today.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    console.log(formattedToday);

    typesContainer.innerHTML = `

        <div class="current-date-banner">
            <p>Fecha: <strong>${formattedToday}</strong></p>
        </div>

        <div class="selection-container">
            <div class="selection-header">
                <h2>Reserva para ${selectionState.detalleCategoria}</h2>
                <p>Selecciona el número de personas y la fecha</p>
            </div>
            
            <div class="persons-selection">
                <h3>¿Para cuántas personas?</h3>
                <div class="persons-buttons">
                    <button class="person-btn" data-persons="1">1 Persona</button>
                    <button class="person-btn" data-persons="2">2 Personas</button>
                    <button class="person-btn" data-persons="3">3 Personas</button>
                    <button class="person-btn" data-persons="4">4 Personas</button>
                    <button class="person-btn" data-persons="5">5 Personas</button>
                    <button class="person-btn" data-persons="6">6 Personas</button>
                    <button class="person-btn" data-persons="7">7 Personas</button>
                    <button class="person-btn" data-persons="8">8 Personas</button>
                    <button class="person-btn" data-persons="9">9 Personas</button>
                    <button class="person-btn" data-persons="10">10 Personas</button>
                    <button class="person-btn" data-persons="11">11 Personas</button>
                    <button class="person-btn" data-persons="12">12 Personas</button>
                    <button class="person-btn" data-persons="13">13 Personas</button>
                    <button class="person-btn" data-persons="14">14 Personas</button>
                </div>
            </div>

            <div class="date-selection">
                <h3>Selecciona la fecha</h3>
                <div id="month-selector" class="month-selector"></div>
                <div id="calendar-container" class="calendar-container"></div>
            </div>

            <div class="action-buttons">
                <button class="btn back-btn" onclick="loadCategories()">← Volver a Categorías</button>
                <button class="btn continue-btn" id="continue-to-plans" disabled onclick="showAvailablePlans()">Ver Planes Disponibles</button>
            </div>
        </div>
    `;

    setupPersonsDateSelection();
}

function setupPersonsDateSelection() {
    const personButtons = document.querySelectorAll('.person-btn');
    personButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            personButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectionState.personas = parseInt(btn.dataset.persons);
            checkContinueButtonState();
        });
    });

    setupMonthSelector();
    generateCalendar();
}

function setupMonthSelector() {
    const monthSelector = document.getElementById('month-selector');
    const monthNames = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
        'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

    const currentMonth = new Date().getMonth();

    monthSelector.innerHTML = '';

    for (let i = 0; i < 3; i++) {
        let monthIndex = (currentMonth + i) % 12;
        const monthName = monthNames[monthIndex];

        const monthBtn = document.createElement('button');
        monthBtn.classList.add('month-btn');
        monthBtn.dataset.month = monthName;
        monthBtn.textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);

        if (i === 0) {
            monthBtn.classList.add('selected');
            selectionState.mesSeleccionado = monthName;
        }

        monthBtn.addEventListener('click', () => {
            document.querySelectorAll('.month-btn').forEach(b => b.classList.remove('selected'));
            monthBtn.classList.add('selected');
            selectionState.mesSeleccionado = monthName;
            generateCalendar(monthName);
        });

        monthSelector.appendChild(monthBtn);
    }
}

function generateCalendar(selectedMonth = null) {
    const calendarContainer = document.getElementById('calendar-container');
    const monthNames = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
        'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

    const month = selectedMonth || selectionState.mesSeleccionado;
    const monthIndex = monthNames.indexOf(month);
    const currentYear = new Date().getFullYear();

    const firstDay = new Date(currentYear, monthIndex, 1);
    const lastDay = new Date(currentYear, monthIndex + 1, 0);
    const daysInMonth = lastDay.getDate();

    let firstDayOfWeek = firstDay.getDay() - 1;
    if (firstDayOfWeek < 0) firstDayOfWeek = 6;

    calendarContainer.innerHTML = `
        <div class="calendar-header">
            <div>L</div><div>M</div><div>X</div><div>J</div><div>V</div><div>S</div><div>D</div>
        </div>
        <div class="calendar-days" id="calendar-days"></div>
    `;

    const calendarDays = document.getElementById('calendar-days');

    for (let i = 0; i < firstDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.classList.add('calendar-day', 'empty');
        calendarDays.appendChild(emptyDay);
    }

    const today = new Date();
    const twoMonthsLater = new Date();
    twoMonthsLater.setMonth(today.getMonth() + 2);

    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.classList.add('calendar-day');
        dayElement.textContent = day;

        const dayDate = new Date(currentYear, monthIndex, day);

        if (dayDate < today.setHours(0, 0, 0, 0) || dayDate > twoMonthsLater) {
            dayElement.classList.add('disabled');
        } else {
            dayElement.addEventListener('click', () => {
                document.querySelectorAll('.calendar-day.selected').forEach(d => d.classList.remove('selected'));
                dayElement.classList.add('selected');

                const selectedDate = `${currentYear}-${(monthIndex + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
                selectionState.fecha = selectedDate;
                console.log('Fecha seleccionada:', selectionState.fecha);
                checkContinueButtonState();
            });
        }

        calendarDays.appendChild(dayElement);
    }
}

function checkContinueButtonState() {
    const continueBtn = document.getElementById('continue-to-plans');
    if (selectionState.personas && selectionState.fecha) {
        continueBtn.disabled = false;
        continueBtn.classList.add('enabled');
    } else {
        continueBtn.disabled = true;
        continueBtn.classList.remove('enabled');
    }
}

async function showAvailablePlans() {
    try {
        typesContainer.innerHTML = '<div class="loading">Cargando planes disponibles...</div>';

        const codigoCategoria = selectionState.categoria.toUpperCase();
        const fechaSeleccionada = selectionState.fecha;
        const cuposSeleccionados = selectionState.personas;

        const url = `https://backendserver.cloud/restaurant-app/espacios-comida/chequear-disponibilidad?refCategoria=${codigoCategoria}&fecha=${fechaSeleccionada}&pax=${cuposSeleccionados}`;

        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'X-Restaurant-Id': 'b8'
            }
        });

        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const allSpaces = await response.json();
        displayFilteredPlans(allSpaces);

    } catch (error) {
        console.error('Error cargando planes:', error);
        typesContainer.innerHTML = '<p>Error al cargar los planes disponibles.</p>';
    }
}


function displayFilteredPlans(spaces) {
    if (spaces.length === 0) {
        typesContainer.innerHTML = `
            <div class="no-plans">
                <h3>No hay planes disponibles</h3>
                <p>No encontramos planes disponibles para ${selectionState.categoria} con ${selectionState.personas} personas en la fecha seleccionada.</p>
                <button class="btn back-btn" onclick="selectCategoryAndShowPersonsDate('${selectionState.categoria}')">← Cambiar Fecha/Personas</button>
                <button class="btn back-btn" onclick="loadCategories()">← Volver a Categorías</button>
            </div>
        `;
        return;
    }

    spaces.sort((a, b) => {
        const [hA, mA] = a.espacioComida.horaInicio.split(':').map(Number);
        const [hB, mB] = b.espacioComida.horaInicio.split(':').map(Number);
        return hA * 60 + mA - (hB * 60 + mB);
    });

    const [year, month, day] = selectionState.fecha.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day, 12, 0, 0);
    const formattedDate = dateObj.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    console.log(formattedDate);

    const today = new Date();
    const formattedToday = today.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    console.log(formattedToday);
    

    typesContainer.innerHTML = `
        <div class="current-date-banner">
            <p>Fecha: <strong>${formattedToday}</strong></p>
        </div>

        <div class="plans-container">
            <div class="plans-header">
                <h2>Planes Disponibles</h2>
                <p><strong>${selectionState.personas} ${selectionState.personas === 1 ? 'persona' : 'personas'}</strong> - ${formattedDate}</p>
            </div>
            <div class="plans-grid" id="plans-grid"></div>
            <div class="action-buttons">
                <button class="btn back-btn" onclick="selectCategoryAndShowPersonsDate('${selectionState.categoria}')">← Cambiar Fecha/Personas</button>
                <button class="btn back-btn" onclick="loadCategories()">← Volver a Categorías</button>
            </div>
        </div>
    `;

    const plansGrid = document.getElementById('plans-grid');

    spaces.forEach(space => {
        const planCard = document.createElement('div');
        planCard.className = 'plan-card';

        const totalPrice = space.espacioComida.precios.filter(price => (selectionState.personas >= price.cuposDesde && selectionState.personas <= price.cuposHasta))[0]?.precioTotal || 0;

        planCard.innerHTML = `
            <!-- <img src="assets/img/almuerzo.jpg" alt="${space.espacioComida.nombre}"> -->
            <div class="plan-content">
                <h3>${space.espacioComida.nombre}</h3>
                <p>${space.espacioComida.descripcion}</p>
                <div class="plan-details">
                    <p class="total-price">Valor: $${totalPrice.toLocaleString('es-CO')}</p>
                </div>
                
                <!-- Contenedor de botones -->
                <div class="button-container">
                    <button class="btn reserve-btn" onclick="proceedToReservation('${space.espacioComida.nombre}', '${totalPrice}', '${space.espacioComida.id}', '${space.espacioComida.horaInicio}')">Reservar</button>
                    
                    <!-- Botón de información con tooltip -->
                    <div class="info-button-container">
                        <button class="info-btn" data-tooltip="Cupos disponibles: ${space.espacioComida.capacidadOnline}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                                <path d="M12 16V12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <div class="tooltip">Cupos disponibles: ${space.espacioComida.capacidadOnline}</div>
                    </div>
                </div>
            </div>
        `;
        plansGrid.appendChild(planCard);
    });

    initializeTooltips();
}

function initializeTooltips() {
    const infoButtons = document.querySelectorAll('.info-btn');

    infoButtons.forEach(button => {
        const tooltip = button.parentElement.querySelector('.tooltip');

        button.addEventListener('mouseenter', () => {
            tooltip.style.visibility = 'visible';
            tooltip.style.opacity = '1';
            tooltip.style.transform = 'translateX(-50%) translateY(-10px)';
        });

        button.addEventListener('mouseleave', () => {
            tooltip.style.visibility = 'hidden';
            tooltip.style.opacity = '0';
            tooltip.style.transform = 'translateX(-50%) translateY(0)';
        });

        button.addEventListener('click', (e) => {
            e.preventDefault();
            const isVisible = tooltip.style.visibility === 'visible';

            document.querySelectorAll('.tooltip').forEach(t => {
                t.style.visibility = 'hidden';
                t.style.opacity = '0';
            });

            if (!isVisible) {
                tooltip.style.visibility = 'visible';
                tooltip.style.opacity = '1';
                tooltip.style.transform = 'translateX(-50%) translateY(-10px)';

                setTimeout(() => {
                    tooltip.style.visibility = 'hidden';
                    tooltip.style.opacity = '0';
                    tooltip.style.transform = 'translateX(-50%) translateY(0)';
                }, 3000);
            }
        });
    });
}


function proceedToReservation(planName, pricePerPerson, spaceId, hora) {

    const params = new URLSearchParams({
        plan: planName,
        precio: pricePerPerson,
        id: spaceId,
        categoria: selectionState.categoria,
        personas: selectionState.personas,
        fecha: selectionState.fecha,
        hora: hora
    });

    window.location.href = `pages/pago.html?${params.toString()}`;
    console.log(params.toString());
}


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

const searchFab = document.querySelector('.search-fab');
if (searchFab) {
    searchFab.addEventListener('click', () => {
        const numero = '573183962472';
        const mensaje = encodeURIComponent('Hola, deseo más información sobre las reservas');
        const urlWhatsapp = `https://wa.me/${numero}?text=${mensaje}`;
        window.open(urlWhatsapp, '_blank');
    });
}

document.addEventListener('DOMContentLoaded', loadCategories);