const fs = require('fs');
const path = require('path');

const srcPath = 'c:\\Users\\PC\\.gemini\\antigravity\\scratch\\sites\\lazar-detailing\\src\\App.tsx';
const destPath = 'c:\\Users\\PC\\.gemini\\antigravity\\scratch\\sites\\autocentar-3a\\src\\App.tsx';

// Read file, try utf16le first, if it doesn't contain normal english characters, fallback to utf8.
let rawContent = fs.readFileSync(srcPath);
let content = '';

// Check for BOM or null bytes to determine if UTF-16
if (rawContent[0] === 0xFF && rawContent[1] === 0xFE || rawContent.indexOf(0x00) !== -1) {
    content = rawContent.toString('utf16le');
} else {
    content = rawContent.toString('utf8');
}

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

// Fix NavLink for Cenovnik
content = content.replace(
  /\{ name: 'Cenovnik', href: '#packages' \}/g,
  "{ name: 'Cenovnik', href: '#price-list' }"
);

// Remove Pricing from main and reorder
content = content.replace(
  /      <main id="main-content" tabIndex=\{-1\}>\s*<Hero \/>\s*<MarqueeStats \/>\s*<Pricing vehicleClass=\{vehicleClass\} setVehicleClass=\{setVehicleClass\} \/>\s*<IndividualServices vehicleClass=\{vehicleClass\} setVehicleClass=\{setVehicleClass\} \/>\s*<Gallery \/>/g,
  `      <main id="main-content" tabIndex={-1}>
        <Hero />
        <MarqueeStats />
        <IndividualServices vehicleClass={vehicleClass} setVehicleClass={setVehicleClass} />
        <Gallery />`
);

// Change € to RSD in IndividualServices
content = content.replace(
  /\{service\.prices \? `\$\{service\.prices\[vehicleClass\]\} €` : service\.price\.includes\('din'\) \? service\.price : `\$\{service\.price\} €`\}/g,
  "{service.prices ? `${service.prices[vehicleClass]} RSD` : service.price.toLowerCase().includes('din') || service.price.toLowerCase().includes('rsd') ? service.price : `${service.price} RSD`}"
);

// Change € to RSD in ServiceModal
content = content.replace(
  /\{service\.prices \? `\$\{service\.prices\[currentClass\]\?\.toLocaleString\(\)\} €` : service\.price\.includes\('din'\) \? service\.price : `\$\{service\.price\} €`\}/g,
  "{service.prices ? `${service.prices[currentClass]?.toLocaleString()} RSD` : service.price.toLowerCase().includes('din') || service.price.toLowerCase().includes('rsd') ? service.price : `${service.price} RSD`}"
);

content = content.replace(
  /\$\{sub\.prices\?\.\[currentClass\]\?\.toLocaleString\(\)\} EUR/g,
  "${sub.prices?.[currentClass]?.toLocaleString()} RSD"
);

// Write as standard UTF-8 (no BOM)
fs.writeFileSync(destPath, content, 'utf8');
console.log('Successfully updated App.tsx with proper UTF-8 encoding and replacements.');
