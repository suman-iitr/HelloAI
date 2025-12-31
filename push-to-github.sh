#!/bin/bash

echo "🚀 Pushing code to GitHub..."
echo "Repository: https://github.com/suman-iitr/HelloAI.git"
echo ""

# Ensure we're using HTTPS
git remote set-url origin https://github.com/suman-iitr/HelloAI.git

# Push to GitHub
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo "View your repository at: https://github.com/suman-iitr/HelloAI"
else
    echo ""
    echo "❌ Push failed. Please check your GitHub credentials."
    echo ""
    echo "If you need to authenticate:"
    echo "  - GitHub will prompt for your username and Personal Access Token"
    echo "  - Create a token at: https://github.com/settings/tokens"
fi
