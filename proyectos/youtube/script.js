// Global state
let allVideos = [];
let allCategories = [];
let currentFilter = 'Todos';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  loadData();
});

// Load data from data.json
async function loadData() {
  try {
    const response = await fetch('data.json');
    const data = await response.json();
    
    allCategories = data.categories || [];
    allVideos = data.videos || [];
    
    renderCategories();
    renderVideos();
    setupEventListeners();
  } catch (error) {
    console.error('Error loading data:', error);
  }
}

// Render categories
function renderCategories() {
  const container = document.getElementById('categoriesContainer');
  
  if (!container) {
    console.error('Categories container not found');
    return;
  }
  
  // Create category buttons from data
  let html = '';
  allCategories.forEach((category, index) => {
    const isActive = category === 'Todos' || index === 0 ? 'active' : '';
    html += `<div class="category-item ${isActive}" data-category="${category}">${category}</div>`;
  });
  
  container.innerHTML = html;
}

// Render videos
function renderVideos(filterCategory = 'Todos') {
  const videosGrid = document.getElementById('videosGrid');
  
  if (!videosGrid) {
    console.error('Videos grid not found');
    return;
  }
  
  // Filter videos based on selected category
  let videosToDisplay = allVideos;
  if (filterCategory !== 'Todos' && filterCategory !== 'all') {
    videosToDisplay = allVideos.filter(video => video.category === filterCategory);
  }
  
  // Create video cards
  let html = '';
  videosToDisplay.forEach(video => {
    html += `
      <div class="video-card" data-video-id="${video.id}">
        <div class="video-thumbnail">
          <img src="${video.image}" alt="${video.title}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22320%22 height=%22180%22%3E%3Crect fill=%22%23272727%22 width=%22320%22 height=%22180%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2214%22 fill=%22%23aaa%22 text-anchor=%22middle%22 dy=%22.3em%22%3EImagen no disponible%3C/text%3E%3C/svg%3E'">
        </div>
        <div class="video-details">
          <div class="video-meta">
            <h3 class="video-title">${video.title}</h3>
            <p class="video-channel">${video.channel}</p>
            <p class="video-stats">${video.views} vistas • ${video.date}</p>
          </div>
        </div>
      </div>
    `;
  });
  
  videosGrid.innerHTML = html || '<p style="grid-column: 1/-1; text-align: center; color: #aaa; padding: 40px;">No hay videos disponibles</p>';
}

// Setup event listeners
function setupEventListeners() {
  // Category filter
  const categoryItems = document.querySelectorAll('.category-item');
  categoryItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // Remove active class from all
      document.querySelectorAll('.category-item').forEach(cat => cat.classList.remove('active'));
      
      // Add active class to clicked
      e.target.classList.add('active');
      
      // Filter videos
      const category = e.target.getAttribute('data-category');
      currentFilter = category;
      renderVideos(category);
      
      // Setup video click listeners after rendering
      setupVideoClickListeners();
    });
  });
  
  // Close modal button
  const closeModalBtn = document.getElementById('closeModal');
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }
  
  // Modal overlay click to close
  const modalOverlay = document.getElementById('modalOverlay');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
  }
  
  // Setup initial video click listeners
  setupVideoClickListeners();
}

// Video click listeners
function setupVideoClickListeners() {
  const videoCards = document.querySelectorAll('.video-card');
  videoCards.forEach(card => {
    card.addEventListener('click', () => {
      const videoId = parseInt(card.getAttribute('data-video-id'));
      const video = allVideos.find(v => v.id === videoId);
      
      if (video) {
        openModal(video);
      }
    });
  });
}

// Open modal with video details
function openModal(video) {
  const modal = document.getElementById('videoModal');
  
  if (!modal) {
    console.error('Modal not found');
    return;
  }
  
  // Update existing modal elements
  const videoImage = document.getElementById('videoImage');
  const videoTitle = document.getElementById('videoTitle');
  const videoCategory = document.getElementById('videoCategory');
  const videoViews = document.getElementById('videoViews');
  const videoDate = document.getElementById('videoDate');
  
  if (videoImage) videoImage.src = video.image;
  if (videoTitle) videoTitle.textContent = video.title;
  if (videoCategory) videoCategory.textContent = `Canal: ${video.channel}`;
  if (videoViews) videoViews.textContent = `${video.views} vistas`;
  if (videoDate) videoDate.textContent = video.date;
  
  // Show modal
  modal.style.display = 'flex';
}

// Close modal
function closeModal() {
  const modal = document.getElementById('videoModal');
  if (modal) {
    modal.style.display = 'none';
  }
}
