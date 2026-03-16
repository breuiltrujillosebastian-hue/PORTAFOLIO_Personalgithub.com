// Secuencia de animación inicial para títulos.....................................
anime.timeline()
  .add({
    targets: '#main-title',
    opacity: [0, 1],
    translateY: [-40, 0],
    scale: [0.95, 1.05, 1],
    rotate: [-3, 2, 0],
    color: ['#2d3a4b', '#1abc9c', '#2d3a4b'],
    duration: 1200,
    easing: 'easeOutElastic(1, .8)'
  })
  .add({
    targets: '#subtitle',
    opacity: [0, 1],
    translateY: [-40, 0],
    scale: [0.95, 1],
    rotate: [-3, 0],
    color: ['#4b5d6b', '#16a085', '#4b5d6b'],
    duration: 900,
    offset: '-=600',
    easing: 'easeOutExpo'
  });

// Datos de los planes para el resumen.......................................................
const planDetails = {
  basico: {
    title: "Plan Básico",
    content: `
        <ul>
          <li>5 libros/mes gratis</li>
          <li>Imágenes en calidad estándar</li>
          <li>Formato EPUB</li>
          <li>Acceso a cafetería con 10% descuento</li>
        </ul>
        <p>Ideal para lectores ocasionales. Acceso a descuentos exclusivos en cafetería.</p>
      `
  },
  estandar: {
    title: "Plan Estándar",
    content: `
        <ul>
          <li>10 libros/mes gratis</li>
          <li>Imágenes en HD</li>
          <li>Formatos EPUB y PDF</li>
          <li>Acceso a zona co-working 5h/semana</li>
        </ul>
        <p>Perfecto para estudiantes y profesionales. Acceso flexible a zona co-working.</p>
      `
  },
  premium: {
    title: "Plan Premium",
    content: `
        <ul>
          <li>20 libros/mes gratis</li>
          <li>Imágenes en Ultra HD</li>
          <li>Todos los formatos (EPUB, PDF, MOBI)</li>
          <li>Acceso ilimitado a co-working + cafetería con 20% descuento</li>
        </ul>
        <p>La experiencia total: acceso ilimitado y los mejores beneficios.</p>
      `
  }
};

let resumenMostrado = false;

// Interacción de las cartasssssss....................................
document.querySelectorAll('.plan-card').forEach(card => {
  card.addEventListener('click', function (e) {
    // Si ya está volteada, la cierra y resetea el resumen.....................
    if (card.classList.contains('flipped')) {
      card.classList.remove('flipped');
      resetSummary();
    } else {
      // Voltea la card seleccionada y actualiza el resumen...................
      document.querySelectorAll('.plan-card.flipped').forEach(c => c.classList.remove('flipped'));
      card.classList.add('flipped');
      showAndUpdateSummary(card.dataset.plan);
    }
  });

  // Accesibilidad: flip con Enter/Espacio en la card.......................
  card.setAttribute('tabindex', '0');
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      card.click();
    }
  });
});

function showAndUpdateSummary(planKey) {
  const resumen = document.getElementById('plan-summary');
  const summary = document.getElementById('summary-content');
  resumen.classList.remove('resumen-anim');

  void resumen.offsetWidth;
  resumen.classList.add('resumen-anim');
  animarResumen(summary, planKey);
}

function animarResumen(summary, planKey) {
  summary.classList.remove('resumen-anim');
  summary.innerHTML = `
    <h4 class="summary-fade">${planDetails[planKey].title}</h4>
    <div class="summary-inner summary-fade">${planDetails[planKey].content}</div>
  `;
  void summary.offsetWidth;
  summary.classList.add('resumen-anim');
  setTimeout(() => {
    summary.querySelectorAll('.summary-fade').forEach(el => el.classList.add('show'));
  }, 500);
}

// Resetea el resumen.........................................................................
function resetSummary() {
  const resumen = document.getElementById('plan-summary');
  const summary = document.getElementById('summary-content');
  resumen.classList.remove('visible', 'resumen-anim');
  resumenMostrado = false;
  summary.classList.remove('resumen-anim');
  summary.innerHTML = `<p>Selecciona un plan para ver los detalles aquí.</p>`;
}