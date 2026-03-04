/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, Star, MapPin, Award, 
  ShieldCheck, Leaf, Users, ArrowRight, ArrowUp,
  Bug, Trees, CloudSun, Scissors,
  ArrowUpRight, Globe, Zap, CheckCircle2,
  TrendingUp, Sparkles, Droplets, ArrowLeft,
  Calendar, User, Target, BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation } from 'react-router-dom';

// --- Data ---

const CASE_STUDIES = [
  { 
    id: 'oakville-revival',
    title: 'The Oakville Revival', 
    result: '95% Weed Reduction', 
    icon: TrendingUp, 
    image: 'https://picsum.photos/seed/lawn1/800/600',
    gradient: 'from-forest to-neon/20',
    description: 'A comprehensive restoration of a 2-acre estate that had been overrun by invasive weeds and soil compaction.',
    challenge: 'The property suffered from severe soil compaction and a massive infestation of crabgrass and broadleaf weeds. Previous treatments from other providers had failed to show results.',
    solution: 'We implemented a multi-stage soil aeration program combined with our proprietary nutrient-rich biologicals and targeted weed control. We also introduced a custom overseeding blend specifically designed for the micro-climate of Oakville.',
    outcome: 'Within one season, the lawn transitioned from 40% weed coverage to less than 5%. The grass density increased by 60%, creating a lush, self-sustaining ecosystem.',
    stats: [
      { label: 'Weed Reduction', value: '95%' },
      { label: 'Density Increase', value: '60%' },
      { label: 'Client Satisfaction', value: '100%' }
    ]
  },
  { 
    id: 'vaughan-estate',
    title: 'Vaughan Estate Care', 
    result: 'Deep Root Fortification', 
    icon: Sparkles, 
    image: 'https://picsum.photos/seed/lawn2/800/600',
    gradient: 'from-forest to-gold/20',
    description: 'Protecting and enhancing a luxury landscape through scientific root-zone management.',
    challenge: 'A high-end residential property in Vaughan was experiencing "patchy" growth and yellowing despite regular watering. The root systems were shallow and vulnerable to heat stress.',
    solution: 'Our team performed a deep-root liquid fertilization treatment and applied a specialized mycorrhizal inoculant to boost root development. We also adjusted the soil pH to unlock trapped nutrients.',
    outcome: 'The lawn developed a deep, resilient root system that required 30% less water while maintaining a vibrant emerald green color throughout the hottest months of summer.',
    stats: [
      { label: 'Water Savings', value: '30%' },
      { label: 'Root Depth', value: '+4 inches' },
      { label: 'Color Grade', value: 'A+' }
    ]
  },
  { 
    id: 'toronto-modern',
    title: 'Toronto Modern Lawn', 
    result: 'Zero-Patch Guarantee', 
    icon: Droplets, 
    image: 'https://picsum.photos/seed/lawn3/800/600',
    gradient: 'from-forest to-ink',
    description: 'Precision lawn engineering for a minimalist urban landscape in the heart of Toronto.',
    challenge: 'Small urban lot with significant shade from neighboring buildings and mature trees, leading to moss growth and bare patches.',
    solution: 'We utilized shade-tolerant fescue blends and a specialized moss-control program. We also installed a precision nutrient delivery system to ensure the grass received exactly what it needed despite the limited sunlight.',
    outcome: 'A perfectly uniform, patch-free lawn that complements the modern architecture of the home. The moss was completely eradicated and replaced with healthy, soft turf.',
    stats: [
      { label: 'Patch Recovery', value: '100%' },
      { label: 'Moss Reduction', value: '98%' },
      { label: 'Visual Uniformity', value: 'Perfect' }
    ]
  },
  { 
    id: 'mississauga-green',
    title: 'Mississauga Green', 
    result: 'Kid & Pet Safe Care', 
    icon: ShieldCheck, 
    image: 'https://picsum.photos/seed/lawn4/800/600',
    gradient: 'from-neon/10 to-forest',
    description: 'Creating a safe, chemical-conscious outdoor sanctuary for a young family.',
    challenge: 'The homeowners wanted a beautiful lawn but were concerned about the safety of traditional pesticides for their three young children and two dogs.',
    solution: 'We deployed our "Bio-Pure" program, which uses 100% organic-based fertilizers and biological pest controls. We focused on building soil health to naturally suppress weeds and pests.',
    outcome: 'A thick, healthy lawn that is completely safe for immediate use after treatment. The family now enjoys their backyard with total peace of mind.',
    stats: [
      { label: 'Organic Content', value: '100%' },
      { label: 'Safety Rating', value: 'Certified' },
      { label: 'Bio-Activity', value: '+200%' }
    ]
  }
];

