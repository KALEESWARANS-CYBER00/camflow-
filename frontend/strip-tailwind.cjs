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
      
      // We want to replace common Tailwind classes that force light mode or dark mode, 
      // and let the components fall back to the new CSS classes (e.g. .card, .btn)
      
      let newContent = content
        // Replace backgrounds
        .replace(/bg-white/g, '')
        .replace(/dark:bg-slate-\d+/g, '')
        .replace(/bg-slate-\d+/g, '')
        .replace(/bg-gray-\d+/g, '')
        
        // Replace borders
        .replace(/border-slate-\d+/g, '')
        .replace(/dark:border-slate-\d+/g, '')
        .replace(/border-gray-\d+/g, '')
        
        // Replace text colors
        .replace(/text-slate-\d+/g, '')
        .replace(/dark:text-slate-\d+/g, '')
        .replace(/text-gray-\d+/g, '')
        
        // Clean up empty classNames and multiple spaces
        .replace(/ +/g, ' ')
        .replace(/className=" "/g, 'className=""')
        .replace(/className=` `/g, 'className={``}');

      if (content !== newContent) {
        fs.writeFileSync(filePath, newContent);
      }
    }
  });
}

dirs.forEach(processDirectory);
console.log("Tailwind color classes removed.");
