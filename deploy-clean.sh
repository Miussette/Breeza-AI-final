#!/bin/bash

echo "🚀 BreezaAI Clean Deployment Script"
echo "=================================="

# Create clean directory
echo "📁 Creating clean directory..."
mkdir -p ../breeza-ai-clean
cd ../breeza-ai-clean

# Copy files (excluding sensitive ones)
echo "📋 Copying project files..."
rsync -av --exclude='.git' --exclude='node_modules' --exclude='dist' --exclude='build' --exclude='.env' --exclude='*.log' ../proyecto/ ./

# Create clean .env.example files
echo "🔧 Creating clean environment templates..."
echo "PORT=3001" > backend/.env.example
echo "REACT_APP_API_URL=http://localhost:3001" > breeza-ai/.env.example

# Initialize git
echo "🔄 Initializing clean git repository..."
git init
git add .
git commit -m "Initial commit: BreezaAI v1.0 - Mental Wellness Companion

Features:
- AI Chat with Kiro integration
- Weekly wellness plans
- Gratitude journal
- Breathing exercises
- Responsive design
- No external API dependencies"

echo "✅ Clean repository ready!"
echo ""
echo "📋 Next steps:"
echo "1. Create new GitHub repository: https://github.com/new"
echo "2. git remote add origin https://github.com/Miussette/NEW-REPO-NAME.git"
echo "3. git push -u origin main"
echo ""
echo "🎉 Your clean BreezaAI repository is ready for GitHub!"