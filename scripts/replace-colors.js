const fs = require('fs');
const path = require('path');

const directoryToSearch = path.join(__dirname, '../src');

function replaceInFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  let newContent = content;

  // Replace #C5A059 with var(--accent) or similar if inside tailwind arbitrary class like bg-[#C5A059]
  // Wait, if it's inside bg-[#C5A059], it's better to just replace it with bg-[var(--accent)] or text-[var(--accent)]
  
  // Replace arbitrary tailwind values
  newContent = newContent.replace(/\[#C5A059\]/g, '[var(--accent)]');
  newContent = newContent.replace(/\[#0A192F\]/g, '[var(--primary)]');
  
  // Replace direct hex codes in style objects or inline styles
  newContent = newContent.replace(/'#C5A059'/g, "'var(--accent)'");
  newContent = newContent.replace(/"#C5A059"/g, "'var(--accent)'");
  newContent = newContent.replace(/#C5A059/g, "var(--accent)"); // For plain text or other cases, might break some if they are hex codes but we'll see
  
  newContent = newContent.replace(/'#0A192F'/g, "'var(--primary)'");
  newContent = newContent.replace(/"#0A192F"/g, "'var(--primary)'");
  newContent = newContent.replace(/#0A192F/g, "var(--primary)"); 

  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Updated: ${filePath}`);
  }
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx') || fullPath.endsWith('.css')) {
      replaceInFile(fullPath);
    }
  });
}

walkDir(directoryToSearch);
console.log("Color replacement complete.");
