# Project Structure

Complete guide to the European Space Network Atlas project organization.

## Directory Layout

```
Arena2/
├── index.html                    # Main web application entry point
├── package.json                  # Project metadata and dependencies
├── README.md                     # Main project documentation
├── USAGE.md                      # End-user guide
├── CONTRIBUTING.md               # Contribution guidelines
├── DEPLOYMENT.md                 # GitHub Pages deployment guide
├── STRUCTURE.md                  # This file - project structure guide
├── .cursorrules                  # Code style guidelines
├── .gitignore                    # Git ignore rules
│
├── js/
│   └── app.js                    # Main application JavaScript logic
│
├── data/
│   └── esa-members.json         # Space agencies database
│
├── .github/
│   ├── copilot-instructions.md  # GitHub Copilot custom instructions
│   └── workflows/
│       └── deploy.yml            # GitHub Actions deployment workflow
│
├── agents.md                     # Documentation of available agents
├── memory.md                     # Project memory and notes
└── TODO.md                       # Task tracking

```

## File Descriptions

### Root Level Files

#### `index.html`
- **Purpose**: Main HTML file that serves the web application
- **Contains**: 
  - Page structure and layout
  - CSS styling (embedded)
  - Link to JavaScript and Leaflet library
  - Statistics dashboard, map container, and data table
- **Key Sections**:
  - `<head>`: Metadata, styles, and library imports
  - `<header>`: Page title and description
  - `<div class="stats">`: Statistics dashboard placeholder
  - `<div class="content">`: Two-column layout (map + table)
  - Map and table containers

#### `package.json`
- **Purpose**: Project metadata and dependency management
- **Contains**:
  - Project name, version, description
  - Scripts for development (serve, test, lint)
  - Dependencies (Leaflet, http-server)
  - Repository information
  - License information
- **Used By**: npm, GitHub Actions, developers

#### `README.md`
- **Purpose**: Main project documentation
- **Contains**:
  - Project overview and features
  - Technology stack
  - Data structure explanation
  - Getting started guide
  - Customization instructions
  - License and contribution info

#### `.cursorrules`
- **Purpose**: Code style and quality standards
- **Contains**:
  - Naming conventions (camelCase, PascalCase, UPPER_SNAKE_CASE)
  - File organization rules
  - Documentation requirements
  - Testing guidelines
  - Performance and security best practices

#### `.gitignore`
- **Purpose**: Specify files Git should ignore
- **Contains**:
  - node_modules/
  - Build artifacts (dist/, build/)
  - IDE files (.vscode/, .idea/)
  - Log files
  - Environment files (.env)
  - OS-specific files (.DS_Store, Thumbs.db)

### Documentation Files

#### `USAGE.md`
- **Purpose**: Guide for end-users of the web application
- **Contains**:
  - Feature descriptions
  - How to use map and table
  - Search functionality guide
  - Typical workflows
  - Browser compatibility
  - Troubleshooting tips

#### `CONTRIBUTING.md`
- **Purpose**: Guide for developers wanting to contribute
- **Contains**:
  - Ways to contribute
  - Setup instructions
  - Code guidelines
  - Pull request process
  - Data requirements
  - Testing procedures

#### `DEPLOYMENT.md`
- **Purpose**: Instructions for deploying to GitHub Pages
- **Contains**:
  - GitHub Pages setup steps
  - GitHub Actions workflow explanation
  - Custom domain configuration
  - Troubleshooting deployment issues
  - Monitoring deployments

#### `STRUCTURE.md`
- **Purpose**: This file - documents project organization

#### `agents.md`
- **Purpose**: Documents available AI agents for the project
- **Contains**: Agent definitions and usage guidelines

#### `memory.md`
- **Purpose**: Project notes and important information
- **Contains**: Quick reference, decisions, lessons learned

#### `TODO.md`
- **Purpose**: Task tracking
- **Contains**: In Progress, To Do, and Done task lists

### JavaScript Directory (`js/`)

#### `js/app.js`
- **Purpose**: Core application logic and functionality
- **Sections**:
  
  1. **Global Variables**
     ```javascript
     let map;              // Leaflet map instance
     let markers = [];     // Array of map markers
     let data = [];        // Array of agency data
     ```
  
  2. **Initialization**
     ```javascript
     loadData()           // Load JSON from file
     initializeMap()      // Create Leaflet map
     populateTable()      // Fill table with data
     updateStats()        // Update statistics display
     setupSearch()        // Enable search functionality
     ```
  
  3. **Data Management**
     ```javascript
     loadData()           // Fetch esa-members.json
     ```
  
  4. **Map Functions**
     ```javascript
     initializeMap()      // Initialize Leaflet map and markers
     createPopupContent() // Generate marker popup HTML
     ```
  
  5. **Table Functions**
     ```javascript
     populateTable()      // Render table rows from data
     highlightTableRow()  // Highlight selected row
     ```
  
  6. **Search Functions**
     ```javascript
     setupSearch()        // Attach search input handler
     // Search performed in event listener
     ```
  
  7. **UI Functions**
     ```javascript
     updateStats()        // Calculate and display statistics
     ```

