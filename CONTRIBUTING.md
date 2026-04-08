# Contributing to European Space Network Atlas

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Ways to Contribute

### 1. Add New Space Agencies
- Add missing ESA member agencies to `data/esa-members.json`
- Include accurate coordinates, addresses, and contact information
- Update the count in documentation

### 2. Improve the Map
- Suggest better map styling
- Propose additional map layers (satellite, terrain, etc.)
- Optimize map performance

### 3. Enhance the Table
- Add new columns (phone, email, website, etc.)
- Improve sorting/filtering capabilities
- Better mobile responsiveness

### 4. Documentation
- Fix typos and improve clarity
- Translate documentation to other languages
- Add tutorials or guides

### 5. Bug Reports
- Report any broken functionality
- Describe the issue clearly
- Include browser and OS information

### 6. Feature Requests
- Suggest new features
- Describe the use case
- Explain how it benefits users

## Getting Started

### 1. Fork the Repository
```bash
# Click "Fork" on GitHub
```

### 2. Clone Your Fork
```bash
git clone https://github.com/yourusername/Arena2.git
cd Arena2
```

### 3. Create a Branch
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### 4. Make Your Changes
- Edit files as needed
- Test your changes locally
- Keep commits small and focused

### 5. Commit Your Changes
```bash
git add .
git commit -m "Description: What you changed and why"
```

Use clear, descriptive commit messages:
- ✅ Good: "Add Czech Space Office headquarters coordinates"
- ❌ Bad: "Fix stuff"

### 6. Push to Your Fork
```bash
git push origin feature/your-feature-name
```

### 7. Create a Pull Request
- Go to GitHub and click "New Pull Request"
- Describe your changes clearly
- Reference any related issues

## Code Guidelines

### HTML
- Use semantic HTML5 elements
- Keep templates clean and readable
- Comment complex structures

### CSS
- Use consistent indentation (2 spaces)
- Group related styles together
- Use meaningful class names

### JavaScript
- Use ES6+ features
- Add comments for complex logic
- Follow DRY (Don't Repeat Yourself) principle
- Test in multiple browsers

### JSON
- Validate JSON syntax
- Use consistent formatting
- Add comments only in separate documentation

## Data Guidelines

When adding agencies to `data/esa-members.json`:

```json
{
  "id": 16,
  "name": "Full Official Agency Name",
  "country": "Country Name",
  "city": "City Name",
  "address": "Street Address, Postal Code City",
  "latitude": 50.1234,
  "longitude": 10.5678
}
```

### Requirements:
- ✅ ID must be unique and sequential
- ✅ Name must be official agency name
- ✅ Country and city must match official locations
- ✅ Address should be headquarters address
- ✅ Coordinates accurate to 4 decimal places
- ✅ Validate against Google Maps/OpenStreetMap

## Pull Request Process

1. **Describe Your Changes**
   - What problem does this solve?
   - What was changed?
   - Why did you make this choice?

2. **If Adding Data**
   - Cite sources for new agencies
   - Verify coordinates
   - Check spelling of names

3. **Testing**
   - Test locally before submitting
   - Try different browsers
   - Test on mobile if possible

4. **Documentation**
   - Update README if structure changes
   - Document new features
   - Update USAGE guide if needed

5. **Code Review**
   - Maintainers will review your PR
   - Be open to feedback
   - Make requested changes
   - Once approved, your PR will be merged

## Found an Issue?

### Reporting Bugs
1. Check if issue already exists
2. Include:
   - Browser and OS
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if relevant

### Security Issues
- Don't open public issues for security problems
- Email maintainers privately
- Include detailed description

## Project Structure

Understand the structure before making changes:
```
Arena2/
├── index.html           # Main page - modify UI here
├── js/app.js            # JavaScript logic - modify functionality
├── data/esa-members.json # Agency data - add/edit agencies
├── README.md            # Main documentation
├── USAGE.md             # User guide
├── DEPLOYMENT.md        # Deployment instructions
├── .github/
│   └── workflows/
│       └── deploy.yml   # CI/CD configuration
└── .cursorrules         # Code style guidelines
```

## Coding Standards

Follow `.cursorrules` for:
- Naming conventions
- Code style
- File organization
- Documentation

## Testing Your Changes

### Local Server
```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server

# Ruby
ruby -run -ehttpd . -p8000
```

Then visit `http://localhost:8000`

### Checklist
- [ ] Page loads without errors
- [ ] Map displays correctly
- [ ] All markers appear
- [ ] Table shows data
- [ ] Search works
- [ ] Links work
- [ ] Mobile responsive
- [ ] No console errors

## Common Contributions

### Adding an Agency
1. Find official coordinates
2. Add entry to `data/esa-members.json`
3. Verify on map (zoom to location)
4. Test search functionality
5. Submit PR with source citation

### Updating Documentation
1. Edit markdown files
2. Check formatting
3. Test links work
4. Review for clarity
5. Submit PR

### Fixing a Bug
1. Confirm the bug
2. Identify root cause
3. Implement fix
4. Test thoroughly
5. Submit PR with explanation

## Questions?

- Review [README.md](README.md) for general info
- Check [USAGE.md](USAGE.md) for user guide
- Open an issue for questions
- Discussion in PRs is encouraged

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md file
- Thanked in commit messages
- Credited for meaningful contributions

## Code of Conduct

- Be respectful and inclusive
- No harassment or discrimination
- Constructive feedback only
- Help others learn and grow

## License

By contributing, you agree your work will be licensed under MIT License.

---

Thank you for helping make the European Space Network Atlas better! 🚀

Happy coding!
