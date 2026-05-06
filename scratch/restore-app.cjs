const fs = require('fs');
let content = fs.readFileSync('c:/Users/PC/.gemini/antigravity/scratch/sites/lazar-detailing/src/App.tsx', 'utf8');

// Global Replacements
content = content.replace(/Lazar Detailing/g, 'Autocentar 3A');
content = content.replace(/lazar__detailing/g, 'autocentar_3a');
content = content.replace(/Lakipolish/g, 'Autocentar 3A');
content = content.replace(/rgba\(47, 52, 153,/g, 'rgba(255, 107, 6,');
content = content.replace(/€/g, 'RSD');
content = content.replace(/EUR/g, 'RSD');

// Vehicle Classes (3 -> 4)
content = content.replace(/\["Mali auto", "Srednji auto", "Veliki auto"\]/g, '["Mali auto", "Srednji auto", "Veliki auto", "Motocikli"]');

// Navbar Logo Size & Hover
content = content.replace(/className={`h-14 md:h-20/g, 'className={`h-20 md:h-28');
content = content.replace(/hover:bg-white hover:text-primary/g, 'hover:bg-black hover:text-primary');

// Footer Logo Size
content = content.replace(/className="h-12 md:h-16 w-auto object-contain"/g, 'className="h-20 md:h-28 w-auto object-contain"');

// Links
content = content.replace(/name: 'Cenovnik', href: '#packages'/g, "name: 'Cenovnik', href: '#price-list'");
content = content.replace(/href="#packages"/g, 'href="#price-list"');
content = content.replace(/Paketi<\/a>/g, 'Cenovnik</a>');

// Hero Paragraph
content = content.replace(/Ovde u {BUSINESS_CONFIG.stats\[2\].value}u/g, 'Ovde u našem studiju');

// Hero Button Hover Fix
content = content.replace(/bg-white\/20 translate-y-full group-hover:translate-y-0/g, 'bg-black translate-y-full group-hover:translate-y-0');
content = content.replace(/hover:bg-primary\/90 active:scale-95 text-white/g, 'hover:bg-black hover:text-primary active:scale-95 text-white');

// Vehicle Class Selector Hover Fix
content = content.replace(/hover:bg-white\/10 hover:text-white hover:border-primary\/40/g, 'hover:bg-black hover:text-primary hover:border-primary/40');

// Modal Button Hover Fix
content = content.replace(/bg-primary hover:bg-primary\/90 text-white/g, 'bg-primary hover:bg-black hover:text-primary text-white');

// Main Components Reorder
// Removing <Pricing ... /> and ensuring <MarqueeStats /> is under Hero.
content = content.replace(/<Hero \/>\s+<MarqueeStats \/>\s+<Pricing vehicleClass={vehicleClass} setVehicleClass={setVehicleClass} \/>/g, '<Hero />\n        <MarqueeStats />');

// Final check for Serbian characters (UTF-8)
fs.writeFileSync('c:/Users/PC/.gemini/antigravity/scratch/sites/autocentar-3a/src/App.tsx', content);
console.log('Restoration complete.');
