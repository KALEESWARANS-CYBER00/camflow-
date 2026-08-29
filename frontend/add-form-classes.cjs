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
      
      let newContent = content;
      // Add form-input to inputs, selects, textareas that don't have it
      newContent = newContent.replace(/<input([^>]*className="[^"]*)("[^>]*>)/g, (match, p1, p2) => {
        if (!p1.includes('form-input') && !p1.includes('type="checkbox"') && !p1.includes('type="radio"')) {
          return `<input${p1} form-input${p2}`;
        }
        return match;
      });
      newContent = newContent.replace(/<select([^>]*className="[^"]*)("[^>]*>)/g, (match, p1, p2) => {
        if (!p1.includes('form-select')) {
          return `<select${p1} form-select${p2}`;
        }
        return match;
      });
      newContent = newContent.replace(/<textarea([^>]*className="[^"]*)("[^>]*>)/g, (match, p1, p2) => {
        if (!p1.includes('form-input')) {
          return `<textarea${p1} form-input${p2}`;
        }
        return match;
      });
      
      if (content !== newContent) {
        fs.writeFileSync(filePath, newContent);
      }
    }
  });
}

dirs.forEach(processDirectory);
console.log("Added form-input/select classes.");
