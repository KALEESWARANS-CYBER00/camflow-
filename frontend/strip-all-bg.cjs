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
      
      // Remove hardcoded hex or rgb backgrounds that are light-colored
      let newContent = content
        .replace(/background:\s*['"`](?:#ffffff|#fff|#f9fafb|#f3f4f6|#e5e7eb)['"`]/g, "background: 'var(--surface)'")
        .replace(/backgroundColor:\s*['"`](?:#ffffff|#fff|#f9fafb|#f3f4f6|#e5e7eb)['"`]/g, "backgroundColor: 'var(--surface)'")
        .replace(/background:\s*n\.read\s*\?\s*['"`]#ffffff['"`]\s*:\s*['"`][^'"`]+['"`]/g, "background: n.read ? 'var(--surface)' : 'var(--surface-elevated)'");

      if (content !== newContent) {
        fs.writeFileSync(filePath, newContent);
      }
    }
  });
}

dirs.forEach(processDirectory);
console.log("Global inline backgrounds fixed.");
