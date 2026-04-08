# Deployment Guide for European Space Network Atlas

## Setting Up GitHub Pages

Follow these steps to deploy the European Space Network Atlas to GitHub Pages:

### Prerequisites
- GitHub account
- Repository created on GitHub
- Repository cloned locally

### Step 1: Enable GitHub Pages

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Under "Source", select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**

GitHub Pages will now be enabled and your site will be published at:
```
https://yourusername.github.io/Arena2/
```

### Step 2: Configure Custom Domain (Optional)

If you want to use a custom domain:

1. In GitHub Settings → Pages, enter your custom domain in the "Custom domain" field
2. Update your domain's DNS records to point to GitHub Pages
3. GitHub will automatically handle the HTTPS certificate

### Step 3: Verify Deployment

1. Go to your repository's **Actions** tab
2. You should see the "Deploy to GitHub Pages" workflow running
3. Once complete, visit your GitHub Pages URL to verify the live site

## Automatic Deployment

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically:

1. Triggers on every push to the `main` branch
2. Checks out the code
3. Sets up the Node.js environment
4. Runs tests (if defined)
5. Deploys the static files to the `gh-pages` branch
6. Updates your live GitHub Pages site

### Monitoring Deployments

- Check the "Actions" tab in your GitHub repository
- Each workflow run shows:
  - Status (success/failure)
  - Build logs
  - Deployment details

## Troubleshooting

### Site not appearing?
- Ensure GitHub Pages is enabled in Settings
- Check that the correct branch and folder are selected
- Wait 1-2 minutes for GitHub to process the deployment
- Clear your browser cache and try a hard refresh (Ctrl+Shift+R)

### 404 errors?
- Make sure all file paths in HTML are relative (not absolute)
- Check that the file structure matches the repository

### Custom domain not working?
- Verify your DNS records are correctly configured
- Check that the custom domain is saved in GitHub Settings → Pages
- Wait up to 24 hours for DNS propagation

## Local Testing Before Deploy

To test locally before pushing:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Using Ruby
ruby -run -ehttpd . -p8000
```

Then visit `http://localhost:8000` in your browser.

## Environment Variables

The GitHub Actions workflow uses:
- `GITHUB_TOKEN`: Automatically provided by GitHub
- No custom secrets are currently required

## Manual Deployment

If automatic deployment fails, you can manually deploy:

```bash
# Clone and navigate
git clone https://github.com/yourusername/Arena2.git
cd Arena2

# Push changes
git add .
git commit -m "Update content"
git push origin main
```

## Post-Deployment Checklist

- [ ] Site is accessible at GitHub Pages URL
- [ ] All links work correctly
- [ ] Map loads and displays markers
- [ ] Table shows all agencies
- [ ] Search functionality works
- [ ] Responsive design works on mobile
- [ ] HTTPS is enabled (automatic with GitHub Pages)

## Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Configuring a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

---

For help or issues, refer to the main [README.md](README.md) or create an issue in your repository.
