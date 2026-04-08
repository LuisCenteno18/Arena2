# Quick Start Guide

Get the European Space Network Atlas running in minutes.

## 🚀 5-Minute Setup

### Option 1: View Live Online ⭐ Fastest
1. Visit your GitHub Pages URL:
   ```
   https://yourusername.github.io/Arena2/
   ```
2. Done! The site is live and interactive.

### Option 2: Run Locally (Desktop)

#### Prerequisites
- Any modern web browser
- Python 3, Node.js, or Ruby (for local server)

#### Steps

**1. Clone the repository:**
```bash
git clone https://github.com/yourusername/Arena2.git
cd Arena2
```

**2. Start a local server:**

Using Python 3:
```bash
python -m http.server 8000
```

Using Node.js:
```bash
npx http-server
```

Using Ruby:
```bash
ruby -run -ehttpd . -p8000
```

**3. Open in browser:**
```
http://localhost:8000
```

That's it! You should see the interactive atlas.

## ✅ What You Should See

- 🗺️ Interactive map of Europe with 15 blue markers
- 📊 Statistics dashboard (15 agencies, 13 countries)
- 📋 Table with space agency information
- 🔍 Search box to filter agencies
- 📱 Responsive design that works on mobile

## 🎮 Try These Actions

1. **Click a marker** on the map → See agency details
2. **Click a table row** → Map centers on that location
3. **Type in search box** → Filter agencies by name/country
4. **Hover over map** → See marker tooltips
5. **Zoom** with mouse wheel or map controls

## 📁 Project Structure

```
Arena2/
├── index.html              ← Main page
├── js/app.js              ← Application logic
├── data/esa-members.json  ← Agency data
└── README.md              ← Full documentation
```

## 🔧 Customize in 2 Minutes

### Add a New Agency

Edit `data/esa-members.json` and add:

```json
{
  "id": 16,
  "name": "Your Space Agency",
  "country": "Country Name",
  "city": "City Name",
  "address": "Full Address Here",
  "latitude": 50.1234,
  "longitude": 10.5678
}
```

Then refresh your browser - it's on the map!

### Change Map Center

Edit `js/app.js`, find this line:
```javascript
const centerLat = 54.5260;  // Change this
const centerLng = 15.2551;  // And this
map.setView([centerLat, centerLng], 4);
```

### Change Colors

Edit `index.html` `<style>` section:
```css
.panel-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    /* Change these color codes */
}
```

## 🚀 Deploy to GitHub Pages

1. **Create GitHub repository** named `Arena2`
2. **Push code** to repository
3. **Go to Settings → Pages**
4. **Select**: Branch `main`, folder `/ (root)`
5. **Save** → Site deployed! 🎉

Your site will be live at:
```
https://yourusername.github.io/Arena2/
```

## ❓ Troubleshooting

**Map not showing?**
- Refresh page (Ctrl+F5)
- Check browser console (F12)
- Ensure you're connected to internet (map tiles from OpenStreetMap)

**Search not working?**
- Type slower or use shorter terms
- Clear search box and try again

**Table rows not clickable?**
- Click precisely on the row text
- Ensure JavaScript is enabled (F12 → check console)

**Local server won't start?**
- Try different Python: `python3` or `py`
- Use `npx http-server` (needs Node.js)
- Make sure port 8000 is free

## 📚 Next Steps

1. **Read full README.md** for detailed documentation
2. **Check USAGE.md** for complete feature guide
3. **See CONTRIBUTING.md** for how to improve the project
4. **Review STRUCTURE.md** to understand the codebase

## 🌐 Key Features

✅ Live interactive map  
✅ Searchable data table  
✅ 15 ESA member agencies  
✅ Mobile responsive  
✅ No build step required  
✅ GitHub Pages ready  
✅ No backend needed  
✅ Single HTML file + JS + data  

## 💡 Pro Tips

- **Mobile**: Pinch to zoom instead of mouse wheel
- **Coordinates**: Click a marker to get precise lat/lng
- **Offline**: Add CSS/JS to enable offline functionality
- **Export**: Data is in simple JSON format, easy to integrate elsewhere

## 🤝 Contributing

Have ideas to improve? Check [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## ❤️ Questions?

- See [USAGE.md](USAGE.md) for detailed user guide
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for deployment help
- View source code with comments in `js/app.js`

---

**Ready? Start with Option 1 or 2 above! 🚀**

Last updated: April 2026
