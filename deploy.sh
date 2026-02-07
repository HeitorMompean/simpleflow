#!/bin/bash

# SimpleFlow Deployment Script
# This script helps deploy SimpleFlow to GitHub Pages

set -e

echo "🚀 SimpleFlow Deployment Script"
echo "==============================="

# Check if we're in the right directory
if [ ! -f "index.html" ] || [ ! -f "style.css" ] || [ ! -f "script.js" ]; then
    echo "❌ Error: Please run this script from the simpleflow directory"
    exit 1
fi

# Check for git
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install git first."
    exit 1
fi

echo "📁 Current directory: $(pwd)"
echo "📋 Files in directory:"
ls -la

echo ""
echo "1. Initializing Git repository..."
if [ ! -d ".git" ]; then
    git init
    echo "✅ Git repository initialized"
else
    echo "⚠️  Git repository already exists"
fi

echo ""
echo "2. Adding files to Git..."
git add .
echo "✅ Files added to staging"

echo ""
echo "3. Committing changes..."
git commit -m "Deploy SimpleFlow: $(date '+%Y-%m-%d %H:%M:%S')" || echo "⚠️  No changes to commit"

echo ""
echo "4. Checking remote repository..."
if git remote | grep -q origin; then
    echo "✅ Remote 'origin' already exists"
else
    echo "❌ No remote repository configured"
    echo ""
    echo "To set up a remote repository:"
    echo "1. Create a new repository on GitHub: https://github.com/new"
    echo "2. Name it 'simpleflow' (or your preferred name)"
    echo "3. Don't initialize with README (we already have one)"
    echo "4. Then run these commands:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/simpleflow.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
    echo "After pushing, enable GitHub Pages:"
    echo "1. Go to repository Settings → Pages"
    echo "2. Select 'Deploy from a branch'"
    echo "3. Choose 'main' branch and '/ (root)' folder"
    echo "4. Click Save"
    echo ""
    echo "Your site will be live at: https://YOUR_USERNAME.github.io/simpleflow"
    exit 0
fi

echo ""
echo "5. Pushing to GitHub..."
git push origin main || {
    echo "❌ Failed to push to GitHub"
    echo "Trying to set branch name..."
    git branch -M main 2>/dev/null || true
    git push -u origin main || {
        echo "❌ Still failed. Please check:"
        echo "   - GitHub repository exists"
        echo "   - You have permission to push"
        echo "   - Internet connection is working"
        exit 1
    }
}

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📱 Your SimpleFlow dashboard should be live at:"
echo "   https://$(git remote get-url origin | sed 's|.*github.com/||' | sed 's|\.git$||' | sed 's|:|/|' | sed 's|git@||')"
echo ""
echo "🔧 To enable GitHub Pages:"
echo "   1. Go to your repository on GitHub"
echo "   2. Click Settings → Pages"
echo "   3. Select 'Deploy from a branch'"
echo "   4. Choose 'main' branch and '/ (root)' folder"
echo "   5. Click Save"
echo ""
echo "🔄 To update your site later:"
echo "   git add ."
echo "   git commit -m 'Update: description of changes'"
echo "   git push origin main"
echo ""
echo "🎉 Enjoy your minimalist productivity dashboard!"