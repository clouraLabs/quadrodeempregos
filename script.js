// Carregar e exibir vagas
let allJobs = [];

async function loadJobs() {
    try {
        const response = await fetch('vagas.yaml');
        const yamlText = await response.text();
        const data = jsyaml.load(yamlText);
        allJobs = data.vagas || [];
        
        populateCategories();
        displayJobs(allJobs);
    } catch (error) {
        console.error('Erro ao carregar vagas:', error);
        document.getElementById('jobs-container').innerHTML = 
            '<p class="loading">Erro ao carregar vagas. Verifique o arquivo vagas.yaml.</p>';
    }
}

function populateCategories() {
    const categories = [...new Set(allJobs.map(job => job.categoria).filter(Boolean))];
    const categoryFilter = document.getElementById('category-filter');
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

function displayJobs(jobs) {
    const container = document.getElementById('jobs-container');
    const noResults = document.getElementById('no-results');
    
    if (jobs.length === 0) {
        container.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    container.style.display = 'grid';
    noResults.style.display = 'none';
    
    container.innerHTML = jobs.map(job => `
        <div class="job-card">
            <h2 class="job-title">${escapeHtml(job.titulo)}</h2>
            <div class="job-company">${escapeHtml(job.empresa)}</div>
            <div class="job-meta">
                <span class="job-location">${escapeHtml(job.localizacao || 'Não especificado')}</span>
                ${job.categoria ? `<span class="job-category">${escapeHtml(job.categoria)}</span>` : ''}
            </div>
            <p class="job-description">${escapeHtml(job.descricao)}</p>
            ${job.link_candidatura ? 
                `<a href="${escapeHtml(job.link_candidatura)}" class="job-apply" target="_blank" rel="noopener noreferrer">Candidatar-se</a>` : 
                '<span class="job-apply disabled" style="background: #cbd5e0; cursor: not-allowed;">Link indisponível</span>'
            }
        </div>
    `).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function filterJobs() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const categoryFilter = document.getElementById('category-filter').value;
    
    const filtered = allJobs.filter(job => {
        const matchesSearch = !searchTerm || 
            job.titulo.toLowerCase().includes(searchTerm) ||
            job.empresa.toLowerCase().includes(searchTerm) ||
            (job.localizacao && job.localizacao.toLowerCase().includes(searchTerm)) ||
            job.descricao.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !categoryFilter || job.categoria === categoryFilter;
        
        return matchesSearch && matchesCategory;
    });
    
    displayJobs(filtered);
}

// Event listeners
document.getElementById('search').addEventListener('input', filterJobs);
document.getElementById('category-filter').addEventListener('change', filterJobs);

// Carregar vagas ao iniciar
loadJobs();