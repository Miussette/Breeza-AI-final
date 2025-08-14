#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🧹 Creating clean repository structure...\n');

// Files and directories to exclude from the clean copy
const excludePatterns = [
  '.git',
  'node_modules',
  'dist',
  'build',
  '.env',
  '*.log',
  '.DS_Store',
  'Thumbs.db'
];

// Create clean directory
const cleanDir = path.join(__dirname, '..', 'breeza-ai-clean');

if (!fs.existsSync(cleanDir)) {
  fs.mkdirSync(cleanDir, { recursive: true });
}

console.log('📁 Clean directory created at:', cleanDir);

// Function to check if file should be excluded
function shouldExclude(filePath) {
  const fileName = path.basename(filePath);
  const relativePath = path.relative(__dirname, filePath);
  
  return excludePatterns.some(pattern => {
    if (pattern.includes('*')) {
      const regex = new RegExp(pattern.replace('*', '.*'));
      return regex.test(fileName);
    }
    return fileName === pattern || relativePath.includes(pattern);
  });
}

// Function to copy files recursively
function copyFiles(src, dest) {
  const items = fs.readdirSync(src);
  
  items.forEach(item => {
    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);
    
    if (shouldExclude(srcPath)) {
      console.log('⏭️  Skipping:', path.relative(__dirname, srcPath));
      return;
    }
    
    const stat = fs.statSync(srcPath);
    
    if (stat.isDirectory()) {
      if (!fs.existsSync(destPath)) {
        fs.mkdirSync(destPath, { recursive: true });
      }
      copyFiles(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      console.log('✅ Copied:', path.relative(__dirname, srcPath));
    }
  });
}

// Copy all files except excluded ones
copyFiles(__dirname, cleanDir);

// Create clean .env.example files
const backendEnvExample = `PORT=3001
# No API keys needed - BreezaAI uses local Kiro AI system`;

const frontendEnvExample = `# Frontend Environment Variables
REACT_APP_API_URL=http://localhost:3001`;

fs.writeFileSync(path.join(cleanDir, 'backend', '.env.example'), backendEnvExample);
fs.writeFileSync(path.join(cleanDir, 'breeza-ai', '.env.example'), frontendEnvExample);

console.log('\n🎉 Clean repository created successfully!');
console.log('\n📋 Next steps:');
console.log('1. cd ../breeza-ai-clean');
console.log('2. git init');
console.log('3. git add .');
console.log('4. git commit -m "Initial commit - BreezaAI v1.0"');
console.log('5. git remote add origin https://github.com/Miussette/Breeza-AI-Clean.git');
console.log('6. git push -u origin main');

console.log('\n⚠️  Remember to:');
console.log('- Create a new GitHub repository (e.g., Breeza-AI-Clean)');
console.log('- Update the repository URL in package.json');
console.log('- Run npm run setup-dev in the new directory');