### Data Directory (`data/`)

#### `data/esa-members.json`
- **Purpose**: Central database of European space agencies
- **Format**: JSON object with `members` array
- **Record Structure**:
  ```json
  {
    "id": 1,                          // Unique identifier
    "name": "Agency Official Name",   // Full agency name
    "country": "Country Name",        // Member country
    "city": "City Name",              // Headquarters city
    "address": "Street Address",      // Full headquarters address
    "latitude": 48.8452,              // Latitude coordinate
    "longitude": 2.2933               // Longitude coordinate
  }
  ```
- **Current Entries**: 15 ESA member agencies
- **Coordinate Precision**: 4 decimal places (~11 meters)

### GitHub Directory (`.github/`)

#### `.github/copilot-instructions.md`
- **Purpose**: Custom instructions for GitHub Copilot AI
- **Contains**:
  - Code generation standards
  - Documentation requirements
  - Function generation guidelines
  - Testing expectations
  - Style and formatting rules

#### `.github/workflows/deploy.yml`
- **Purpose**: GitHub Actions CI/CD pipeline configuration
- **Triggers**: On push to `main` branch
- **Jobs**:
  1. Check out code
  2. Setup Node.js environment
  3. Install dependencies
  4. Run tests (if available)
  5. Deploy to GitHub Pages (`gh-pages` branch)
- **Result**: Automatic site deployment

## How Components Interact

```
User → index.html
         ├── Loads CSS styling
         ├── Loads app.js
         └── Loads Leaflet library
               │
               ↓
           app.js fetches
         data/esa-members.json
               │
               ├── Creates map with markers
               ├── Populates table
               ├── Updates statistics
               └── Enables search
                    │
                    ↓
              Interactive page
              ready for user
```

## Data Flow

1. **Page Load** → `index.html` loads
2. **Script Execution** → `js/app.js` executes
3. **Data Fetch** → Loads `data/esa-members.json`
4. **Map Creation** → Leaflet map with markers rendered
5. **Table Population** → Data rows created in table
6. **Statistics** → Counts calculated and displayed
7. **User Interaction** → Events trigger map/table actions

## Development Workflow

1. **Make Changes**
   - Edit HTML in `index.html`
   - Edit JavaScript in `js/app.js`
   - Add/edit data in `data/esa-members.json`

2. **Test Locally**
   - Start local server: `python -m http.server 8000`
   - Open browser: `http://localhost:8000`
   - Test all features

3. **Commit & Push**
   ```bash
   git add .
   git commit -m "Description of changes"
   git push origin main
   ```

4. **Automatic Deployment**
   - GitHub Actions runs `.github/workflows/deploy.yml`
   - Site deploys to GitHub Pages automatically
   - Live at `https://yourusername.github.io/Arena2/`

## File Editing Guide

### To Add a Space Agency
→ Edit `data/esa-members.json`

### To Change Map Styling
→ Edit CSS in `index.html` `<style>` section

### To Add Features
→ Edit JavaScript in `js/app.js`

### To Update Documentation
→ Edit `.md` files (README.md, USAGE.md, etc.)

### To Change Deployment Settings
→ Edit `.github/workflows/deploy.yml`

### To Update Code Standards
→ Edit `.cursorrules`

## Scale and Performance

- **Current Agencies**: 15
- **Data File Size**: ~4 KB
- **JavaScript Size**: ~5 KB
- **CSS Size**: ~3 KB
- **Page Load Time**: <500ms on average connection
- **Map Library**: Leaflet.js (~40 KB)

The application is optimized for:
- Fast loading times
- Minimal dependencies
- Cross-browser compatibility
- Mobile responsiveness

## Dependencies

### External Libraries
- **Leaflet.js** (v1.9.4): Interactive maps
- **OpenStreetMap**: Map tiles

### No Build Step Required
- Pure HTML/CSS/JavaScript
- No build process needed
- No bundler required
- Runs directly in browser

## Security Considerations

- No sensitive data stored
- No backend required
- No authentication needed
- Data served as static files
- HTTPS provided by GitHub Pages

---

For detailed information about specific files, see the respective documentation files or check comments within the code.
