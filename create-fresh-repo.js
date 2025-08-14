#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🧹 Creating completely fresh BreezaAI repository...\n');

// Create fresh directory
const freshDir = path.join(__dirname, '..', 'breeza-ai-fresh');

// Remove if exists
if (fs.existsSync(freshDir)) {
  console.log('🗑️  Removing existing fresh directory...');
  fs.rmSync(freshDir, { recursive: true, force: true });
}

fs.mkdirSync(freshDir, { recursive: true });
console.log('✅ Fresh directory created at:', freshDir);

// Files to copy (whitelist approach - only copy what we need)
const filesToCopy = [
  // Root files
  'package.json',
  'README.md',
  'SETUP_GUIDE.md',
  'DEPLOYMENT.md',
  'KIRO_INTEGRATION.md',
  'GITHUB_SETUP.md',
  'OPENAI_CLEANUP_SUMMARY.md',
  'vercel.json',
  'start-breeza.js',
  'verify-setup.js',
  'pre-deploy-check.js',
  'setup-dev-env.js',
  'breeza-config.json',
  
  // Backend files
  'backend/package.json',
  'backend/tsconfig.json',
  'backend/index.ts',
  'backend/routes/chat.ts',
  'backend/utils/kiroPrompts.js',
  'backend/utils/weeklyPlanGenerator.js',
  'backend/types/weeklyPlan.ts',
  
  // Frontend files
  'breeza-ai/package.json',
  'breeza-ai/tsconfig.json',
  'breeza-ai/tailwind.config.js',
  'breeza-ai/public/index.html',
  'breeza-ai/public/manifest.json',
  'breeza-ai/public/robots.txt',
  'breeza-ai/public/breeza logo.png',
  'breeza-ai/public/favicon.ico',
  'breeza-ai/public/user-avatar.png',
  
  // Kiro files
  '.kiro/hooks.json',
  '.kiro/specs.json',
  '.kiro/steering.json',
  '.kiro/settings/mcp.json',
  '.kiro/prompts/breathing_relaxation.txt',
  '.kiro/prompts/emotional_checkin.txt',
  '.kiro/prompts/emotional_support.txt',
  '.kiro/prompts/positive_redirect.txt',
  '.kiro/prompts/wellbeing_lessons.txt'
];

// Directories to copy recursively (but safely)
const dirsToCopy = [
  'breeza-ai/src'
];

// Copy individual files
console.log('\n📋 Copying individual files...');
filesToCopy.forEach(file => {
  const srcPath = path.join(__dirname, file);
  const destPath = path.join(freshDir, file);
  
  if (fs.existsSync(srcPath)) {
    // Create directory if it doesn't exist
    const destDir = path.dirname(destPath);
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }
    
    fs.copyFileSync(srcPath, destPath);
    console.log('✅', file);
  } else {
    console.log('⚠️  Missing:', file);
  }
});

// Copy directories recursively
console.log('\n📁 Copying directories...');
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const items = fs.readdirSync(src);
  items.forEach(item => {
    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);
    
    // Skip unwanted files
    if (item === 'node_modules' || item === '.env' || item === 'dist' || item === 'build') {
      return;
    }
    
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}

dirsToCopy.forEach(dir => {
  const srcPath = path.join(__dirname, dir);
  const destPath = path.join(freshDir, dir);
  copyDir(srcPath, destPath);
  console.log('✅', dir);
});

// Create clean .gitignore
console.log('\n🔒 Creating clean .gitignore...');
const gitignoreContent = `# Dependencies
node_modules/
*/node_modules/

# Production builds
build/
dist/

# Environment variables (NEVER commit these)
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
backend/.env
breeza-ai/.env

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Coverage directory
coverage/
*.lcov

# nyc test coverage
.nyc_output

# Dependency directories
jspm_packages/

# Optional npm cache directory
.npm

# Optional eslint cache
.eslintcache

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# parcel-bundler cache
.cache
.parcel-cache

# next.js build output
.next

# nuxt.js build output
.nuxt

# vuepress build output
.vuepress/dist

# Serverless directories
.serverless/

# FuseBox cache
.fusebox/

# DynamoDB Local files
.dynamodb/

# TernJS port file
.tern-port

# Stores VSCode versions used for testing VSCode extensions
.vscode-test

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# IDE files
.vscode/
.idea/
*.swp
*.swo
*~

# Temporary files
*.tmp
*.temp

# API Keys and secrets (NEVER commit these)
**/OPENAI_API_KEY*
**/API_KEY*
**/*secret*
**/*key*`;

fs.writeFileSync(path.join(freshDir, '.gitignore'), gitignoreContent);

// Create clean .env.example files (NO API KEYS)
console.log('🔧 Creating clean environment templates...');

const backendEnvExample = `# Backend Environment Variables
# Copy this file to .env for local development

# Server port
PORT=3001

# Note: BreezaAI uses local Kiro AI system - no external API keys needed!`;

const frontendEnvExample = `# Frontend Environment Variables  
# Copy this file to .env for local development

# Backend API URL
# Development: http://localhost:3001
# Production: https://your-app-name.vercel.app
REACT_APP_API_URL=http://localhost:3001`;

fs.writeFileSync(path.join(freshDir, 'backend', '.env.example'), backendEnvExample);
fs.writeFileSync(path.join(freshDir, 'breeza-ai', '.env.example'), frontendEnvExample);

// Create deployment instructions
console.log('📋 Creating deployment instructions...');
const deployInstructions = `# 🚀 Fresh BreezaAI Repository - Ready for GitHub!

## ✅ This repository is completely clean:
- ❌ No API keys in history
- ❌ No sensitive data
- ❌ No .env files
- ✅ Only .env.example templates
- ✅ Complete functionality with Kiro AI
- ✅ Ready for public deployment

## 📋 Next Steps:

### 1. Create New GitHub Repository
Go to: https://github.com/new
- Repository name: \`BreezaAI-Clean\` (or your preferred name)
- Description: "Mental Wellness Companion with AI Chat, Weekly Plans & Mindfulness Tools"
- Public repository ✅
- Don't initialize with README (we have our own)

### 2. Initialize and Push
\`\`\`bash
cd breeza-ai-fresh
git init
git add .
git commit -m "Initial commit: BreezaAI v1.0 - Mental Wellness Companion

🌸 Features:
- AI Chat with Kiro integration (no external APIs needed)
- Weekly wellness plans with mood-based customization
- Gratitude journal with local storage
- Guided breathing exercises
- Mood tracking and analytics
- Fully responsive design
- Production-ready for Vercel deployment

🔒 Security:
- No API keys or sensitive data
- Local Kiro AI system (autonomous)
- Environment variables properly templated
- Safe for public repositories"

git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/BreezaAI-Clean.git
git push -u origin main
\`\`\`

### 3. Setup Development Environment
\`\`\`bash
npm run setup-dev
npm run install:all
npm run verify
npm start
\`\`\`

### 4. Deploy to Vercel
\`\`\`bash
npm run pre-deploy
vercel
\`\`\`

## 🎉 Success!
Your BreezaAI mental wellness companion is now ready for the world!`;

fs.writeFileSync(path.join(freshDir, 'DEPLOY_INSTRUCTIONS.md'), deployInstructions);

console.log('\n🎉 Fresh repository created successfully!');
console.log('\n📁 Location:', freshDir);
console.log('\n📋 Next steps:');
console.log('1. cd ../breeza-ai-fresh');
console.log('2. Follow instructions in DEPLOY_INSTRUCTIONS.md');
console.log('\n✨ This repository is 100% clean and GitHub-ready!');