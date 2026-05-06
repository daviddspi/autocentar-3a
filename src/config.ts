export interface Service {
  name: string;
  desc: string;
  longDesc: string;
  duration: string;
  price?: string;
  prices?: number[];
  note?: string;
  targetId?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  services: Service[];
}

export interface BusinessConfig {
  name: string;
  logo: string;
  slug: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  philosophy: {
    quote: string;
    author: string;
  };
  stats: Array<{ label: string; value: string }>;
  contact: {
    phones: string[];
    emails: string[];
    locations: Array<{ name: string; address: string; mapUrl: string }>;
    workingHours: string;
    social: {
      instagram: string;
      facebook?: string;
    };
  };
  services: Array<{ title: string; description: string; price: string; duration: string; targetId: string }>;
  serviceCategories: ServiceCategory[];
  packages: Array<{
    title: string;
    subtitle: string;
    recommended?: boolean;
    badge?: string;
    items: string[];
    duration: string;
    price?: string;
    prices?: number[];
    currency: string;
  }>;
  reviews: Array<{ name: string; location: string; vehicle: string; service: string; text: string; rating: number }>;
  faqs: Array<{ q: string; a: string }>;
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: "Autocentar 3A",
  logo: "/logo.jpg",
  slug: "autocentar-3a",
  tagline: "Vrhunsko pranje i nega vašeg vozila u Beogradu.",
  shortDescription: "Posvećeni svakom detalju kako bi vaš automobil uvek izgledao besprekorno.",
  longDescription: "Smešten na Novom Beogradu, Autocentar 3A nudi kompletne usluge nege i održavanja vozila. Naš tim stručnjaka koristi najkvalitetnije proizvode kako bi vašem automobilu pružio sjaj kakav zaslužuje. Od standardnog pranja do dubinskog čišćenja i keramičke zaštite, svaki korak radimo sa maksimalnom pažnjom.",
  philosophy: {
    quote: "Kvalitet i profesionalizam na prvom mestu.",
    author: "Autocentar 3A Tim"
  },
  stats: [
    { label: 'Google Rating', value: '5.0' },
    { label: 'Zadovoljnih klijenata', value: '50+' },
    { label: 'Lokacija', value: 'Novi Beograd' },
    { label: 'Iskustvo', value: 'Profesionalno' },
  ],
  contact: {
    phones: ["064 0088588"],
    emails: [],
    locations: [
      {
        name: "Autocentar 3A - Novi Beograd",
        address: "Savski nasip 9a, Beograd 11070",
        mapUrl: "https://www.google.com/maps/place/AUTOCENTAR+3A/@44.8032647,20.41561,141m/data=!3m1!1e3!4m15!1m8!3m7!1s0x475a6f929e06da7b:0x376af2141c2a9179!2z0KHQsNCy0YHQutC4INC90LDRgdC40L8gOWEsINCR0LXQvtCz0YDQsNC0IDExMDcw!3b1!8m2!3d44.8033584!4d20.4154729!16s%2Fg%2F11jm8p_khv!3m5!1s0x475a6f000fc484cd:0xb6975103e40c19d1!8m2!3d44.8032547!4d20.4170089!16s%2Fg%2F11y7qwhfbt"
      },
      {
        name: "Autocentar 3A - Voždovac",
        address: "Kumodraška 100, Voždovac",
        mapUrl: "https://www.google.com/maps/place/Autoperionica+3A+Vo%C5%BEdovac/@44.7780471,20.4799601,17z/data=!3m1!4b1!4m6!3m5!1s0x475a71fc6554dc57:0xdd6a2f07914d996!8m2!3d44.7780471!4d20.4799601!16s%2Fg%2F11rb5mwx71"
      }
    ],
    workingHours: "Pon-Pet: 08:00 - 18:00, Sub: 08:00 - 14:00, Ned: Zatvoreno",
    social: {
      instagram: "https://www.instagram.com/autoperionica3a",
      facebook: "https://www.facebook.com/autocentar3a"
    }
  },
  services: [
    {
      title: 'Pranje Spolja',
      description: 'Detaljno spoljašnje pranje vozila.',
      price: 'od 800 RSD',
      duration: '30m',
      targetId: 'cat-pranje'
    },
    {
      title: 'Komplet Pranje',
      description: 'Unutrašnje i spoljašnje pranje vašeg vozila.',
      price: 'od 1400 RSD',
      duration: '1h',
      targetId: 'cat-pranje'
    },
    { 
      title: 'Premium Pranje', 
      description: 'Kompletan premium tretman pranja.',
      price: 'od 1700 RSD',
      duration: '1.5h',
      targetId: 'cat-pranje'
    }
  ],
  serviceCategories: [
    {
      id: "cat-pranje",
      title: "Usluge Pranja",
      services: [
        { 
          name: "Pranje Unutra", 
          prices: [800, 1000, 1500, 1000], 
          desc: "Detaljno čišćenje i usisavanje unutrašnjosti vozila.",
          longDesc: "Temeljno usisavanje, brisanje prašine, čišćenje staklenih površina iznutra i osvežavanje enterijera.",
          duration: "30-45m"
        },
        { 
          name: "Pranje Spolja", 
          prices: [800, 1000, 1500, 1000], 
          desc: "Temeljno spoljašnje pranje vašeg vozila.",
          longDesc: "Pranje karoserije, felni, guma i spoljašnjih stakala. Otklanjanje nečistoća sa površine vozila.",
          duration: "30-45m"
        },
        { 
          name: "Komplet Pranje", 
          prices: [1400, 1600, 2000, 1600], 
          desc: "Spoljašnje i unutrašnje pranje.",
          longDesc: "Kombinacija usluga unutrašnjeg i spoljašnjeg pranja. Za motocikle cena je 1000 RSD.",
          duration: "1h-1.5h"
        },
        { 
          name: "Premium Pranje", 
          prices: [1700, 2000, 2500, 2500], 
          desc: "Vrhunski tretman pranja.",
          longDesc: "Detaljno pranje spolja i unutra uz korišćenje premium proizvoda, voskiranje po potrebi i posebna pažnja posvećena detaljima.",
          duration: "1.5h-2h"
        }
      ]
    },
    {
      id: "cat-dodatno",
      title: "Dodatne Usluge",
      services: [
        { 
          name: "Praznje i mazanje kože", 
          price: "1000 RSD", 
          desc: "Nega kožnih sedišta.",
          longDesc: "Dubinsko čišćenje kožnih površina i nanošenje zaštitne kreme koja vraća elastičnost i sjaj koži.",
          duration: "1h"
        },
        { 
          name: "Odmašćivanje felni", 
          price: "300 RSD", 
          desc: "Specijalno čišćenje aluminijumskih felni.",
          longDesc: "Uklanjanje skorele prašine od kočnica i drugih tvrdokornih nečistoća sa felni specijalnim hemijskim sredstvima.",
          duration: "20m"
        },
        { 
          name: "Voskiranje", 
          price: "300 RSD", 
          desc: "Zaštita laka vašeg vozila.",
          longDesc: "Nanošenje zaštitnog sloja voska nakon pranja za dugotrajniji sjaj i zaštitu od vremenskih uslova.",
          duration: "20m"
        },
        { 
          name: "Pranje i premazivanje plastike", 
          price: "300 RSD", 
          desc: "Obnova plastičnih delova.",
          longDesc: "Čišćenje i premazivanje spoljašnjih plastičnih elemenata sredstvima koja im vraćaju originalnu boju i štite ih.",
          duration: "20m"
        },
        { 
          name: "Poliranje farova", 
          price: "2000 RSD", 
          desc: "Vraćanje bistrine mutnim farovima.",
          longDesc: "Uklanjanje žutila i ogrebotina sa plastičnih farova procesom vodenog brušenja i mašinskog poliranja (cena po faru).",
          duration: "1h"
        }
      ]
    }
  ],
  packages: [],
  reviews: [
    { 
      name: 'Stefan Filipovic', 
      location: 'Beograd', 
      vehicle: 'Personal car',
      service: 'Pranje',
      text: 'Svaka preporuka, sve detaljno oprano.', 
      rating: 5 
    },
    { 
      name: 'drvo projekat', 
      location: 'Beograd', 
      vehicle: 'Personal car',
      service: 'Premium Pranje',
      text: 'Svaka čast momci! Svaki put kada uzmem auto, shvatim koliko cenim kada neko zaista dobro radi svoj posao! Uvek čisto i profesionalno! Sve najbolje 💪🏻', 
      rating: 5 
    },
    { 
      name: 'igor maricic', 
      location: 'Beograd', 
      vehicle: 'Personal car',
      service: 'Komplet Pranje',
      text: '10+ za kompletnu uslugu pranja, momci koriste kvalitetne hemikalije za pranje koje vraćaju sjaj vozilu...', 
      rating: 5 
    },
    { 
      name: 'Anita P.', 
      location: 'Beograd', 
      vehicle: 'Personal car',
      service: 'Pranje',
      text: 'Veoma sam zadovoljna pristupom, profesionalnošću i pruženom uslugom. Sve preporuke.', 
      rating: 5 
    },
    { 
      name: 'Strahinja Jovančević', 
      location: 'Beograd', 
      vehicle: 'Personal car',
      service: 'Pranje',
      text: 'Uvek podržavam mlade preduzetnike koji profesionalno i pedantno rade svoj posao.', 
      rating: 5 
    }
  ],
  faqs: [
    {
      q: 'Da li je potrebno zakazivanje?',
      a: 'Preporučujemo zakazivanje putem telefona kako biste izbegli čekanje, ali primamo vozila i bez najave kada ima slobodnog mesta.',
    },
    {
      q: 'Gde se tačno nalazite?',
      a: 'Nalazimo se na Novom Beogradu, ulica Savski nasip 9a.',
    },
    {
      q: 'Koje su cene za motocikle?',
      a: 'Komplet pranje za motocikle iznosi 1000 RSD.',
    },
  ]
};
