const fs = require('fs');
let content = fs.readFileSync('c:/Users/PC/.gemini/antigravity/scratch/sites/autocentar-3a/src/App.tsx', 'utf8');

// Fix remaining rgba colors (spacing variations)
content = content.replace(/rgba\(47, 52, 153,/g, 'rgba(255, 107, 6,');
content = content.replace(/rgba\(47,52,153,/g, 'rgba(255, 107, 6,');

// Extract Quality Guarantee block
const qgBlock = `
const QualityGuarantee = () => {
  return (
    <section className="pb-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-surface/40 md:backdrop-blur-md border border-white/10 rounded-none p-10 md:p-14 flex flex-col lg:flex-row items-center gap-10 md:gap-14 text-center lg:text-left transition-colors duration-500 hover:border-primary/50 group shadow-2xl">
          <div className="relative shrink-0">
            <div className="w-20 h-20 border-2 border-primary rotate-45 rounded-none flex items-center justify-center bg-surface/80 backdrop-blur-sm shadow-[0_0_30px_rgba(255,107,6,0.2)] group-hover:shadow-[0_0_50px_rgba(255,107,6,0.4)] transition-all duration-500">
              <Shield className="w-8 h-8 text-primary -rotate-45" strokeWidth={2.5} />
            </div>
          </div>
          
          <div className="flex-1">
            <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter mb-4 text-white">
              100% Garancija kvaliteta
            </h3>
            <p className="text-white/60 text-sm md:text-[15px] font-medium tracking-wide leading-relaxed max-w-2xl">
              Svaki tretman obavljamo isključivo sa najkvalitetnijim alatima i hemijom, uz strogu kontrolu svakog mikrona. Vaše zadovoljstvo i izgled vozila su nam jedini prioriteti.
            </p>
          </div>

          <div className="shrink-0 w-full lg:w-auto">
            <a 
              href="#contact"
              className="w-full lg:w-auto bg-primary text-white px-10 py-5 rounded-none font-black tracking-[0.25em] uppercase text-[11px] flex items-center justify-center gap-3 transition-all duration-300 hover:bg-black hover:text-primary border border-primary shadow-xl active:scale-95 group/btn"
            >
              Dokazano najbolji <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
`;

// Insert the component definition before Main App
content = content.replace(/\/\/ --- Main App ---/g, qgBlock + '\n\n// --- Main App ---');

// Insert the component call in App
content = content.replace(/<IndividualServices vehicleClass={vehicleClass} setVehicleClass={setVehicleClass} \/>/g, '<IndividualServices vehicleClass={vehicleClass} setVehicleClass={setVehicleClass} />\n        <QualityGuarantee />');

// Remove the old block inside Pricing if it still exists (though we aren't calling Pricing anymore)
// Actually, let's just keep the code as is for now since it's unreachable, or better, clean it up.
// But to be safe, I'll just leave the definition of Pricing there.

fs.writeFileSync('c:/Users/PC/.gemini/antigravity/scratch/sites/autocentar-3a/src/App.tsx', content);
console.log('Final polish complete.');
