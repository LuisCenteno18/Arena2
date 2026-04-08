# European Space Network Atlas

A real-time interactive web application that provides a comprehensive atlas of European Space Agency (ESA) member space agencies. Features both a data table and an interactive map with geolocation markers.

## 🚀 Features

- **Interactive Map**: Leaflet-based map with markers for each space agency HQ
- **Data Table**: Complete directory with agency information, sortable and searchable
- **Search Functionality**: Filter agencies by name, city, or country in real-time
- **Statistics Dashboard**: Quick overview of agencies, countries, and cities
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Live Deployment**: Deployed on GitHub Pages for instant access

## 📊 What's Included

- **15 ESA Member Space Agencies** including:
  - European Space Agency (ESA)
  - German Aerospace Center (DLR)
  - National Centre for Space Studies (CNES)
  - Italian Space Agency (ASI)
  - UK Space Agency
  - And more...

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Map Library**: [Leaflet.js](https://leafletjs.com/)
- **Data Format**: JSON
- **Hosting**: GitHub Pages
- **Base Maps**: OpenStreetMap

## 📋 Data Structure

Each space agency includes:
- Agency name
- Country
- City
- Full address
- Latitude and Longitude coordinates

Example:
```json
{
  "id": 1,
  "name": "European Space Agency (ESA)",
  "country": "France",
  "city": "Paris",
  "address": "8-10 rue Mario Nikis, 75015 Paris",
  "latitude": 48.8452,
  "longitude": 2.2933
}
```

## 🚀 Live Demo

Visit the live application: [European Space Network Atlas](https://yourusername.github.io/Arena2/)

## 🏃 Getting Started

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/Arena2.git
cd Arena2
```

2. Start a local web server:
```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js with http-server
npx http-server
```

3. Open your browser and navigate to `http://localhost:8000`

### Adding New Agencies

Edit the `data/esa-members.json` file and add a new entry:

```json
{
  "id": 16,
  "name": "Your Space Agency",
  "country": "Country Name",
  "city": "City Name",
  "address": "Full Address",
  "latitude": 0.0000,
  "longitude": 0.0000
}
```

## 📁 Project Structure

```
Arena2/
├── index.html              # Main HTML file
├── js/
│   └── app.js             # Application logic
├── data/
│   └── esa-members.json   # Space agencies data
├── .github/
│   └── workflows/
│       └── deploy.yml     # GitHub Actions deployment
├── README.md              # This file
└── .cursorrules           # Cursor IDE rules
```

## 🔄 Automatic Deployment

This project is configured for automatic deployment to GitHub Pages via GitHub Actions. On every push to the main branch:

1. Tests run (if configured)
2. The site is built
3. Files are deployed to GitHub Pages

The deployment workflow is defined in `.github/workflows/deploy.yml`.

## 📝 How to Use

1. **View on Map**: Click any marker to see agency details
2. **Find in Table**: Click any row in the table to center the map on that location
3. **Search**: Use the search box to filter agencies by name, city, or country
4. **View Details**: Hover over rows to see highlights, click to navigate to location

## 🌐 Customize for Your Use Case

### Modify the Map Center
Edit `js/app.js` and change the `centerLat` and `centerLng` in the `initializeMap()` function.

### Change the Tile Provider
The map currently uses OpenStreetMap. You can change it in `js/app.js`:
```javascript
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 18
}).addTo(map);
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request to add more agencies, improve the design, or enhance functionality.

## 📮 Contact & Support

For questions or suggestions, please open an issue on GitHub.

---

**Created**: April 2026  
**Last Updated**: April 2026  
**Status**: Active & Maintained ✨
