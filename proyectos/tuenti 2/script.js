// Variables globales
let currentCarousel = 0;
let currentCarouselDatos = 0;
let carouselData = [];
let datosData = [];

// Datos de anuncios
const anuncios = [
    {
        image: "img/anuncio.png",
        titulo: "Anuncio 1"
    },
    {
        image: "img/anuncio (1).png",
        titulo: "Anuncio 2"
    }
];

// Datos de uso (datos, minutos, SMS)
const datos = [
    {
        label: "DATOS",
        value: "3.34 DE",
        unit: "10 GB",
        percentage: 33,
        usado: "3.34",
        total: "10"
    },
    {
        label: "MINUTOS",
        value: "163 MIN",
        unit: "USADOS",
        percentage: 84,
        usado: "163",
        total: "195"
    },
    {
        label: "SMS",
        value: "42 SMS",
        unit: "USADOS",
        percentage: 14,
        usado: "42",
        total: "300"
    }
];

// Servicios disponibles
const servicios = [
    { nombre: "Llamadas", icono: "fas fa-phone" },
    { nombre: "Datos", icono: "fas fa-wifi" },
    { nombre: "SMS", icono: "fas fa-envelope" },
    { nombre: "Roaming", icono: "fas fa-globe" },
    { nombre: "Plus", icono: "fas fa-star" },
    { nombre: "Bonos", icono: "fas fa-gift" }
];

// Inicializar la aplicación
function initializeApp() {
    carouselData = anuncios;
    datosData = datos;
    
    console.log('Inicializando app...');
    console.log('Datos:', datosData);
    
    renderCarousel();
    renderCarouselDatos();
    createDots();
    renderServicios();
    
    console.log('App inicializada');
}

// Renderizar anuncios en carrusel
function renderCarousel() {
    const carousel = document.getElementById('carousel');
    carousel.innerHTML = '';
    
    carouselData.forEach((anuncio) => {
        const div = document.createElement('div');
        div.className = 'carousel-item';
        div.innerHTML = `<img src="${anuncio.image}" alt="${anuncio.titulo}" />`;
        carousel.appendChild(div);
    });
    
    updateCarouselPosition();
}

// Renderizar datos en carrusel con gráficos SVG
function renderCarouselDatos() {
    const carousel = document.getElementById('carouselDatos');
    if (!carousel) {
        console.error('No se encontró el elemento carouselDatos');
        return;
    }
    
    carousel.innerHTML = '';
    
    datosData.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'chart-item';
        
        const percentage = item.percentage;
        const radius = 55;
        const circumference = 2 * Math.PI * radius;
        const strokeDashoffset = circumference - (percentage / 100) * circumference;
        
        // Crear el SVG manualmente
        const htmlString = `<div class="chart-container">
                <svg width="240" height="240" viewBox="0 0 240 240" class="chart-svg">
                    <!-- Círculo de fondo -->
                    <circle cx="120" cy="120" r="55" fill="none" stroke="#f0f0f0" stroke-width="35"></circle>
                    <!-- Círculo de progreso -->
                    <circle cx="120" cy="120" r="55" fill="none" stroke="#FF1493" stroke-width="35" stroke-dasharray="${circumference}" stroke-dashoffset="${strokeDashoffset}" stroke-linecap="round" transform="rotate(-90 120 120)"></circle>
                </svg>
                <div class="chart-center">
                    <span class="chart-percentage">${Math.round(percentage)}%</span>
                </div>
            </div>
            <div class="chart-label">
                <h3>${item.label}</h3>
                <p class="chart-value">${item.value}</p>
                <p class="chart-unit">${item.unit}</p>
            </div>`;
        
        div.innerHTML = htmlString;
        carousel.appendChild(div);
        console.log(`Gráfico ${idx} agregado:`, item.label);
    });
    
    updateCarouselDatosPosition();
    console.log('renderCarouselDatos completado');
}

// Renderizar servicios
function renderServicios() {
    const serviciosGrid = document.getElementById('serviciosGrid');
    serviciosGrid.innerHTML = '';
    
    servicios.forEach((servicio) => {
        const div = document.createElement('div');
        div.className = 'servicio-card';
        div.innerHTML = `
            <div class="servicio-icon">
                <i class="${servicio.icono}"></i>
            </div>
            <h3>${servicio.nombre}</h3>
        `;
        serviciosGrid.appendChild(div);
    });
}

// Crear puntos de navegación
function createDots() {
    const dotsContainer = document.getElementById('carouselDots');
    const datosDots = document.getElementById('carouselDatosDots');
    
    dotsContainer.innerHTML = '';
    datosDots.innerHTML = '';
    
    carouselData.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    datosData.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlideDatos(index));
        datosDots.appendChild(dot);
    });
}

// Actualizar posición del carrusel
function updateCarouselPosition() {
    const carousel = document.getElementById('carousel');
    carousel.style.transform = `translateX(-${currentCarousel * 100}%)`;
    
    const dots = document.querySelectorAll('#carouselDots .dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentCarousel);
    });
}

// Actualizar posición del carrusel de datos
function updateCarouselDatosPosition() {
    const carousel = document.getElementById('carouselDatos');
    carousel.style.transform = `translateX(-${currentCarouselDatos * 100}%)`;
    
    const dots = document.querySelectorAll('#carouselDatosDots .dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentCarouselDatos);
    });
}

// Navegar carruseles
function previousSlide() {
    currentCarousel = (currentCarousel - 1 + carouselData.length) % carouselData.length;
    updateCarouselPosition();
}

function nextSlide() {
    currentCarousel = (currentCarousel + 1) % carouselData.length;
    updateCarouselPosition();
}

function previousSlideDatos() {
    currentCarouselDatos = (currentCarouselDatos - 1 + datosData.length) % datosData.length;
    updateCarouselDatosPosition();
}

function nextSlideDatos() {
    currentCarouselDatos = (currentCarouselDatos + 1) % datosData.length;
    updateCarouselDatosPosition();
}

// Ir a slide específico
function goToSlide(index) {
    currentCarousel = index;
    updateCarouselPosition();
}

function goToSlideDatos(index) {
    currentCarouselDatos = index;
    updateCarouselDatosPosition();
}

// Navegación del menú
function navigateTo(section) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    
    event.target.closest('.nav-item').classList.add('active');
    
    console.log(`Navegando a: ${section}`);
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});
