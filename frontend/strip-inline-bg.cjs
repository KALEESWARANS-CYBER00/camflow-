const fs = require('fs');
const path = require('path');

const dirs = ['./src/pages', './src/components'];

function processDirectory(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      let content = fs.readFileSync(filePath, 'utf8');
      
      let newContent = content
        .replace(/background:\s*'(?:#f9fafb|#ffffff|#fff)'/g, "background: 'var(--surface-elevated)'")
        .replace(/backgroundColor:\s*'(?:#f9fafb|#ffffff|#fff)'/g, "backgroundColor: 'var(--surface-elevated)'")
        // Also map other generic light colors to elevated surface
        .replace(/background:\s*'(?:#f3f4f6|#e5e7eb)'/g, "background: 'var(--surface-hover)'")
        .replace(/backgroundColor:\s*'(?:#f3f4f6|#e5e7eb)'/g, "backgroundColor: 'var(--surface-hover)'");
        
      if (content !== newContent) {
        fs.writeFileSync(filePath, newContent);
      }
    }
  });
}

dirs.forEach(processDirectory);
console.log("Inline light backgrounds replaced.");
