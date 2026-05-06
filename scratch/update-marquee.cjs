const fs = require('fs');
const path = 'c:/Users/PC/.gemini/antigravity/scratch/sites/autocentar-3a/src/App.tsx';
let content = fs.readFileSync(path, 'utf8');

const newMarquee = `const MarqueeStats = () => {
  const marqueeItems = [
    { type: 'icon', content: Car },
    { type: 'text', content: "AUTOCENTAR 3A" },
    { type: 'icon', content: Sparkles },
    { type: 'text', content: "PREMIUM CARE" },
    { type: 'icon', content: ShieldCheck },
    { type: 'text', content: "DETAILED" },
    { type: 'icon', content: Droplets },
    { type: 'text', content: "NOVI BEOGRAD" },
    { type: 'icon', content: Zap },
    { type: 'text', content: "PERFEKCIJA" },
    { type: 'icon', content: Star },
    { type: 'text', content: "5.0 RATING" },
  ];

  // Repeat for smooth infinite scroll
  const fullItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <section className="bg-primary border-y border-white/10 py-6 md:py-10 overflow-hidden relative z-20 shadow-2xl">
      <motion.div 
        animate={{ x: [0, -2000] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="flex items-center gap-16 md:gap-24 whitespace-nowrap w-fit px-10"
      >
        {fullItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 md:gap-10">
            {item.type === 'text' ? (
              <span className="text-2xl md:text-5xl font-black italic tracking-tighter uppercase text-white leading-none">
                {item.content}
              </span>
            ) : (
              <item.content className="w-8 h-8 md:w-14 md:h-14 text-white opacity-90" strokeWidth={1.5} />
            )}
            <div className="w-1.5 h-1.5 bg-white/30 rotate-45 shrink-0" />
          </div>
        ))}
      </motion.div>
    </section>
  );
};`;

const oldMarqueeRegex = /const MarqueeStats = \(\) => \{[\s\S]*?\n\};/;
content = content.replace(oldMarqueeRegex, newMarquee);

fs.writeFileSync(path, content);
console.log('Marquee updated successfully.');