const SERVICES_DATA = [
  { 
    id: 'lawn-care',
    title: 'Lawn Care Plans', 
    icon: Zap, 
    desc: 'Customized nutrients, weed & pest control. Choose from our Basic, Protector, or Fall Head Start packages.',
    gradient: 'from-forest to-neon/20',
    longDesc: 'Our lawn care plans are engineered to provide your turf with exactly what it needs at the right time. We don\'t believe in a one-size-fits-all approach. Instead, we analyze your soil, grass type, and local environmental factors to create a customized program that delivers a lush, healthy, and weed-free lawn.',
    benefits: [
      'Customized nutrient applications based on seasonal needs',
      'Professional-grade weed control for broadleaf and crabgrass',
      'Surface insect protection to prevent turf damage',
      'Core aeration to reduce soil compaction and improve root health',
      'Overseeding with high-quality, drought-resistant grass blends'
    ],
    process: [
      { step: '01', title: 'Soil Analysis', detail: 'We test your soil to determine nutrient deficiencies and pH levels.' },
      { step: '02', title: 'Custom Plan', detail: 'Based on results, we design a 5-7 visit program for the season.' },
      { step: '03', title: 'Precision Application', detail: 'Our technicians apply treatments using calibrated equipment.' },
      { step: '04', title: 'Ongoing Monitoring', detail: 'We track progress and adjust the plan as weather conditions change.' }
    ]
  },
  { 
    id: 'tree-shrub',
    title: 'Tree & Shrub Care', 
    icon: Trees, 
    desc: 'Proactive feeding and treatment of common insect & health issues to protect your landscape.',
    gradient: 'from-forest to-gold/20',
    longDesc: 'Your trees and shrubs are valuable assets that define your property\'s character. Our specialized care program protects these investments from pests, diseases, and environmental stress. We focus on deep-root feeding and proactive health management to ensure your landscape thrives for generations.',
    benefits: [
      'Deep-root fertilization for optimal growth and color',
      'Dormant oil treatments to control overwintering insects',
      'Targeted insect and disease management',
      'Anti-desiccant applications for winter protection',
      'Professional health assessments by certified specialists'
    ],
    process: [
      { step: '01', title: 'Landscape Audit', detail: 'We identify every species and assess their current health status.' },
      { step: '02', title: 'Health Program', detail: 'A customized schedule of feeding and protection is created.' },
      { step: '03', title: 'Seasonal Care', detail: 'Treatments are applied at critical biological windows.' },
      { step: '04', title: 'Expert Advice', detail: 'We provide pruning and watering guidance for homeowners.' }
    ]
  },
  { 
    id: 'mosquito-tick',
    title: 'Mosquito & Tick', 
    icon: ShieldCheck, 
    desc: 'KID & PET SAFE spraying services to protect your family from West-Nile and Lyme Disease.',
    gradient: 'from-forest to-ink',
    longDesc: 'Enjoy your backyard again without the nuisance and danger of biting insects. Our mosquito and tick control program uses high-quality, family-safe products that effectively reduce populations while protecting beneficial pollinators. We target breeding grounds and resting areas to create a protective barrier around your outdoor living space.',
    benefits: [
      'Significant reduction in mosquito and tick populations',
      'Protection against West Nile Virus and Lyme Disease',
      'Kid and pet safe applications with minimal wait time',
      'Barrier protection that lasts for weeks',
      'Special event sprays available for outdoor gatherings'
    ],
    process: [
      { step: '01', title: 'Site Inspection', detail: 'We identify standing water and high-risk breeding areas.' },
      { step: '02', title: 'Source Reduction', detail: 'We advise on eliminating habitat for pests.' },
      { step: '03', title: 'Barrier Spray', detail: 'A fine mist is applied to foliage and perimeter areas.' },
      { step: '04', title: 'Regular Cycles', detail: 'Applications every 21-28 days maintain the barrier.' }
    ]
  },
  { 
    id: 'christmas-lighting',
    title: 'Christmas Lighting', 
    icon: CloudSun, 
    desc: 'Full-service professional design, installation, and storage for a turn-key holiday experience.',
    gradient: 'from-neon/10 to-forest',
    longDesc: 'Take the stress out of the holidays with our professional Christmas lighting service. We handle everything from custom design and professional installation to timely removal and secure storage. Our commercial-grade LED lights are energy-efficient and custom-fit to your home for a clean, professional look that will make your property shine.',
    benefits: [
      'Custom design tailored to your home\'s architecture',
      'Professional, safe installation by trained technicians',
      'Commercial-grade, energy-efficient LED lighting',
      'Proactive maintenance throughout the holiday season',
      'Hassle-free removal and secure off-season storage'
    ],
    process: [
      { step: '01', title: 'Design Consult', detail: 'We create a custom lighting plan based on your vision.' },
      { step: '02', title: 'Pro Installation', detail: 'Lights are custom-cut and safely installed on your home.' },
      { step: '03', title: 'Season Support', detail: 'If a bulb goes out, we fix it within 48 hours.' },
      { step: '04', title: 'Removal & Store', detail: 'We carefully remove and store your lights for next year.' }
    ]
  },
  { 
    id: 'lawn-repair',
    title: 'Lawn Repair', 
    icon: Scissors, 
    desc: 'Hydroseeding, aeration, and overseeding to revitalize and restore your turf.',
    gradient: 'from-gold/10 to-forest',
    longDesc: 'Is your lawn looking tired, thin, or patchy? Our lawn repair services use advanced techniques like hydroseeding and core aeration to breathe new life into your turf. We specialize in soil restoration and the introduction of superior grass varieties that are better equipped to handle the challenges of the GTA climate.',
    benefits: [
      'Complete restoration of bare or thinning areas',
      'Improved soil structure through core aeration',
      'Introduction of superior, disease-resistant grass types',
      'Faster results with professional hydroseeding',
      'Long-term health through improved root-zone environment'
    ],
    process: [
      { step: '01', title: 'Damage Assessment', detail: 'We determine the root cause of lawn failure.' },
      { step: '02', title: 'Soil Prep', detail: 'We aerate or top-dress to create the ideal seed bed.' },
      { step: '03', title: 'Seeding', detail: 'High-quality seed is applied using precision methods.' },
      { step: '04', title: 'Aftercare Plan', detail: 'We provide a detailed watering and mowing schedule.' }
    ]
  },
  { 
    id: 'pest-control',
    title: 'Pest Control', 
    icon: Bug, 
    desc: 'Perimeter protection against ants, spiders, and earwigs around your home.',
    gradient: 'from-ink to-forest',
    longDesc: 'Keep unwanted guests out of your home with our perimeter pest control service. We create an invisible shield around your foundation that stops ants, spiders, earwigs, and other common pests before they ever get inside. Our treatments are environmentally conscious and focused on the exterior, meaning no chemicals inside your living space.',
    benefits: [
      'Effective barrier against common household pests',
      'Reduced need for indoor chemical treatments',
      'Protection against foundation-invading insects',
      'Environmentally responsible application methods',
      'Peace of mind for your family and pets'
    ],
    process: [
      { step: '01', title: 'Perimeter Audit', detail: 'We identify entry points and pest pressure zones.' },
      { step: '02', title: 'Barrier Setup', detail: 'A protective treatment is applied to the foundation.' },
      { step: '03', title: 'Entry Point Care', detail: 'We treat around windows, doors, and utility lines.' },
      { step: '04', title: 'Quarterly Shield', detail: 'Regular visits maintain the perimeter integrity.' }
    ]
  }
];

