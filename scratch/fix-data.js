const fs = require('fs');
let data = fs.readFileSync('src/lib/data.ts', 'utf8');
let c = 1000;
data = data.replace(/id:\s*'[^']+',/g, (match) => {
  if (match.includes("chimneys") || match.includes("ro") || match.includes("coolers") || match.includes("fans") || match.includes("lighting") || match.includes("accessories")) {
    return match; // Keep category ids as strings
  }
  return `id: ${++c},`;
});
fs.writeFileSync('src/lib/data.ts', data);
console.log('Fixed data.ts');
