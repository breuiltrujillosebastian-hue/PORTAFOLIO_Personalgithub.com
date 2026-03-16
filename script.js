// Variable global para almacenar los datos
let portfolioData = {};

// Función para cargar y mostrar datos directamente
function initializePortfolio() {
    portfolioData = {
        nombre: "Sebastián Breuil",
        carrera: "Estudiante de Diseño Gráfico y Desarrollo Web",
        universidad: "ESPOCH",
        historia: "Soy estudiante de Diseño Gráfico en la ESPOCH, apasionado por la convergencia entre el arte, la investigación tecnológica y las ciencias exactas. Mi enfoque se centra en fusionar la libertad creativa con la funcionalidad práctica, una dualidad que he fortalecido a través de la experimentación en disciplinas como diseño editorial, la fotografía y el diseño de interfaces web. Mi formación autodidacta en literatura técnica y avances tecnológicos me permite abordar cada proyecto con una visión crítica, analítica y orientada a la innovación.Soy un estudiante apasionado por el desarrollo web y la creación de soluciones digitales. Me interesa construir experiencias limpias, funcionales y centradas en el usuario. Durante mi proceso de formación he participado en proyectos académicos y personales que fortalecieron mis habilidades técnicas y de trabajo en equipo.",
        logros: [
            {
                titulo: "Proyecto Web Completo",
                descripcion: "Desarrollo de aplicación web full-stack con React y Node.js"
            },
            {
                titulo: "Primer Freelance",
                descripcion: "Completé exitosamente mi primer proyecto como freelancer"
            }
        ],
        certificados: [
            {
                nombre: "Diseño Web con IA",
                institucion: "IEEE",
                fecha: "Marzo 2026"
            }
        ],
        herramientas: [
            "HTML",
            "CSS",
            "JavaScript",
            "GitHub",
            "VS Code",
            "Figma",
        ]
    };

    renderPortfolio();
}

// Función para renderizar el portafolio
function renderPortfolio() {
    document.querySelector('.name').textContent = portfolioData.nombre || 'Tu Nombre';
    document.querySelector('.career').textContent = portfolioData.carrera || 'Tu Carrera';
    document.querySelector('.university').textContent = portfolioData.universidad || 'Tu Universidad';

    // Historia
    const historiaContent = document.getElementById('historia-content');
    historiaContent.innerHTML = `<p>${portfolioData.historia || 'Tu historia va aquí'}</p>`;

    // Logros
    const logrosContent = document.getElementById('logros-content');
    let logrosHTML = '';
    if (portfolioData.logros && Array.isArray(portfolioData.logros) && portfolioData.logros.length > 0) {
        logrosHTML = '<div class="logros-grid">';
        portfolioData.logros.forEach(logro => {
            logrosHTML += `
                <div class="logro-card">
                    <h3>${logro.titulo || 'Sin título'}</h3>
                    <p>${logro.descripcion || 'Sin descripción'}</p>
                </div>
            `;
        });
        logrosHTML += '</div>';
    }
    logrosContent.innerHTML = logrosHTML;

    // Certificados
    const certificadosContent = document.getElementById('certificados-content');
    let certificadosHTML = '';
    if (portfolioData.certificados && Array.isArray(portfolioData.certificados) && portfolioData.certificados.length > 0) {
        certificadosHTML = '<div class="certificados-list">';
        portfolioData.certificados.forEach(cert => {
            certificadosHTML += `
                <div class="certificado-item">
                    <h3>${cert.nombre || 'Sin nombre'}</h3>
                    <p><strong>${cert.institucion || 'Sin institución'}</strong> - ${cert.fecha || 'Sin fecha'}</p>
                </div>
            `;
        });
        certificadosHTML += '</div>';
    }
    certificadosContent.innerHTML = certificadosHTML;

    // Herramientas
    const herramientasContent = document.getElementById('herramientas-content');
    let herramientasHTML = '';
    if (portfolioData.herramientas && Array.isArray(portfolioData.herramientas) && portfolioData.herramientas.length > 0) {
        herramientasHTML = '<div class="herramientas-grid">';
        portfolioData.herramientas.forEach(tool => {
            herramientasHTML += `<div class="tool-badge">${tool}</div>`;
        });
        herramientasHTML += '</div>';
    }
    herramientasContent.innerHTML = herramientasHTML;

    // Proyectos
    renderProyectos();
}

