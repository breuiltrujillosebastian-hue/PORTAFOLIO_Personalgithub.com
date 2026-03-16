let proyectoData = {};

function initializeProject() {
    proyectoData = {
        nombre: "Tuenti",
        descripcion: "Plataforma de red social conectada diseñada para permitir a los usuarios conectarse, compartir contenido y mantener relaciones digitales. Este proyecto combina un diseño moderno con funcionalidades intuitivas para proporcionar una experiencia de usuario excepcional.",
        objetivos: [
            {
                titulo: "Conectar Usuarios",
                descripcion: "Crear una plataforma donde los usuarios puedan conectarse fácilmente y formar comunidades."
            },
            {
                titulo: "Compartir Contenido",
                descripcion: "Permitir que los usuarios compartan fotos, videos, mensajes y más de manera rápida y segura."
            },
            {
                titulo: "Mensajería en Tiempo Real",
                descripcion: "Implementar un sistema de chat en tiempo real para comunicación instantánea entre usuarios."
            },
            {
                titulo: "Interfaz Responsiva",
                descripcion: "Desarrollar una interfaz completamente responsiva que funcione en todos los dispositivos."
            }
        ],
        caracteristicas: [
            {
                icono: "fas fa-users",
                titulo: "Perfil de Usuario",
                descripcion: "Perfiles personalizables con información, foto de perfil y biografía."
            },
            {
                icono: "fas fa-share-nodes",
                titulo: "Sistema de Publicaciones",
                descripcion: "Publica, edita y elimina contenido con facilidad en tu muro."
            },
            {
                icono: "fas fa-heart",
                titulo: "Interacciones",
                descripcion: "Dale like, comenta y comparte las publicaciones que te gustan."
            },
            {
                icono: "fas fa-comments",
                titulo: "Chat en Tiempo Real",
                descripcion: "Comunícate instantáneamente con otros usuarios mediante mensajería privada."
            },
            {
                icono: "fas fa-search",
                titulo: "Búsqueda Avanzada",
                descripcion: "Encuentra usuarios, hashtags y contenido específico rápidamente."
            },
            {
                icono: "fas fa-bell",
                titulo: "Notificaciones",
                descripcion: "Recibe notificaciones en tiempo real de actividades importantes."
            }
        ],
        tecnologias: [
            { nombre: "React", icono: "fab fa-react" },
            { nombre: "Node.js", icono: "fab fa-node-js" },
            { nombre: "MongoDB", icono: "fas fa-database" },
            { nombre: "Socket.io", icono: "fas fa-plug" },
            { nombre: "Express", icono: "fas fa-server" },
            { nombre: "JWT Auth", icono: "fas fa-lock" }
        ],
        galeria: [
            "https://via.placeholder.com/300x200?text=Pagina+Principal",
            "https://via.placeholder.com/300x200?text=Perfil+Usuario",
            "https://via.placeholder.com/300x200?text=Feed+Social",
            "https://via.placeholder.com/300x200?text=Chat"
        ],
        enlaces: [
            {
                texto: "Ver Código",
                icono: "fab fa-github",
                url: "https://github.com"
            },
            {
                texto: "Ver Demo",
                icono: "fas fa-globe",
                url: "https://ejemplo.com"
            },
            {
                texto: "Ver en Vivo",
                icono: "fas fa-external-link-alt",
                url: "https://tuenti-demo.com"
            }
        ]
    };

    renderProject();
    updateFooter();
}

function renderProject() {
    // Descripción
    const descripcionContent = document.getElementById('descripcion-content');
    descripcionContent.innerHTML = `<p>${proyectoData.descripcion}</p>`;

    // Objetivos
    const objetivosContent = document.getElementById('objetivos-content');
    let objetivosHTML = '';
    proyectoData.objetivos.forEach(obj => {
        objetivosHTML += `
            <div class="objetivo-card">
                <h3>${obj.titulo}</h3>
                <p>${obj.descripcion}</p>
            </div>
        `;
    });
    objetivosContent.innerHTML = objetivosHTML;

    // Características
    const caracteristicasContent = document.getElementById('caracteristicas-content');
    let caracteristicasHTML = '';
    proyectoData.caracteristicas.forEach(carac => {
        caracteristicasHTML += `
            <div class="caracteristica-card">
                <i class="caracteristica-icono ${carac.icono}"></i>
                <div class="caracteristica-titulo">${carac.titulo}</div>
                <p class="caracteristica-desc">${carac.descripcion}</p>
            </div>
        `;
    });
    caracteristicasContent.innerHTML = caracteristicasHTML;

    // Tecnologías
    const tecnologiasContent = document.getElementById('tecnologias-content');
    let tecnologiasHTML = '';
    proyectoData.tecnologias.forEach(tech => {
        tecnologiasHTML += `
            <div class="tech-item">
                <i class="tech-icon ${tech.icono}"></i>
                ${tech.nombre}
            </div>
        `;
    });
    tecnologiasContent.innerHTML = tecnologiasHTML;

    // Galería
    const galeriaContent = document.getElementById('galeria-content');
    let galeriaHTML = '';
    proyectoData.galeria.forEach(img => {
        galeriaHTML += `
            <div class="galeria-item">
                <img src="${img}" alt="Galería">
            </div>
        `;
    });
    galeriaContent.innerHTML = galeriaHTML;

    // Enlaces
    const enlacesContent = document.getElementById('enlaces-content');
    let enlacesHTML = '';
    proyectoData.enlaces.forEach(enlace => {
        enlacesHTML += `
            <a href="${enlace.url}" target="_blank" class="enlace-btn">
                <i class="${enlace.icono}"></i>
                ${enlace.texto}
            </a>
        `;
    });
    enlacesContent.innerHTML = enlacesHTML;
}

function updateFooter() {
    const year = new Date().getFullYear();
    const footer = document.querySelector('.footer p');
    footer.textContent = `© ${year} Tu Nombre. Todos los derechos reservados.`;
}

document.addEventListener('DOMContentLoaded', () => {
    initializeProject();
});