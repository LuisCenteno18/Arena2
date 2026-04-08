// Global variables
let map;
let markers = [];
let data = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', async () => {
    // Load data
    await loadData();
    
    // Initialize map
    initializeMap();
    
    // Populate table
    populateTable(data);
    
    // Update statistics
    updateStats();
    
    // Setup search functionality
    setupSearch();
});

// Load data from JSON file
async function loadData() {
    try {
        const response = await fetch('data/esa-members.json');
        const jsonData = await response.json();
        data = jsonData.members;
    } catch (error) {
        console.error('Error loading data:', error);
        data = [];
    }
}

// Initialize Leaflet map
function initializeMap() {
    // Center coordinates (Europe)
    const centerLat = 54.5260;
    const centerLng = 15.2551;

    // Create map
    map = L.map('map').setView([centerLat, centerLng], 4);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18
    }).addTo(map);

    // Add markers for each space agency
    data.forEach((agency, index) => {
        const marker = L.marker([agency.latitude, agency.longitude])
            .addTo(map)
            .bindPopup(createPopupContent(agency))
            .on('click', () => highlightTableRow(index));

        markers.push(marker);
    });
}

// Create popup content for markers
function createPopupContent(agency) {
    return `
        <div class="popup-title">${agency.name}</div>
        <div class="popup-info">
            <strong>Country:</strong> ${agency.country}<br>
            <strong>City:</strong> ${agency.city}<br>
            <strong>Address:</strong> ${agency.address}<br>
            <strong>Coordinates:</strong> ${agency.latitude.toFixed(4)}, ${agency.longitude.toFixed(4)}
        </div>
    `;
}

// Populate table with data
function populateTable(filteredData) {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';

    filteredData.forEach((agency, index) => {
        const row = document.createElement('tr');
        row.setAttribute('data-index', index);
        row.innerHTML = `
            <td>${agency.name}</td>
            <td><span class="country-badge">${agency.country}</span></td>
            <td>${agency.city}</td>
            <td>${agency.latitude.toFixed(4)}, ${agency.longitude.toFixed(4)}</td>
        `;

        // Add click event to highlight on map
        row.addEventListener('click', () => {
            markers[index].openPopup();
            map.setView([agency.latitude, agency.longitude], 7);
            highlightTableRow(index);
        });

        tableBody.appendChild(row);
    });
}

// Highlight table row and marker
function highlightTableRow(index) {
    // Remove previous highlights
    document.querySelectorAll('#tableBody tr').forEach(row => {
        row.style.backgroundColor = '';
    });

    // Highlight the selected row
    const row = document.querySelector(`#tableBody tr[data-index="${index}"]`);
    if (row) {
        row.style.backgroundColor = '#e7f3ff';
        row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = data.filter(agency => 
            agency.name.toLowerCase().includes(searchTerm) ||
            agency.city.toLowerCase().includes(searchTerm) ||
            agency.country.toLowerCase().includes(searchTerm) ||
            agency.address.toLowerCase().includes(searchTerm)
        );
        populateTable(filtered);
    });
}

// Update statistics
function updateStats() {
    const statsContainer = document.getElementById('stats');
    
    // Count unique countries
    const countries = new Set(data.map(a => a.country)).size;
    
    statsContainer.innerHTML = `
        <div class="stat-box">
            <div class="stat-number">${data.length}</div>
            <div class="stat-label">Space Agencies</div>
        </div>
        <div class="stat-box">
            <div class="stat-number">${countries}</div>
            <div class="stat-label">Countries</div>
        </div>
        <div class="stat-box">
            <div class="stat-number">${new Set(data.map(a => a.city)).size}</div>
            <div class="stat-label">Cities</div>
        </div>
        <div class="stat-box">
            <div class="stat-number">Live</div>
            <div class="stat-label">Real-time Data</div>
        </div>
    `;
}
