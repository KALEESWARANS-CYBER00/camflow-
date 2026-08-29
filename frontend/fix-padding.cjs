const fs = require('fs');
const path = require('path');

const dir = './src/pages';
const files = fs.readdirSync(dir);
let changedCount = 0;

files.forEach(file => {
  if (!file.endsWith('.tsx')) return;
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace <div className="page-wrapper"> with <div>
  const newContent = content.replace(/<div className="page-wrapper"[^>]*>/g, '<div>');
  
  const finalContent = newContent
    .replace(/max-w-7xl/g, '')
    .replace(/mx-auto/g, '')
    .replace(/py-\d+/g, '')
    .replace(/px-\d+/g, '')
    .replace(/p-\d+/g, '');

  if (content !== finalContent) {
    fs.writeFileSync(filePath, finalContent);
    changedCount++;
  }
});
console.log(`Updated ${changedCount} files.`);
