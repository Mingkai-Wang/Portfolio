// Portfolio website JavaScript functionality

// Initialize portfolio on page load
function initializePortfolio() {
    if (typeof projectsData === 'undefined') {
        console.error('Projects data not loaded');
        return;
    }

    const projects = projectsData.projects;

    // Populate category filter
    populateCategoryFilter(projects);

    // Render all projects
    renderProjects(projects);

    // Setup event listeners
    setupEventListeners(projects);
}

// Populate category dropdown
function populateCategoryFilter(projects) {
    const categoryFilter = document.getElementById('categoryFilter');
    if (!categoryFilter) return;

    const categories = [...new Set(projects.map(p => p.category).filter(Boolean))];
    categories.sort();

    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

// Render projects to the page
function renderProjects(projects, searchQuery = '', categoryFilter = '') {
    const workContainer = document.getElementById('workProjectsContainer');
    const schoolContainer = document.getElementById('schoolProjectsContainer');

    if (!workContainer || !schoolContainer) return;

    // Filter projects
    let filteredProjects = projects;

    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredProjects = filteredProjects.filter(p =>
            p.title.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            (p.technologies && p.technologies.some(t => t.toLowerCase().includes(query)))
        );
    }

    if (categoryFilter) {
        filteredProjects = filteredProjects.filter(p => p.category === categoryFilter);
    }

    // Separate work and school projects
    const workProjects = filteredProjects.filter(p => p.role === 'Work Project');
    const schoolProjects = filteredProjects.filter(p => p.role !== 'Work Project');

    // Render work projects
    workContainer.innerHTML = workProjects.length > 0
        ? workProjects.map(p => createProjectCard(p, 'success')).join('')
        : '<div class="col-12"><p class="text-muted">No work projects match your filters.</p></div>';

    // Render school projects
    schoolContainer.innerHTML = schoolProjects.length > 0
        ? schoolProjects.map(p => createProjectCard(p, 'secondary')).join('')
        : '<div class="col-12"><p class="text-muted">No school projects match your filters.</p></div>';
}

// Create a project card HTML
function createProjectCard(project, badgeClass) {
    const description = project.description.length > 150
        ? project.description.substring(0, 150) + '...'
        : project.description;

    const githubBtn = project.github_url
        ? `<a href="${project.github_url}" target="_blank" class="btn btn-outline-secondary btn-sm">
               <i class="fab fa-github"></i>
           </a>`
        : '';

    const demoBtn = project.demo_url
        ? `<a href="${project.demo_url}" target="_blank" class="btn btn-outline-success btn-sm">
               <i class="fas fa-external-link-alt"></i>
           </a>`
        : '';

    return `
        <div class="col-lg-4 col-md-6">
            <div class="card h-100 shadow-sm project-card">
                <div class="card-body d-flex flex-column">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5 class="card-title">${project.title}</h5>
                        <span class="badge bg-${badgeClass}">${project.category || 'Project'}</span>
                    </div>
                    
                    <p class="card-text text-muted flex-grow-1">${description}</p>
                    
                    <div class="mb-2">
                        <small class="text-muted">
                            <i class="fas fa-calendar me-1"></i>${project.date || 'Project'}
                        </small>
                    </div>
                    
                    <div class="d-flex gap-2">
                        <a href="projects/${project.id}.html" class="btn btn-outline-primary btn-sm flex-grow-1">
                            <i class="fas fa-eye me-1"></i>View Details
                        </a>
                        ${githubBtn}
                        ${demoBtn}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Setup event listeners for filtering
function setupEventListeners(projects) {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const category = categoryFilter ? categoryFilter.value : '';
            renderProjects(projects, this.value, category);
        });
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', function () {
            const search = searchInput ? searchInput.value : '';
            renderProjects(projects, search, this.value);
        });
    }
}

// Clear all filters
function clearFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');

    if (searchInput) searchInput.value = '';
    if (categoryFilter) categoryFilter.value = '';

    if (typeof projectsData !== 'undefined') {
        renderProjects(projectsData.projects);
    }
}

// Back to top button functionality
document.addEventListener('DOMContentLoaded', function () {
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Add fade-in animation to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
    });

    // Back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'btn btn-primary btn-floating position-fixed';
    backToTopBtn.style.cssText = `
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        display: none;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    document.body.appendChild(backToTopBtn);

    // Show/hide back to top button
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    // Back to top functionality
    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-bs-theme', savedTheme);
    }
});

// Utility functions
function showToast(message, type = 'info') {
    const toastHtml = `
        <div class="toast align-items-center text-white bg-${type} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;

    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        document.body.appendChild(toastContainer);
    }

    toastContainer.insertAdjacentHTML('beforeend', toastHtml);
    const toast = new bootstrap.Toast(toastContainer.lastElementChild);
    toast.show();
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(function () {
        showToast('Copied to clipboard!', 'success');
    }).catch(function () {
        showToast('Failed to copy to clipboard', 'danger');
    });
}

// Export functions for global use
window.portfolioUtils = {
    showToast,
    copyToClipboard,
    clearFilters
};