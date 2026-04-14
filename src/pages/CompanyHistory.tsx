import { motion } from 'motion/react';
import { 
  History, 
  Target, 
  Users, 
  Award, 
  ShieldCheck, 
  Building2, 
  TrendingUp, 
  Globe 
} from 'lucide-react';

const milestones = [
  { year: '2015', event: 'TenderWatch Founded with a vision for transparent procurement.' },
  { year: '2017', event: 'Won first major federal infrastructure tender (Value: $12M).' },
  { year: '2019', event: 'Expanded operations to 3 international regions.' },
  { year: '2021', event: 'Launched AI-driven Logic Engine for real-time tender analysis.' },
  { year: '2023', event: 'Achieved ISO 9001:2015 and ISO 27001 certifications.' },
];

const leadership = [
  { name: 'Dr. Elena Vance', role: 'Chief Executive Officer', photo: 'https://picsum.photos/seed/elena/200/200' },
  { name: 'Marcus Sterling', role: 'Director of Operations', photo: 'https://picsum.photos/seed/marcus/200/200' },
  { name: 'Sarah Jenkins', role: 'Head of AI Research', photo: 'https://picsum.photos/seed/sarah/200/200' },
];

const sectors = ['Construction', 'IT Infrastructure', 'Social Welfare', 'Healthcare', 'Renewable Energy'];

export default function CompanyHistory() {
  return (
    <div className="p-8 space-y-12 max-w-7xl mx-auto w-full">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest">
            <History size={14} />
            Since 2015
          </div>
          <h1 className="text-4xl font-black font-headline text-on-surface leading-tight">
            Building Credibility Through <br />
            <span className="text-primary">Excellence & Innovation</span>
          </h1>
          <p className="text-on-surface-variant leading-relaxed">
            TenderWatch was founded on the principle that procurement should be data-driven, transparent, and efficient. 
            Our mission is to empower organizations with the intelligence needed to win high-stakes tenders and deliver impactful projects.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="space-y-2">
              <h3 className="font-bold flex items-center gap-2 text-primary">
                <Target size={18} /> Our Vision
              </h3>
              <p className="text-sm text-on-surface-variant italic">"To be the global standard for procurement intelligence and project execution."</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold flex items-center gap-2 text-primary">
                <ShieldCheck size={18} /> Core Values
              </h3>
              <p className="text-sm text-on-surface-variant">Integrity, Precision, Innovation, and Client-Centricity.</p>
            </div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video"
        >
          <img src="https://picsum.photos/seed/office/800/450" alt="Company Office" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
        </motion.div>
      </section>

      {/* Milestones */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold font-headline text-on-surface">Milestones & Achievements</h2>
        <div className="relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-outline-variant/30">
          {milestones.map((m, i) => (
            <motion.div 
              key={m.year}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-12 pb-8 last:pb-0"
            >
              <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-white border-2 border-primary flex items-center justify-center z-10 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <span className="text-sm font-black text-primary font-mono">{m.year}</span>
              <p className="text-on-surface-variant font-medium mt-1">{m.event}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold font-headline text-on-surface">Leadership Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leadership.map((person, i) => (
            <motion.div 
              key={person.name}
              whileHover={{ y: -5 }}
              className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm text-center group"
            >
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 border-4 border-white shadow-lg group-hover:border-primary/20 transition-all">
                <img src={person.photo} alt={person.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h3 className="font-bold text-lg text-on-surface">{person.name}</h3>
              <p className="text-xs font-bold text-primary uppercase tracking-widest mt-1">{person.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Grid: Certs, Clients, Financials */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Certifications */}
        <div className="bg-surface-container-low p-6 rounded-2xl space-y-4">
          <h3 className="font-bold flex items-center gap-2 text-on-surface">
            <Award size={20} className="text-primary" /> Certifications
          </h3>
          <ul className="space-y-3">
            {['ISO 9001:2015 QMS', 'ISO 27001:2013 ISMS', 'Govt. Grade-A Contractor', 'MSME Registered'].map(c => (
              <li key={c} className="flex items-center gap-2 text-sm text-on-surface-variant">
                <ShieldCheck size={14} className="text-green-600" /> {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Financial Overview */}
        <div className="bg-surface-container-low p-6 rounded-2xl space-y-4">
          <h3 className="font-bold flex items-center gap-2 text-on-surface">
            <TrendingUp size={20} className="text-primary" /> Financial Overview
          </h3>
          <div className="space-y-4">
            {[
              { year: 'FY 2023', val: '$45.2M', growth: '+12%' },
              { year: 'FY 2022', val: '$40.1M', growth: '+15%' },
            ].map(f => (
              <div key={f.year} className="flex justify-between items-center p-3 bg-white rounded-xl shadow-xs">
                <span className="text-xs font-bold text-on-surface-variant">{f.year}</span>
                <span className="text-sm font-black text-primary">{f.val}</span>
                <span className="text-[10px] font-bold text-green-600">{f.growth}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sectors Served */}
        <div className="bg-surface-container-low p-6 rounded-2xl space-y-4">
          <h3 className="font-bold flex items-center gap-2 text-on-surface">
            <Globe size={20} className="text-primary" /> Sectors Served
          </h3>
          <div className="flex flex-wrap gap-2">
            {sectors.map(s => (
              <span key={s} className="px-3 py-1 bg-white rounded-full text-xs font-bold text-on-surface-variant border border-outline-variant/10">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
