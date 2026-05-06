const fs = require('fs');
const path = 'c:/Users/PC/.gemini/antigravity/scratch/sites/autocentar-3a/src/App.tsx';
let content = fs.readFileSync(path, 'utf8');

// Fix imports
if (!content.includes('Bike')) {
  content = content.replace('ShieldCheck', 'ShieldCheck, Bike, Truck');
}

// Update Marquee
const newMarquee = `const MarqueeStats = () => {
  const marqueeIcons = [
    Car,
    Sparkles,
    Truck,
    Droplets,
    Bike,
    ShieldCheck,
    Zap,
    Star,
    Car,
    Sparkles,
    Truck,
    Droplets,
    Bike,
    ShieldCheck,
    Zap,
    Star
  ];

  // Repeat for smooth infinite scroll
  const fullIcons = [...marqueeIcons, ...marqueeIcons, ...marqueeIcons, ...marqueeIcons];

  return (
    <section className="bg-primary border-y border-white/10 py-10 md:py-16 overflow-hidden relative z-20 shadow-2xl">
      <motion.div 
        animate={{ x: [0, -1800] }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="flex items-center gap-24 md:gap-40 whitespace-nowrap w-fit px-10"
      >
        {fullIcons.map((Icon, idx) => (
          <div key={idx} className="flex items-center gap-24 md:gap-40">
            <Icon className="w-12 h-12 md:w-20 md:h-20 text-white opacity-80 hover:scale-110 transition-all duration-500 cursor-default hover:opacity-100" strokeWidth={1} />
          </div>
        ))}
      </motion.div>
    </section>
  );
};`;

const oldMarqueeRegex = /const MarqueeStats = \(\) => \{[\s\S]*?\n\};/;
content = content.replace(oldMarqueeRegex, newMarquee);

fs.writeFileSync(path, content);
console.log('Icons-only Marquee with vehicle types updated.');
