const fs = require('fs');
const path = require('path');

const cssDir = path.join(__dirname, 'src');

const replacements = [
  { search: /var\(--color-dark-900\)/g, replace: 'var(--bg-primary)' },
  { search: /var\(--color-dark-800\)/g, replace: 'var(--bg-secondary)' },
  { search: /var\(--color-slate-900\)/g, replace: 'var(--bg-primary)' },
  { search: /var\(--color-slate-800\)/g, replace: 'var(--bg-secondary)' },
  { search: /var\(--color-slate-700\)/g, replace: 'var(--border-light)' },
  { search: /var\(--color-slate-600\)/g, replace: 'var(--border-heavy)' },
  { search: /var\(--color-slate-500\)/g, replace: 'var(--text-muted)' },
  { search: /var\(--color-slate-400\)/g, replace: 'var(--text-muted)' },
  { search: /var\(--color-slate-300\)/g, replace: 'var(--text-secondary)' },
  { search: /var\(--color-slate-200\)/g, replace: 'var(--text-secondary)' },
  { search: /var\(--color-white\)/g, replace: 'var(--text-primary)' },
  { search: /rgba\(15, 23, 42, 0\.5\)/g, replace: 'var(--bg-primary)' },
  { search: /rgba\(15, 23, 42, 0\.8\)/g, replace: 'var(--bg-glass)' },
  { search: /rgba\(30, 41, 59, 0\.4\)/g, replace: 'var(--bg-glass)' },
  { search: /rgba\(30, 41, 59, 0\.6\)/g, replace: 'var(--bg-glass)' },
  { search: /rgba\(30, 41, 59, 0\.5\)/g, replace: 'var(--bg-tertiary)' },
  { search: /rgba\(30, 41, 59, 0\.8\)/g, replace: 'var(--bg-secondary)' },
  { search: /rgba\(51, 65, 85, 0\.5\)/g, replace: 'var(--border-light)' },
  { search: /rgba\(0, 0, 0, 0\.5\)/g, replace: 'var(--shadow-color)' },
  { search: /rgba\(0, 0, 0, 0\.1\)/g, replace: 'var(--shadow-color)' },
  { search: /rgba\(0, 0, 0, 0\.25\)/g, replace: 'var(--shadow-color)' },
  { search: /rgba\(0, 0, 0, 0\.04\)/g, replace: 'var(--shadow-color)' }
];

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  
  for (const file of files) {
    const fullPath = path.join(directory, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if ((file.endsWith('.css') && file !== 'index.css') || file.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;
      
      for (const { search, replace } of replacements) {
        content = content.replace(search, replace);
      }
      
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDirectory(cssDir);
