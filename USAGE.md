# Usage Guide - European Space Network Atlas

## Overview

The European Space Network Atlas is an interactive web application that lets you explore European Space Agency member space agencies through an interactive map and data table.

## Main Features

### 1. Dashboard Statistics

At the top of the page, you'll see quick statistics:
- **15** Space Agencies
- **13** Countries represented
- **12** Cities with agency headquarters
- **Live** Real-time data

### 2. Interactive Map

#### Viewing the Map
- The map shows all 15 European space agency headquarters
- Each location is marked with a blue marker
- The map centers on Europe and zooms to show all agencies

#### Interacting with Markers
1. **Click a marker** to see the agency's details in a popup
2. **Hover over a marker** to see the agency name
3. **Drag the map** to pan around
4. **Use your mouse wheel** to zoom in/out
5. **Use the zoom controls** in the top-left corner

#### Popup Information
When you click a marker, you'll see:
- Agency name
- Country
- City
- Full address
- Precise latitude/longitude coordinates

### 3. Data Table

The right side shows a searchable table with all space agencies.

#### Table Columns
- **Agency**: Name of the space agency
- **Country**: Member country (highlighted in blue)
- **City**: Location of headquarters
- **Coordinates**: Latitude and longitude in decimal format

#### Interacting with the Table
1. **Click a row** to center the map on that agency
2. **Scroll** through all agencies (table has scrollable area)
3. **Hover a row** to see highlight
4. The map will automatically pan and open the marker's popup

### 4. Search Functionality

Use the search box above the table to filter agencies:

#### Search by:
- **Agency Name**: e.g., "German Aerospace"
- **City**: e.g., "Paris", "Berlin", "Rome"
- **Country**: e.g., "France", "Germany", "Spain"
- **Address**: e.g., "Vienna", "Stockholm"

#### Search Examples
```
Search: "France"          → Shows all French agencies (ESA, CNES)
Search: "Berlin"          → Shows agencies in or related to Berlin
Search: "Space Agency"    → Shows agencies with "Space Agency" in name
Search: "Rome"            → Shows Italian Space Agency
```

The search is:
- **Real-time**: Results update as you type
- **Case-insensitive**: Works with any letter case
- **Multi-field**: Searches across name, city, country, and address

## Typical Workflows

### Workflow 1: Find an Agency
1. Type the country name or agency name in the search box
2. Click the matching row in the table
3. The map will navigate to that location and show details

### Workflow 2: Explore a Region
1. Click and drag the map to the region you want to explore
2. Use the zoom controls or scroll to zoom in
3. Click markers to learn about agencies in that area

### Workflow 3: Compare Locations
1. Click the first agency row → note its location
2. Scroll to find another agency
3. Click its row → see both locations on the map
4. Use the map zoom to see them together

### Workflow 4: Get Detailed Information
1. Click a marker or table row
2. Read the agency name, country, city, and address
3. Note the precise coordinates for mapping/navigation apps

## Browser Compatibility

The application works on:
- ✅ Chrome/Edge (latest versions)
- ✅ Firefox (latest versions)
- ✅ Safari (latest versions)
- ✅ Mobile browsers (iOS Safari, Chrome mobile)

## Mobile Usage

On mobile devices:
- The layout is responsive
- Use **pinch to zoom** instead of mouse wheel
- **Tap markers** instead of clicking
- **Tap rows** to navigate
- Search works the same way

## Keyboard Shortcuts

- **Mouse Wheel**: Zoom in/out on map
- **Arrow Keys**: Pan the map (after clicking it)
- **+/-**: Zoom buttons in top-left corner
- **Esc**: Close popup (on some browsers)

## Tips & Tricks

### Finding the Map
If the table is hiding the map on mobile:
- Scroll down or rotate your device to landscape
- The map is on the left side of the page

### Precise Locations
- Click a marker and note the coordinates
- Use coordinates in GPS apps or Google Maps for navigation
- Format: `Latitude, Longitude` (decimal degrees)

### Agency Information
- All addresses shown are official headquarters
- Coordinates are precise to 4 decimal places (~11 meters)
- Last updated: April 2026

### Map Attribution
- Map tiles from OpenStreetMap contributors
- Leaflet.js for interactive mapping
- Data compiled from official ESA sources

## Troubleshooting

### Map won't load?
- Check your internet connection
- Refresh the page (F5)
- Clear browser cache
- Try a different browser

### Search not working?
- Check for typos
- Try a shorter search term
- Clear the search box and try again

### Markers not appearing?
- Make sure you've zoomed out enough to see all of Europe
- Some markers cluster together; zoom in to separate them

### Performance issues?
- Close other browser tabs
- Use a modern browser (Chrome, Firefox, Edge, Safari)
- On mobile, reduce screen brightness to save battery

## Accessibility

The application is designed to be accessible:
- High contrast colors
- Clear, readable fonts
- Keyboard navigation support
- Semantic HTML structure
- Mobile-friendly design

## Data Updates

The data is manually curated and updated:
- Check the main page footer for last update date
- Contact the repository owner to suggest data updates
- GitHub Issues can be used to report errors

## Privacy & Data

- No personal data is collected
- No cookies are stored
- Map tiles are from OpenStreetMap (see their privacy policy)
- All processing happens in your browser locally

## Questions or Issues?

If you encounter any problems:
1. Try the troubleshooting section above
2. Check the browser console for error messages (F12)
3. Visit the GitHub repository to open an issue
4. Review the main [README.md](README.md) for more information

---

**Enjoy exploring the European space network! 🚀**
