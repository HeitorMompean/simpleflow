# Deploy SimpleFlow to GitHub Pages

## Quick Deployment Guide

### Option 1: Manual Deployment via GitHub Web Interface

1. **Create a new GitHub repository**
   - Go to https://github.com/new
   - Repository name: `simpleflow` (or your preferred name)
   - Description: "Minimalist Productivity Dashboard"
   - Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license

2. **Push your code to GitHub**
   ```bash
   # Add the remote repository
   git remote add origin https://github.com/YOUR_USERNAME/simpleflow.git
   
   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click "Settings" > "Pages"
   - Under "Source", select "Deploy from a branch"
   - Select "main" branch and "/ (root)" folder
   - Click "Save"
   - Your site will be live at: `https://YOUR_USERNAME.github.io/simpleflow/`

### Option 2: Using GitHub CLI (if installed)

```bash
# Create repository
gh repo create simpleflow --public --description "Minimalist Productivity Dashboard"

# Push code
git remote add origin https://github.com/YOUR_USERNAME/simpleflow.git
git branch -M main
git push -u origin main

# Enable GitHub Pages
gh repo view --web
# Then go to Settings > Pages as above
```

### Option 3: Automated Script (requires GitHub token)

Create a file `deploy.sh`:

```bash
#!/bin/bash

# Configuration
REPO_NAME="simpleflow"
GITHUB_USERNAME="YOUR_USERNAME"
GITHUB_TOKEN="YOUR_PERSONAL_ACCESS_TOKEN"

# Create repository via API
curl -X POST \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/user/repos \
  -d "{\"name\":\"$REPO_NAME\",\"description\":\"Minimalist Productivity Dashboard\",\"private\":false}"

# Push code
git remote add origin https://$GITHUB_USERNAME:$GITHUB_TOKEN@github.com/$GITHUB_USERNAME/$REPO_NAME.git
git branch -M main
git push -u origin main

echo "Repository created! Enable GitHub Pages manually at:"
echo "https://github.com/$GITHUB_USERNAME/$REPO_NAME/settings/pages"
```

## Testing Locally

Before deploying, test the application locally:

1. Open `index.html` in any modern web browser
2. Test all features:
   - Add and complete tasks
   - Create notes with Markdown
   - Navigate calendar
   - Toggle dark/light mode
   - Export/import data

## Custom Domain (Optional)

To use a custom domain with GitHub Pages:

1. Add a `CNAME` file to your repository with your domain:
   ```
   yourdomain.com
   ```

2. Configure DNS settings with your domain registrar:
   - Create an A record pointing to GitHub's IP addresses:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153
   - Or create a CNAME record pointing to `YOUR_USERNAME.github.io`

3. In GitHub repository Settings > Pages, add your custom domain

## Troubleshooting

### Common Issues:

1. **Page not loading**: Ensure you selected the correct branch (main) and folder (root)
2. **Styles not working**: Check browser console for errors, ensure all files are pushed
3. **GitHub Pages not updating**: It can take up to 10 minutes for changes to propagate
4. **Mixed content warnings**: Ensure all resources use HTTPS

### GitHub Pages Limitations:
- Maximum repository size: 1GB
- Maximum file size: 100MB
- Soft bandwidth limit: 100GB/month
- Build time limit: 10 minutes per build

## Maintenance

### Updating the Site:
```bash
# Make changes to files
git add .
git commit -m "Update description"
git push origin main
# GitHub Pages will automatically update
```

### Monitoring:
- Check GitHub repository Insights > Traffic for visitor statistics
- Monitor GitHub repository Settings > Pages for build status

## Security Notes

- The application stores all data locally in the browser
- No sensitive data is transmitted to servers
- GitHub Pages provides HTTPS automatically
- Consider adding a privacy policy if collecting any user data

## Support

If you encounter issues:
1. Check GitHub Pages documentation: https://docs.github.com/en/pages
2. Review browser console for errors
3. Ensure all file paths are correct
4. Verify GitHub repository settings

---

**SimpleFlow** is now ready for deployment! Your minimalist productivity dashboard will help users escape app overload and focus on what matters.