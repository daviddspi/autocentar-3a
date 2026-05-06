const fs = require('fs');
const path = 'c:/Users/PC/.gemini/antigravity/scratch/sites/autocentar-3a/src/App.tsx';
let content = fs.readFileSync(path, 'utf8');

// Revert Hero Button
content = content.replace(/hover:bg-white hover:text-primary/g, 'hover:bg-primary/90');
content = content.replace(/bg-white translate-y-full/g, 'bg-white/20 translate-y-full');

// Revert Navbar Links
content = content.replace(/className={`text-\[15px\] font-black tracking-\[0\.1em\] uppercase transition-all duration-500 flex items-center gap-2 \${activeDropdown === link\.name \? 'text-primary' : 'text-white\/70 group-hover:text-primary group-hover:tracking-\\[0\\.2em\\]'}`}/g, 
                          'className={`text-[16px] font-bold tracking-wide transition-colors duration-300 flex items-center gap-2 ${activeDropdown === link.name ? "text-primary" : "text-white/80 hover:text-white"}`}');

// Indicators removal
content = content.replace(/<div className="absolute -bottom-1 left-1\/2 -translate-x-1\/2 w-0 h-0 group-hover:w-1 group-hover:h-1 bg-primary rotate-45 transition-all duration-500 opacity-0 group-hover:opacity-100 shadow-\[0_0_10px_#ff6b06\]" \/>/g, '');
content = content.replace(/<div className="absolute -bottom-1 left-1\/2 -translate-x-1\/2 w-0 h-\[1px\] bg-primary group-hover:w-full transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-20" \/>/g, 
                          '<div className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-500 ease-out" />');

// Revert Mobile Links
content = content.replace(/className="py-4 text-\[16px\] font-black uppercase text-white\/90 hover:text-primary transition-all flex items-center gap-3"/g,
                          'className="py-4 text-[18px] font-bold text-white/90 hover:text-primary transition-colors flex items-center gap-3"');
content = content.replace(/<span className="text-primary text-\[10px\] opacity-40 italic font-bold">0{i \+ 1}<\/span>/g,
                          '<span className="text-primary text-xs opacity-40 italic">0{i + 1}</span>');

fs.writeFileSync(path, content);
console.log('Revert complete.');