function renderProyectos() {
    const proyectosGrid = document.getElementById('proyectos-grid');
    const proyectos = [
        {
            nombre: "Tuenti",
            descripcion: "Plataforma de red social conectada. Proyecto web completo con funcionalidades de conexión de usuarios.",
            tecnologias: ["HTML5", "CSS3", "JavaScript", "React"],
            imagen: "https://via.placeholder.com/300x200?text=Tuenti",
            enlace: "proyectos/tuenti/"
        },
        {
            nombre: "Facebook",
            descripcion: "Red social de conectividad global. Replica de la plataforma con funcionalidades de perfiles, muro y comunidades.",
            tecnologias: ["React", "Node.js", "PostgreSQL", "GraphQL"],
            imagen: "https://via.placeholder.com/300x200?text=Facebook",
            enlace: "proyectos/facebook/"
        },
        {
            nombre: "Recursos Animados",
            descripcion: "Biblioteca de recursos animados reutilizables. Colección de animaciones CSS3 y JavaScript para proyectos web.",
            tecnologias: ["CSS3", "JavaScript", "GSAP", "Anime.js"],
            imagen: "https://via.placeholder.com/300x200?text=Recursos+Animados",
            enlace: "proyectos/recursosAnimados/"
        },
        {
            nombre: "Tuenti 2",
            descripcion: "Segunda versión mejorada de Tuenti. Incorpora nuevas funcionalidades de seguridad y mejor rendimiento.",
            tecnologias: ["React", "Node.js", "WebRTC", "Docker"],
            imagen: "https://via.placeholder.com/300x200?text=Tuenti+2",
            enlace: "proyectos/tuenti 2/"
        },
        {
            nombre: "Animación Digital",
            descripcion: "Portfolio de proyectos de animación 2D y 3D. Galería interactiva con visualización de modelos y videos.",
            tecnologias: ["Blender", "Three.js", "WebGL", "HTML5"],
            imagen: "https://via.placeholder.com/300x200?text=Animacion",
            enlace: "proyectos/animacion/"
        },
        {
            nombre: "YouTube Clone",
            descripcion: "Plataforma de streaming de video tipo YouTube. Sistema completo de gestión de contenido de video.",
            tecnologias: ["React", "Node.js", "FFmpeg", "MongoDB"],
            imagen: "https://via.placeholder.com/300x200?text=YouTube+Clone",
            enlace: "proyectos/youtube/"
        }
    ];

    let proyectosHTML = '';
    proyectos.forEach(proyecto => {
        proyectosHTML += `
            <div class="proyecto-card" onclick="window.location.href='${proyecto.enlace}'">
                <div class="proyecto-imagen">
                    <img src="${proyecto.imagen}" alt="${proyecto.nombre}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
                    <i class="fas fa-folder-open" style="display:none;"></i>
                </div>
                <div class="proyecto-info">
                    <h3 class="proyecto-titulo">${proyecto.nombre}</h3>
                    <p class="proyecto-descripcion">${proyecto.descripcion}</p>
                    <div class="proyecto-tech">
                        ${proyecto.tecnologias.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                    </div>
                    <a href="${proyecto.enlace}" class="proyecto-link">
                        Ver Proyecto
                        <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `;
    });

    proyectosGrid.innerHTML = proyectosHTML;
}

function updateFooter() {
    const year = new Date().getFullYear();
    const nombre = portfolioData.nombre || 'Tu Nombre';
    const footer = document.querySelector('.footer p');
    footer.textContent = `© ${year} ${nombre}. Todos los derechos reservados.`;
}

function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initializePortfolio();
    setupTabs();
});