// --- Shared Components ---

const Button = ({ children, variant = 'primary', className = '', ...props }: any) => {
  const variants: any = {
    primary: 'bg-forest text-paper hover:bg-ink shadow-lg hover:shadow-forest/20',
    outline: 'border-2 border-forest text-forest hover:bg-forest hover:text-paper',
    neon: 'bg-neon text-ink hover:bg-forest hover:text-paper shadow-lg hover:shadow-neon/20',
    ghost: 'text-forest hover:bg-forest/5',
    gold: 'bg-gold text-paper hover:bg-ink shadow-lg hover:shadow-gold/20'
  };

  return (
    <button 
      className={`px-10 py-5 rounded-full font-display font-bold transition-all duration-500 flex items-center justify-center gap-3 active:scale-95 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const SectionHeader = ({ tag, title, description, dark = false, center = false }: any) => (
  <div className={`mb-24 ${center ? 'text-center flex flex-col items-center' : ''}`}>
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-8 text-[10px] font-mono uppercase tracking-[0.3em] font-bold ${dark ? 'border-paper/20 text-neon' : 'border-forest/20 text-forest'}`}
    >
      <div className={`w-1.5 h-1.5 rounded-full ${dark ? 'bg-neon' : 'bg-forest'}`} />
      {tag}
    </motion.div>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={`text-6xl md:text-8xl font-display font-bold mb-10 leading-[0.85] tracking-tighter ${dark ? 'text-paper' : 'text-ink'}`}
    >
      {title}
    </motion.h2>
    {description && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className={`text-2xl max-w-3xl leading-relaxed ${dark ? 'text-paper/60' : 'text-ink/60'}`}
      >
        {description}
      </motion.p>
    )}
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navLinks = [
    { name: 'Services', href: isHome ? '#services' : '/#services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Reviews', href: isHome ? '#reviews' : '/#reviews' },
    { name: 'Areas', href: isHome ? '#areas' : '/#areas' },
  ];

  const estimateHref = '/gallery';

  return (
    <nav className="fixed w-full z-50 bg-paper py-6 border-b border-ink/5 shadow-sm">
      <div className="max-w-[1440px] mx-auto px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-forest rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
            <Leaf className="text-neon" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-2xl tracking-tighter leading-none">LAWNSAVERS</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest/60 font-bold">Plant Health Care</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="font-display text-sm font-bold uppercase tracking-widest hover:text-neon transition-colors">
              {link.name}
            </a>
          ))}
          <Link to="/#estimate">
            <Button variant="primary" className="py-3 px-8 text-xs uppercase tracking-widest">Get Estimate</Button>
          </Link>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-forest">
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-paper border-b border-ink/5 p-8 lg:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-4xl font-display font-bold tracking-tighter">
                  {link.name}
                </a>
              ))}
              <Link to="/#estimate" onClick={() => setIsOpen(false)}>
                <Button variant="primary" className="w-full text-lg">Get Estimate</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex flex-col lg:flex-row pt-24 overflow-hidden">
    {/* Left Content */}
    <div className="flex-1 bg-ink flex items-center px-8 lg:px-24 py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10 -z-10" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-forest/20 rounded-full blur-[120px]" />
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl relative z-10"
      >
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-neon/10 border border-neon/20 mb-12">
          <CheckCircle2 className="text-neon" size={16} />
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-neon font-bold">
            Toronto's Premier Lawn Engineering
          </span>
        </div>

        <h1 className="text-7xl md:text-[120px] font-display font-bold leading-[0.82] tracking-tighter mb-12 text-paper">
          WE <span className="text-neon italic">LOVE</span> <br />
          LIVE & <br />
          BREATHE.
        </h1>

        <p className="text-2xl text-paper/60 mb-16 leading-relaxed max-w-xl">
          Since 1989, we've been the GTA's trusted partners in horticultural excellence. 100% Canadian family owned and operated.
        </p>

        <div className="flex flex-wrap gap-6">
          <Link to="/gallery">
            <Button variant="neon" className="group px-12 py-6 text-xl">
              Free Estimate <ArrowUpRight size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/gallery">
            <Button variant="outline" className="px-12 py-6 text-xl !text-paper !border-paper/20 hover:!bg-paper/10">
              Our Methods
            </Button>
          </Link>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-3 gap-16 border-t border-paper/10 pt-16">
          <div className="flex flex-col gap-3">
            <div className="text-5xl font-display font-bold text-neon">35+</div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-paper/40 font-bold">Years of Excellence</div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="text-5xl font-display font-bold text-neon">1,750</div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-paper/40 font-bold">5-Star Reviews</div>
          </div>
          <div className="hidden md:flex flex-col gap-3">
            <div className="text-5xl font-display font-bold text-neon">17X</div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-paper/40 font-bold">HomeStars Best</div>
          </div>
        </div>
      </motion.div>
    </div>

    {/* Right Visual (No Images, CSS Gradients Only) */}
    <div className="lg:w-[42%] relative min-h-[600px] lg:min-h-screen bg-forest overflow-hidden">
      {/* Deep Green Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest to-green-900" />
      
      {/* Abstract Lawn Pattern (CSS Only) */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(#4ADE80_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-transparent" />
      </div>

      {/* Dynamic Floating Elements */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon/10 rounded-full blur-[80px]" 
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/10 rounded-full blur-[100px]" 
      />
      
      <div className="absolute inset-0 flex items-center justify-center p-12">
        <div className="relative w-full max-w-md">
          <div className="absolute -inset-4 bg-neon/10 blur-2xl rounded-[40px]" />
          <div className="relative bg-ink/80 backdrop-blur-2xl p-12 rounded-[40px] border border-paper/10 text-paper shadow-2xl">
            <div className="flex text-gold mb-8 gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <p className="font-display font-bold text-3xl mb-8 leading-tight">
              "The transformation was absolute. Our lawn went from patchy to a deep, vibrant green in just one season."
            </p>
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon to-forest flex items-center justify-center font-mono text-ink font-bold text-lg">
                RM
              </div>
              <div>
                <p className="font-display font-bold text-lg">Robert M.</p>
                <p className="text-[10px] font-mono uppercase tracking-widest text-paper/40 font-bold">Vaughan, Ontario</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Marquee = () => (
  <div className="bg-forest py-12 border-y border-paper/10 overflow-hidden relative">
    <div className="absolute inset-0 bg-grid opacity-5" />
    <div className="flex whitespace-nowrap animate-marquee relative z-10">
      {[...Array(2)].map((_, i) => (
        <div key={i} className="flex items-center gap-24 px-12">
          {[
            'CONSUMER CHOICE 12-YEAR WINNER', 
            'HOMESTARS 17-TIME BEST OF THE BEST', 
            'TOP CHOICE 8-YEAR WINNER', 
            '100% CANADIAN FAMILY OWNED', 
            'ESTABLISHED 1989'
          ].map(text => (
            <div key={text} className="flex items-center gap-6">
              <Award className="text-gold" size={24} />
              <span className="text-paper font-display font-bold text-2xl tracking-widest">{text}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const Services = () => {
  return (
    <section id="services" className="py-32 bg-paper relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-forest/5 -skew-x-12 translate-x-1/2 -z-0" />
      <div className="max-w-[1440px] mx-auto px-8 relative z-10">
        <SectionHeader 
          tag="Our Expertise" 
          title="Engineered for Excellence" 
          description="We combine horticultural science with local expertise to deliver results that national chains simply cannot match."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES_DATA.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link 
                to={`/service/${s.id}`}
                className="group block bg-paper border border-ink/5 rounded-[48px] p-12 hover:shadow-2xl hover:shadow-forest/5 transition-all duration-700 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none`} />
                
                <div className="w-20 h-20 bg-forest/5 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-forest group-hover:rotate-6 transition-all duration-500">
                  <s.icon className="text-forest group-hover:text-neon transition-colors duration-500" size={36} />
                </div>
                
                <h3 className="text-4xl font-display font-bold mb-6 group-hover:translate-x-2 transition-transform duration-500">{s.title}</h3>
                <p className="text-xl text-ink/60 mb-12 leading-relaxed">{s.desc}</p>
                
                <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] font-bold text-forest group-hover:text-neon transition-colors">
                  Explore Plan <ArrowRight size={16} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Difference = () => (
  <section id="difference" className="py-32 bg-forest text-paper overflow-hidden relative">
    <div className="absolute inset-0 bg-grid opacity-5" />
    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-neon/10 to-transparent -skew-x-12 translate-x-1/4" />
    
    <div className="max-w-[1440px] mx-auto px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-32 items-center">
        <div>
          <SectionHeader 
            tag="The Edge" 
            title="The LawnSavers Difference" 
            dark 
          />
          
          <div className="space-y-16">
            {[
              { title: 'Customer Success Guides', desc: 'Our experts listen to your challenges and devise a plan with your participation to grow a lawn you can be proud of.' },
              { title: 'No-Risk Guarantee', desc: 'We guarantee visibly fewer weeds year after year. If your lawn isn\'t thriving, we haven\'t finished our job.' },
              { title: 'Licensed Technicians', desc: 'All treatments are applied by licensed professionals using sustainable fertilizing and proven weed control methods.' }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex gap-10"
              >
                <div className="text-neon font-display text-4xl font-bold opacity-40">0{i+1}</div>
                <div>
                  <h4 className="text-3xl font-display font-bold mb-4">{item.title}</h4>
                  <p className="text-xl text-paper/60 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-[64px] overflow-hidden border border-paper/10 relative group bg-gradient-to-br from-forest via-forest to-green-900">
            <div className="absolute inset-0 bg-grid opacity-10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-64 h-64 bg-neon/20 rounded-full blur-[80px]" 
              />
            </div>
            <div className="absolute inset-12 border border-paper/10 rounded-[48px] flex flex-col items-center justify-center text-center p-12 backdrop-blur-sm bg-ink/20">
              <Award className="text-gold mb-8" size={80} />
              <h5 className="text-4xl font-display font-bold mb-4 text-paper">Best of the Best</h5>
              <p className="text-paper/60 font-mono text-xs uppercase tracking-widest">17-Time HomeStars Winner</p>
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-neon rounded-full blur-[100px] opacity-20" />
        </div>
      </div>
    </div>
  </section>
);

const Reviews = () => (
  <section id="reviews" className="py-32 bg-paper">
    <div className="max-w-[1440px] mx-auto px-8">
      <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
        <SectionHeader 
          tag="Testimonials" 
          title="The Standard of Trust" 
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-8 bg-forest text-paper p-10 rounded-[48px] shadow-2xl shadow-forest/20"
        >
          <div className="text-7xl font-display font-bold text-neon">4.8</div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] leading-relaxed font-bold">
            Average Rating <br /> On Google Reviews <br /> <span className="text-gold">1,750+ Verified</span>
          </div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {[
          { name: 'Fiona A.', text: 'We thought we had lost our lawn after a chinch bug infestation. LawnSavers expertly dealt with it and our lawn is looking better than ever.' },
          { name: 'David L.', text: 'Great prices, great staff and lush green grass! You can\'t go wrong with LawnSavers. My lawn has never looked better.' },
          { name: 'Michael R.', text: 'Professional, punctual, and effective. The mosquito control actually works and we can finally use our deck in the evenings.' }
        ].map((r, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-16 border border-ink/5 rounded-[64px] hover:border-forest hover:shadow-2xl hover:shadow-forest/5 transition-all duration-500 bg-paper"
          >
            <div className="flex text-gold mb-10 gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
            </div>
            <p className="text-2xl font-display font-medium mb-12 leading-relaxed">"{r.text}"</p>
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-forest/5 rounded-2xl flex items-center justify-center font-display font-bold text-forest">
                {r.name[0]}
              </div>
              <span className="font-display font-bold text-lg">{r.name}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Gallery = () => {
  return (
    <section id="gallery" className="py-32 bg-ink overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 mb-24">
        <SectionHeader 
          tag="Case Studies" 
          title="Transformation Stories" 
          description="We don't just maintain lawns; we engineer them. See the impact of our scientific approach."
          dark
        />
      </div>
      
      <div className="relative">
        <div className="flex gap-8 px-8 overflow-x-auto pb-12 no-scrollbar scroll-smooth snap-x snap-mandatory">
          {CASE_STUDIES.map((item, i) => (
            <Link 
              key={i}
              to={`/case-study/${item.id}`}
              className="min-w-[320px] md:min-w-[450px] h-[550px] rounded-[48px] overflow-hidden border border-paper/10 relative group bg-ink snap-center block"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                <div className="w-20 h-20 bg-paper/10 rounded-3xl flex items-center justify-center mb-8 backdrop-blur-md">
                  <item.icon className="text-neon" size={40} />
                </div>
                <h4 className="text-3xl font-display font-bold text-paper mb-4">{item.title}</h4>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon text-ink font-mono text-xs font-bold uppercase tracking-widest">
                  {item.result}
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                <div className="font-display font-bold text-2xl text-paper flex items-center gap-3">
                  View Case Study <ArrowRight size={24} />
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Gradient Overlays for smooth edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ink to-transparent z-10 pointer-events-none" />
      </div>

      <div className="mt-24 flex justify-center px-8">
        <Link to="/gallery">
          <Button variant="neon" className="px-16 py-8 text-2xl group">
            View All Projects <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Button>
        </Link>
      </div>
    </section>
  );
};

const Estimate = () => (
  <section id="estimate" className="py-32 bg-ink text-paper relative overflow-hidden">
    {/* CSS Gradient Background instead of Image */}
    <div className="absolute inset-0 bg-gradient-to-br from-ink via-forest/20 to-ink opacity-50" />
    <div className="absolute inset-0 bg-grid opacity-10" />
    <div className="absolute -bottom-48 -right-48 w-[600px] h-[600px] bg-forest/20 rounded-full blur-[150px]" />
    
    <div className="max-w-[1440px] mx-auto px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-32">
        <div>
          <SectionHeader 
            tag="Contact" 
            title="Start Your Transformation" 
            dark 
          />
          <p className="text-2xl text-paper/60 mb-16 leading-relaxed">
            Join the thousands of GTA homeowners who have made their lawn the envy of the street. Our experts respond within 24 hours.
          </p>
          
          <div className="space-y-12">
            <div className="flex items-center gap-8 group">
              <div className="w-16 h-16 bg-paper/5 rounded-3xl flex items-center justify-center group-hover:bg-neon transition-colors duration-500">
                <Phone className="text-neon group-hover:text-ink" size={28} />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-paper/40 font-bold mb-1">Call Us Directly</div>
                <div className="text-3xl font-display font-bold">1-888-503-5296</div>
              </div>
            </div>
            <div className="flex items-center gap-8 group">
              <div className="w-16 h-16 bg-paper/5 rounded-3xl flex items-center justify-center group-hover:bg-neon transition-colors duration-500">
                <Globe className="text-neon group-hover:text-ink" size={28} />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-paper/40 font-bold mb-1">Service Areas</div>
                <div className="text-3xl font-display font-bold">Greater Toronto Area</div>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-paper p-16 rounded-[64px] text-ink shadow-2xl"
        >
          <form className="space-y-10">
            <div className="grid sm:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/40 font-bold">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b-2 border-ink/10 py-5 focus:border-forest outline-none transition-colors text-lg font-display font-medium" placeholder="John Doe" />
              </div>
              <div className="space-y-3">
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/40 font-bold">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b-2 border-ink/10 py-5 focus:border-forest outline-none transition-colors text-lg font-display font-medium" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-3">
              <label className="font-mono text-[10px] uppercase tracking-widest text-ink/40 font-bold">Service Address</label>
              <input type="text" className="w-full bg-transparent border-b-2 border-ink/10 py-5 focus:border-forest outline-none transition-colors text-lg font-display font-medium" placeholder="123 Maple St, Toronto" />
            </div>
            <div className="space-y-3">
              <label className="font-mono text-[10px] uppercase tracking-widest text-ink/40 font-bold">Tell us about your lawn</label>
              <textarea className="w-full bg-transparent border-b-2 border-ink/10 py-5 focus:border-forest outline-none transition-colors h-32 resize-none text-lg font-display font-medium" placeholder="Weed issues, brown patches, etc." />
            </div>
            <Button variant="primary" className="w-full py-8 text-2xl">Get My Free Estimate</Button>
            <p className="text-center text-[10px] font-mono uppercase tracking-widest text-ink/40 font-bold">No obligation. Risk-free consultation.</p>
          </form>
        </motion.div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-32 bg-paper border-t border-ink/5">
    <div className="max-w-[1440px] mx-auto px-8">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-32 mb-32">
        <div className="max-w-md">
          <Link to="/" className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-forest rounded-xl flex items-center justify-center">
              <Leaf className="text-neon" size={24} />
            </div>
            <span className="font-display font-bold text-3xl tracking-tighter">LAWNSAVERS</span>
          </Link>
          <p className="text-xl text-ink/60 leading-relaxed mb-10">
            Leading the way in plant health care and horticultural engineering since 1989. 100% Canadian family owned and operated.
          </p>
          <div className="flex gap-6">
            <div className="w-12 h-12 bg-forest/5 rounded-xl flex items-center justify-center hover:bg-neon transition-colors cursor-pointer">
              <Globe size={20} className="text-forest" />
            </div>
            <div className="w-12 h-12 bg-forest/5 rounded-xl flex items-center justify-center hover:bg-neon transition-colors cursor-pointer">
              <Phone size={20} className="text-forest" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-16 lg:gap-24">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/40 mb-10 font-bold">Services</div>
            <ul className="space-y-6 font-display font-bold text-lg">
              <li><Link to="/service/lawn-care" className="hover:text-neon transition-colors">Lawn Care Plans</Link></li>
              <li><Link to="/service/tree-shrub" className="hover:text-neon transition-colors">Tree & Shrub Care</Link></li>
              <li><Link to="/service/mosquito-tick" className="hover:text-neon transition-colors">Mosquito & Tick</Link></li>
              <li><Link to="/service/christmas-lighting" className="hover:text-neon transition-colors">Christmas Lights</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/40 mb-10 font-bold">Areas</div>
            <ul className="space-y-6 font-display font-bold text-lg">
              <li><Link to="/gallery" className="hover:text-neon transition-colors">Toronto & GTA</Link></li>
              <li><Link to="/gallery" className="hover:text-neon transition-colors">Vaughan & Maple</Link></li>
              <li><Link to="/gallery" className="hover:text-neon transition-colors">Oakville & Milton</Link></li>
              <li><Link to="/gallery" className="hover:text-neon transition-colors">Markham & Ajax</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/40 mb-10 font-bold">Company</div>
            <ul className="space-y-6 font-display font-bold text-lg">
              <li><a href="#" className="hover:text-neon transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Contact</a></li>
            </ul>
          </div>
          <div className="hidden sm:block">
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/40 mb-10 font-bold">Legal</div>
            <ul className="space-y-6 font-display font-bold text-lg">
              <li><a href="#" className="hover:text-neon transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Guarantee</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="pt-12 border-t border-ink/5 flex flex-col sm:flex-row justify-between items-center gap-8">
        <div className="font-mono text-[10px] text-ink/40 uppercase tracking-widest font-bold">
          © 2026 LawnSavers Plant Health Care Inc. All Rights Reserved.
        </div>
        <div className="flex gap-12">
          <div className="flex items-center gap-2">
            <Award className="text-gold" size={16} />
            <span className="font-mono text-[10px] text-ink/40 uppercase tracking-widest font-bold">Consumer Choice Winner</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-neon" size={16} />
            <span className="font-mono text-[10px] text-ink/40 uppercase tracking-widest font-bold">HomeStars Best</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

const CaseStudyPage = () => {
  const { id } = useParams();
  const study = CASE_STUDIES.find(s => s.id === id);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  if (!study) return <div>Case Study not found</div>;

  return (
    <div className="bg-paper min-h-screen pt-32 pb-32">
      <div className="max-w-[1440px] mx-auto px-8">
        <Link to="/" className="inline-flex items-center gap-3 text-forest font-display font-bold text-lg mb-12 hover:text-ink transition-colors group">
          <ArrowLeft className="group-hover:-translate-x-2 transition-transform" /> Back to Home
        </Link>

        <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-forest font-bold mb-6">Case Study</div>
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-8 leading-[0.9]">
              {study.title}
            </h1>
            <p className="text-2xl text-ink/60 leading-relaxed mb-12">
              {study.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-6 py-3 rounded-full bg-forest text-paper font-display font-bold">
                {study.result}
              </div>
              <div className="px-6 py-3 rounded-full border-2 border-forest text-forest font-display font-bold">
                GTA Region
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square rounded-[64px] relative overflow-hidden flex items-center justify-center shadow-2xl"
          >
            <img 
              src={study.image} 
              alt={study.title} 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-32">
          {study.stats.map((stat, i) => (
            <div key={i} className="p-12 rounded-[48px] bg-forest/5 border border-forest/10">
              <div className="text-5xl font-display font-bold text-forest mb-2">{stat.value}</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink/40 font-bold">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-24">
          <div className="lg:col-span-2 space-y-24">
            <section>
              <h2 className="text-4xl font-display font-bold mb-8 flex items-center gap-4">
                <Target className="text-neon" /> The Challenge
              </h2>
              <p className="text-xl text-ink/70 leading-relaxed">
                {study.challenge}
              </p>
            </section>

            <section>
              <h2 className="text-4xl font-display font-bold mb-8 flex items-center gap-4">
                <Zap className="text-neon" /> Our Solution
              </h2>
              <p className="text-xl text-ink/70 leading-relaxed">
                {study.solution}
              </p>
            </section>

            <section>
              <h2 className="text-4xl font-display font-bold mb-8 flex items-center gap-4">
                <BarChart3 className="text-neon" /> The Outcome
              </h2>
              <p className="text-xl text-ink/70 leading-relaxed">
                {study.outcome}
              </p>
            </section>
          </div>

          <div className="space-y-12">
            <div className="p-12 rounded-[48px] bg-ink text-paper relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-display font-bold mb-6">Ready for your own transformation?</h3>
                <p className="text-paper/60 mb-8">Get a free scientific analysis of your lawn today.</p>
                <Link to="/gallery">
                  <Button variant="neon" className="w-full">Get Estimate</Button>
                </Link>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-forest/20 rounded-full blur-3xl" />
            </div>

            <div className="space-y-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink/40 font-bold">Services Used</div>
              <div className="flex flex-wrap gap-3">
                {['Lawn Care', 'Soil Analysis', 'Aeration', 'Overseeding'].map(s => (
                  <span key={s} className="px-4 py-2 rounded-xl bg-forest/5 text-forest font-display font-bold text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HomePage = () => (
  <>
    <Hero />
    <Marquee />
    <Services />
    <Difference />
    <Gallery />
    <Reviews />
    <Estimate />
  </>
);

const GalleryPage = () => {
  return (
    <div className="pt-32 pb-32 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-8">
        <SectionHeader 
          tag="Full Gallery" 
          title="The LawnSavers Difference" 
          description="High-resolution evidence of our horticultural engineering. Every project is a testament to our 35-year legacy."
        />

        <div className="grid md:grid-cols-2 gap-12">
          {CASE_STUDIES.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link to={`/case-study/${item.id}`} className="block relative aspect-video rounded-[48px] overflow-hidden mb-8">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <div className="px-4 py-2 bg-neon text-ink rounded-full font-mono text-[10px] font-bold uppercase tracking-widest">
                    {item.result}
                  </div>
                </div>
              </Link>
              <h3 className="text-4xl font-display font-bold mb-4">{item.title}</h3>
              <p className="text-xl text-ink/60 mb-8 max-w-xl">{studyDescriptions[item.id] || item.description}</p>
              <Link to={`/case-study/${item.id}`}>
                <Button variant="outline" className="px-8 py-3 text-sm">View Full Analysis</Button>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 p-16 rounded-[64px] bg-forest text-paper relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-6xl font-display font-bold mb-8 tracking-tighter">Start Your Own <span className="text-neon italic">Success Story.</span></h2>
            <p className="text-2xl text-paper/60 mb-12">Join over 100,000 satisfied GTA homeowners who trust LawnSavers for their plant health care.</p>
            <Link to="/#estimate">
              <Button variant="neon" className="px-12 py-6 text-xl">Book Free Analysis</Button>
            </Link>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-neon/10 blur-[120px]" />
        </div>
      </div>
    </div>
  );
};

const studyDescriptions: any = {
  'oakville-revival': 'A masterclass in soil restoration and weed eradication for a heritage estate.',
  'vaughan-estate': 'Liquid fertilization and root-zone management for a luxury residence.',
  'toronto-modern': 'Shade-tolerant turf engineering for a contemporary urban home.',
  'mississauga-green': '100% organic-based care for a safe and healthy family environment.'
};

const ServicePage = () => {
  const { id } = useParams();
  const service = SERVICES_DATA.find(s => s.id === id);

  if (!service) return <div className="pt-32 text-center">Service not found</div>;

  return (
    <div className="pt-32 pb-32 bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-forest font-mono text-xs uppercase tracking-widest font-bold mb-12 hover:gap-4 transition-all">
          <ArrowLeft size={16} /> Back to Services
        </Link>

        <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-forest/20 text-forest mb-8 text-[10px] font-mono uppercase tracking-[0.3em] font-bold`}>
              <div className="w-1.5 h-1.5 rounded-full bg-forest" />
              Service Detail
            </div>
            <h1 className="text-7xl md:text-9xl font-display font-bold mb-10 leading-[0.85] tracking-tighter text-ink">
              {service.title}
            </h1>
            <p className="text-2xl text-ink/60 leading-relaxed max-w-xl">
              {service.longDesc}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`aspect-square rounded-[64px] bg-gradient-to-br ${service.gradient} flex items-center justify-center relative overflow-hidden`}
          >
             <div className="absolute inset-0 bg-grid opacity-20" />
             <service.icon size={160} className="text-forest relative z-10" />
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-24 mb-32">
          <div>
            <h2 className="text-4xl font-display font-bold mb-12">Key Benefits</h2>
            <div className="space-y-6">
              {service.benefits.map((benefit, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-6 p-8 rounded-3xl bg-forest/5 border border-forest/10"
                >
                  <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="text-neon" size={16} />
                  </div>
                  <p className="text-lg font-display font-medium text-ink/80">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-display font-bold mb-12">Our Process</h2>
            <div className="space-y-8">
              {service.process.map((p, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-8 group"
                >
                  <div className="text-4xl font-display font-bold text-forest/20 group-hover:text-neon transition-colors">
                    {p.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">{p.title}</h3>
                    <p className="text-ink/60 leading-relaxed">{p.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-ink rounded-[64px] p-16 text-paper relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-5xl font-display font-bold mb-8">Ready to get started?</h2>
            <p className="text-xl text-paper/60 mb-12">
              Our experts are ready to design a custom program for your property. Get your free analysis today.
            </p>
            <Link to="/#estimate">
              <Button variant="neon" className="px-12 py-6 text-lg">Get Free Estimate</Button>
            </Link>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-forest/20 -skew-x-12 translate-x-1/4" />
        </div>
      </div>
    </div>
  );
};

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-forest text-neon rounded-full shadow-2xl flex items-center justify-center hover:bg-ink hover:scale-110 transition-all active:scale-95 group"
        >
          <ArrowUp className="group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <ScrollToHash />
      <div className="selection:bg-neon selection:text-ink">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/case-study/:id" element={<CaseStudyPage />} />
          <Route path="/service/:id" element={<ServicePage />} />
        </Routes>
        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}

const ScrollToHash = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  return null;
};
