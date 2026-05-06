const fs = require('fs');
const path = require('path');

const srcPath = 'c:\\Users\\PC\\.gemini\\antigravity\\scratch\\sites\\lazar-detailing\\src\\App.tsx';
const destPath = 'c:\\Users\\PC\\.gemini\\antigravity\\scratch\\sites\\autocentar-3a\\src\\App.tsx';

let content = fs.readFileSync(srcPath, 'utf8');

// 1. Replace 3 classes with 4 classes
content = content.replace(
  /const classes = \["Mali auto", "Srednji auto", "Veliki auto"\];/g,
  'const classes = ["Mali auto", "Srednji auto", "Veliki auto", "Motocikli"];'
);

// 2. Replace specific hardcoded text in Hero
content = content.replace(
  /Ovde u \{BUSINESS_CONFIG\.stats\[2\]\.value\}u svakom detalju prilazim sa maksimalnom posvećenošću i ljubavlju prema svom poslu\./g,
  'Ovde u našem studiju svakom detalju prilazimo sa maksimalnom posvećenošću i ljubavlju prema svom poslu.'
);

// 3. Replace Lazar Detailing hardcoded text
content = content.replace(
  /"Lazar Detailing Tretman"/g,
  '"Premium Detailing Tretman"'
);

// 4. Replace Contact hardcoded handles with dynamic ones if possible, or autocentar handles
content = content.replace(
  />\s*Lakipolish\s*<\/a>/g,
  '>{BUSINESS_CONFIG.name}</a>'
);
content = content.replace(
  />\s*lazar__detailing\s*<\/a>/g,
  '>@{BUSINESS_CONFIG.contact.social.instagram.split("/").pop()}</a>'
);

// Fix typo Preiđi
content = content.replace(/Preiđi/g, 'Pređi');

fs.writeFileSync(destPath, content, 'utf8');
console.log('Successfully updated App.tsx with proper UTF-8 encoding and replacements.');
