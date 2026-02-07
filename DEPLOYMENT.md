# Deployment Guide for SimpleFlow

This guide will help you deploy SimpleFlow to GitHub Pages.

## Prerequisites

1. A GitHub account
2. Git installed on your computer
3. Basic familiarity with command line

## Step-by-Step Deployment

### Option 1: Using GitHub CLI (Recommended)

1. **Install GitHub CLI** if you haven't already:
   ```bash
   # On macOS
   brew install gh
   
   # On Ubuntu/Debian
   sudo apt install gh
   
   # On Windows
   winget install --id GitHub.cli
   ```

2. **Authenticate with GitHub**:
   ```bash
   gh auth login
   ```

3. **Create a new repository**:
   ```bash
   cd /root/.openclaw/workspace/simpleflow
   gh repo create simpleflow --public --source=. --remote=origin --push
   ```

4. **Enable GitHub Pages**:
   - Go to your repository on GitHub: `https://github.com/yourusername/simpleflow`
   - Click **Settings** → **Pages**
   - Under **Source**, select **Deploy from a branch**
   - Select **main** branch and **/(root)** folder
   - Click **Save**

5. **Your site will be live at**:
   ```
   https://yourusername.github.io/simpleflow
   ```

### Option 2: Manual Git Commands

1. **Initialize Git repository**:
   ```bash
   cd /root/.openclaw/workspace/simpleflow
   git init
   git add .
   git commit -m "Initial commit: SimpleFlow productivity dashboard"
   ```

2. **Create repository on GitHub**:
   - Go to https://github.com/new
   - Repository name: `simpleflow`
   - Description: "Minimalist productivity dashboard"
   - Public repository
   - Do NOT initialize with README (we already have one)
   - Click "Create repository"

3. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/yourusername/simpleflow.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages** (same as Option 1, step 4)

### Option 3: Using GitHub Web Interface

1. **Create repository on GitHub**:
   - Go to https://github.com/new
   - Repository name: `simpleflow`
   - Description: "Minimalist productivity dashboard"
   - Public repository
   - **Initialize with README** (check this box)
   - Click "Create repository"

2. **Upload files**:
   - Click "Add file" → "Upload files"
   - Drag and drop all files from `/root/.openclaw/workspace/simpleflow/`
   - Commit changes

3. **Enable GitHub Pages** (same as Option 1, step 4)

## Verifying Deployment

1. Wait 1-2 minutes for GitHub Pages to build
2. Visit your site: `https://yourusername.github.io/simpleflow`
3. Test all features:
   - Add tasks
   - Create notes with Markdown
   - Toggle dark/light mode
   - Export/import data

## Custom Domain (Optional)

To use a custom domain:

1. **Buy a domain** from a registrar (Namecheap, GoDaddy, etc.)
2. **Configure DNS**:
   - Add a CNAME record pointing to `yourusername.github.io`
   - Or add A records for GitHub Pages IPs:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```

3. **Update GitHub Pages settings**:
   - Go to repository Settings → Pages
   - Under "Custom domain", enter your domain
   - Check "Enforce HTTPS"

## Troubleshooting

### Page not loading
- Wait a few minutes for GitHub Pages to deploy
- Check repository Settings → Pages for build status
- Ensure `.nojekyll` file is present

### 404 Error
- Verify the repository name matches `yourusername.github.io/simpleflow`
- Check that files are in the root of the repository
- Ensure `index.html` exists in the root

### CSS/JS not loading
- Check browser console for errors
- Verify file paths in HTML are correct
- Clear browser cache

### Custom domain issues
- DNS changes can take up to 48 hours to propagate
- Verify DNS records with `dig yourdomain.com`
- Check GitHub Pages settings for domain verification

## Updating the Site

To update your deployed site:

1. **Make changes** to your local files
2. **Commit and push**:
   ```bash
   git add .
   git commit -m "Update: [describe changes]"
   git push origin main
   ```

3. **Wait 1-2 minutes** for GitHub Pages to rebuild

## Analytics (Optional)

To track usage:

1. **Google Analytics**:
   - Sign up at https://analytics.google.com
   - Add tracking code to `index.html` before `</head>`

2. **GitHub Pages Analytics**:
   - Available in repository Insights → Traffic

## Support

If you encounter issues:
1. Check GitHub Pages documentation: https://docs.github.com/en/pages
2. Open an issue in the repository
3. Search for similar issues on GitHub Community

---

Your SimpleFlow dashboard is now live! Share it with others who might find it useful.