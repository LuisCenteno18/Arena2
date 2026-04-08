# Quick Reference Card

**European Space Network Atlas** — Fast lookup guide

## 🚀 Start Here

| Want to... | Do this | Learn more |
|-----------|--------|-----------|
| **See it live** | Push to GitHub → Enable Pages | DEPLOYMENT.md |
| **Run locally** | `python -m http.server 8000` → http://localhost:8000 | QUICK_START.md |
| **Learn features** | Click map, search table, browse docs | USAGE.md |
| **Add agencies** | Edit `data/esa-members.json` | DATA_REFERENCE.md |
| **Customize colors** | Edit `index.html` `<style>` section | STRUCTURE.md |
| **Understand code** | Read `js/app.js` comments | STRUCTURE.md |
| **Deploy properly** | Follow DEPLOYMENT.md steps | DEPLOYMENT.md |
| **Contribute** | See CONTRIBUTING.md guidelines | CONTRIBUTING.md |

## 📁 Key Files

```
index.html          ← Open in browser to run
js/app.js           ← Application logic
data/esa-members.json ← Agency database
```

## 🗺️ Using the Map

| Action | How |
|--------|-----|
| **Click marker** | See agency details |
| **Zoom** | Mouse wheel or buttons |
| **Pan** | Click and drag |
| **Center on agency** | Click table row |

## 🔍 Searching

```
Type in search box: name, city, or country
Examples: "ESA", "Paris", "Germany"
Real-time results
```

## 📊 Current Data

- **15** space agencies
- **13** countries  
- **12** cities
- **1 JSON file** with all data
- **Easy to add more**

## ⚡ Commands

```bash
# Start local server
python -m http.server 8000

# Alternative servers
npx http-server
ruby -run -ehttpd . -p8000

# Deploy to GitHub
git push origin main
# Then enable Pages in Settings
```

## 📖 Documentation

| File | Purpose | Time |
|------|---------|------|
| QUICK_START.md | 5-minute setup | 5 min |
| README.md | Full overview | 10 min |
| USAGE.md | How to use | 15 min |
| DEPLOYMENT.md | GitHub Pages | 10 min |
| DATA_REFERENCE.md | Data format | 10 min |

## 🔧 Customization

### Add an Agency (2 minutes)
1. Open `data/esa-members.json`
2. Add this:
```json
{
  "id": 16,
  "name": "Agency Name",
  "country": "Country",
  "city": "City",
  "address": "Full Address",
  "latitude": 50.0000,
  "longitude": 10.0000
}
```
3. Save & refresh browser

### Change Colors (1 minute)
1. Open `index.html`
2. Find `<style>` section
3. Change color codes:
   - `#667eea` → primary color
   - `#764ba2` → secondary color
4. Save & refresh

### Change Map Center (1 minute)
1. Open `js/app.js`
2. Find `centerLat` and `centerLng`
3. Change values (default: Europe)
4. Save & refresh

## 🌐 GitHub Pages Setup (3 steps)

1. Push code to GitHub
2. Settings → Pages → Select `main` branch, `/` folder
3. Visit: `https://yourusername.github.io/Arena2/`

## ✅ Features Checklist

✅ Interactive map with 15 markers  
✅ Searchable data table  
✅ Real-time filtering  
✅ Mobile responsive  
✅ Statistics dashboard  
✅ No build needed  
✅ GitHub Actions ready  
✅ Open source (MIT)  
✅ Well documented  
✅ Easy to extend  

## 📱 Mobile Tips

- Pinch to zoom
- Tap markers for details
- Tap rows to navigate
- Landscape for better view
- Search works same as desktop

## 🆘 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Map won't show | Refresh (Ctrl+F5) |
| Offline | Need internet for map tiles |
| Search slow | Type shorter terms |
| Marker doesn't appear | Zoom out to see all |
| Local server won't start | Try different Python version |

## 💾 Key Directories

```
Arena2/
├── index.html        ← Main app
├── js/app.js         ← Logic  
├── data/             ← Data folder
│   └── esa-members.json
└── .github/          ← GitHub config
    └── workflows/
        └── deploy.yml
```

## 🎓 Learning Path

1. **5 min**: Read QUICK_START.md → Get running
2. **10 min**: Read README.md → Understand project
3. **15 min**: Read USAGE.md → Learn features
4. **15 min**: Read STRUCTURE.md → Understand code
5. **10 min**: Read DATA_REFERENCE.md → Add data

**Total: 55 minutes to mastery** ⭐

## 🚀 Deployment Checklist

- [ ] Code written/tested locally
- [ ] All 15 agencies verified
- [ ] Colors and styling done
- [ ] No console errors
- [ ] Tested on mobile
- [ ] GitHub repo created
- [ ] Code pushed to main branch
- [ ] GitHub Pages enabled
- [ ] Live at yourusername.github.io/Arena2/
- [ ] Shared with others! 🎉

## 🔗 Important URLs

- **Live Site**: https://yourusername.github.io/Arena2/
- **GitHub Repo**: https://github.com/yourusername/Arena2/
- **Issues**: https://github.com/yourusername/Arena2/issues

## 💬 Common Questions

**Q: How do I add an agency?**  
A: Edit `data/esa-members.json` - see DATA_REFERENCE.md

**Q: Can I use this offline?**  
A: Index.html works, but map needs internet (tiles)

**Q: How do I add a feature?**  
A: Edit `js/app.js` or `index.html` - see CONTRIBUTING.md

**Q: Is it free to host?**  
A: Yes! GitHub Pages is free, HTTPS included

**Q: Can I modify the colors?**  
A: Yes! Edit `<style>` in index.html

## 📞 Support

- 📚 Full docs: README.md, USAGE.md, STRUCTURE.md
- 🎯 Quick help: QUICK_START.md
- 🚀 Deploy help: DEPLOYMENT.md
- 📊 Data help: DATA_REFERENCE.md
- 🤝 Code help: CONTRIBUTING.md

## ⏱️ Time Estimates

- View live: 10 min
- Run locally: 5 min
- Customize: 5-30 min
- Deploy: 10 min
- Add agency: 5 min
- Total mastery: 1 hour

---

**Print this card for quick reference!**

Latest Update: April 2026  
Version: 1.0  
Status: ✅ Production Ready
