import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, BookOpen, Shield, Heart, Landmark, HelpCircle, ArrowRight } from 'lucide-react';

interface LifeSimulatorProps {
  onExplore: () => void;
}

export default function LifeSimulator({ onExplore }: LifeSimulatorProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>('bench');

  const topics = [
    {
      id: 'bench',
      title: 'Segregated Public Spaces',
      label: 'The "Whites Only" Bench',
      germanText: 'Slegs Blankes',
      badge: 'Separate Amenities Act (1953)',
      icon: Eye,
      symbol: '🪑',
      fact: 'Everything in daily life was segregated by race.',
      desc: 'Benches, water fountains, buses, beaches, toilets, and ambulances were separate. Whites received the newest and cleanest facilities, while black South Africans got poor facilities or none at all. If a black citizen sat on a "Whites Only" bench, they faced fines, whip lashings, or weeks in prison.'
    },
    {
      id: 'passbook',
      title: 'The Humiliating "Dompas"',
      label: 'The Carry Pass Book',
      badge: 'Pass Laws Act (1952)',
      icon: Shield,
      symbol: '📕',
      fact: 'Black citizens had to carry passport documents everywhere.',
      desc: 'Known as the "Dompas" (dumb pass), this was a detailed identity document containing fingerprints, employment status, and official signatures. If a black South African was found outside their designated township without a valid work stamp, they were arrested immediately, separated from their families, and exiled to tribal lands.'
    },
    {
      id: 'education',
      title: 'The Bantu Education Trap',
      label: 'Segregated Classrooms',
      badge: 'Bantu Education Act (1953)',
      icon: BookOpen,
      symbol: '✏️',
      fact: 'Black pupils received only 1/10th of school funding compared to white students.',
      desc: 'The government designed separate schools to deliberately prevent black children from learning high-level science or maths. Prime Minister Hendrik Verwoerd claimed black children only needed to be trained as manual laborers. This cruel law led thousands of brave school pupils to protest in the 1976 Soweto Uprising.'
    },
    {
      id: 'removals',
      title: 'Forced Home Evictions',
      label: 'District Six Bulldosers',
      badge: 'Group Areas Act (1950)',
      icon: Landmark,
      symbol: '🚜',
      fact: 'Families were forcibly evicted so their homes could be demolished.',
      desc: 'If a thriving neighborhood was declared "Whites-Only," the military and police would surround it. Over 3.5 million citizens were driven out of their cozy historic houses at gunpoint, dumped onto empty sand flats outside the city, and forced to watch the government bulldose their family homes, heritage sites, and shops to rubble.'
    },
    {
      id: 'voteban',
      title: 'Ban on Political Voice',
      label: 'The Stripped Voting Ballots',
      badge: 'Representation of Natives Act',
      icon: Heart,
      symbol: '🗳️',
      fact: 'Over 80% of South Africa\'s population had zero vote in parliament.',
      desc: 'Only white citizens were permitted to elect the government. Crucial anti-apartheid political parties were outlawed, and leaders like Nelson Mandela were thrown into solitary confinement. Non-white people had no peaceful way to change the laws structure, which was why global trade boycotts became so critical to force the government\'s hand.'
    }
  ];

  const activeTopic = topics.find(t => t.id === selectedTopic) || topics[0];

  const handleTopicClick = (id: string) => {
    setSelectedTopic(id);
    onExplore();
  };

  return (
    <div id="life-simulator-root" className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm">
      <div className="mb-6">
        <span className="text-xs font-mono font-bold bg-sah-red/10 text-sah-red px-3 py-1 rounded-full border border-sah-red/20">
          DAILY EXPERIENCE UNDER APARTHEID
        </span>
        <h3 className="font-display font-bold text-3xl text-gray-800 mt-2">
          What was Life Like?
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Explore the reality of "Petty Apartheid" (segregated daily items) and "Grand Apartheid" (housing and voting blocks). Select an artifact to examine.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Mock street artifact selection board */}
        <div className="lg:col-span-5 flex flex-col gap-2.5">
          {topics.map((t) => {
            const isSelected = selectedTopic === t.id;
            return (
              <button
                key={t.id}
                onClick={() => handleTopicClick(t.id)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center gap-3.5 ${
                  isSelected
                    ? 'bg-sah-clay/10 border-sah-clay text-slate-800 shadow-sm font-semibold'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100/60'
                }`}
              >
                <div className={`text-2xl w-11 h-11 rounded-xl flex items-center justify-center ${isSelected ? 'bg-sah-clay text-white shadow' : 'bg-slate-200 text-slate-500'}`}>
                  {t.symbol}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-sah-clay font-mono tracking-wider uppercase font-bold text-[9px] truncate">
                    {t.badge}
                  </p>
                  <p className="font-display font-bold text-sm text-gray-800 mt-0.5 truncate">
                    {t.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Museum display case mockup */}
        <div className="lg:col-span-7 bg-slate-950 text-slate-100 rounded-3xl p-6 relative overflow-hidden border-4 border-slate-800 min-h-[380px] flex flex-col justify-between">
          {/* Glass glare effect */}
          <div className="absolute top-0 right-0 left-0 h-40 bg-gradient-to-b from-white/5 to-transparent pointer-events-none transform -skew-y-12" />

          <AnimatePresence mode="wait">
            {activeTopic && (
              <motion.div
                key={activeTopic.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Header info */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400 font-mono text-[10px] tracking-widest uppercase">
                      ⚠️ Restricted Activity
                    </span>
                  </div>
                  <span className="text-slate-500 font-mono text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                    {activeTopic.badge}
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  {/* Huge visual emoji block simulating the physical sign or artifact */}
                  <div className="hidden sm:flex flex-col items-center justify-center min-w-[90px] h-[90px] rounded-2xl bg-slate-900 border border-slate-800 text-4xl">
                    {activeTopic.symbol}
                    {activeTopic.id === 'bench' && (
                      <span className="text-[7px] font-mono font-bold text-red-500 px-1 py-0.5 bg-red-950 border border-red-900 rounded mt-2.5">WHITES ONLY</span>
                    )}
                    {activeTopic.id === 'passbook' && (
                      <span className="text-[7px] font-mono font-bold text-amber-500 px-1 py-0.5 bg-amber-950 border border-amber-900 rounded mt-2.5">DOMPAS</span>
                    )}
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-2xl text-white">
                      {activeTopic.title}
                    </h4>
                    <p className="text-xs text-amber-300 font-mono mt-0.5">
                      {activeTopic.label}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-3">
                  <p className="text-xs text-orange-200/90 italic flex items-start gap-1">
                    <span className="text-sm">🎯</span>
                    <span><strong>Fact Check:</strong> &ldquo;{activeTopic.fact}&rdquo;</span>
                  </p>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {activeTopic.desc}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Exhibition Card Footer */}
          <div className="mt-6 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span>🇿🇦 Year 8 digital scrapbook museum</span>
            <span className="text-slate-400">Class Topic No. 3</span>
          </div>
        </div>
      </div>
    </div>
  );
}
