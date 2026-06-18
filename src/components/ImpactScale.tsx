import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scale, TrendingUp, AlertTriangle, Globe2, Award, ArrowRight, ShieldCheck, Heart, Sparkles } from 'lucide-react';

interface ImpactScaleProps {
  onExploreImpacts: () => void;
  onExploreGlobal: () => void;
}

export default function ImpactScale({ onExploreImpacts, onExploreGlobal }: ImpactScaleProps) {
  const [activeCategory, setActiveCategory] = useState<'short' | 'long' | 'global'>('short');

  const handleCategoryChange = (cat: 'short' | 'long' | 'global') => {
    setActiveCategory(cat);
    if (cat === 'long' || cat === 'short') {
      onExploreImpacts();
    } else {
      onExploreGlobal();
    }
  };

  return (
    <div id="impacts-section-root" className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm">
      <div className="mb-6 text-center max-w-xl mx-auto">
        <span className="text-xs font-mono font-bold bg-sah-gold/10 text-sah-clay px-3 py-1 rounded-full border border-sah-gold/20">
          SYLLABUS TASK: EXPLAINING IMPACTS
        </span>
        <h3 className="font-display font-bold text-3xl text-gray-800 mt-2">
          Consequences & Global Viewpoints
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          How did Apartheid affect South Africans immediately? What are the long-lasting impacts today? And how did the rest of the world react?
        </p>
      </div>

      {/* Button Selectors */}
      <div className="flex flex-wrap gap-2 justify-center mb-6">
        <button
          onClick={() => handleCategoryChange('short')}
          className={`px-4 py-2 rounded-xl text-sm font-display font-bold border transition-all flex items-center gap-1.5 ${
            activeCategory === 'short'
              ? 'bg-sah-clay border-sah-clay text-white shadow-sm'
              : 'bg-white hover:bg-slate-50 text-gray-700 border-gray-200'
          }`}
        >
          <Scale className="h-4 w-4" /> Short-Term Impacts
        </button>
        <button
          onClick={() => handleCategoryChange('long')}
          className={`px-4 py-2 rounded-xl text-sm font-display font-bold border transition-all flex items-center gap-1.5 ${
            activeCategory === 'long'
              ? 'bg-sah-green border-sah-green text-white shadow-sm'
              : 'bg-white hover:bg-slate-50 text-gray-700 border-gray-200'
          }`}
        >
          <TrendingUp className="h-4 w-4" /> Long-Term Impacts
        </button>
        <button
          onClick={() => handleCategoryChange('global')}
          className={`px-4 py-2 rounded-xl text-sm font-display font-bold border transition-all flex items-center gap-1.5 ${
            activeCategory === 'global'
              ? 'bg-sah-blue border-sah-blue text-white shadow-sm'
              : 'bg-white hover:bg-slate-50 text-gray-700 border-gray-200'
          }`}
        >
          <Globe2 className="h-4 w-4" /> Global Viewpoints & Boycotts
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeCategory === 'short' && (
          <motion.div
            key="short"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Short Term Negative */}
            <div className="bg-rose-50/50 rounded-2xl p-5 border border-rose-150">
              <div className="flex items-center gap-2 text-rose-800 font-display font-bold text-lg mb-3">
                <div className="p-1.5 rounded-lg bg-rose-100 text-rose-600">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                Immediate Negatives (Cruelty)
              </div>
              <ul className="space-y-3.5 text-xs text-slate-700 font-sans leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span><strong>Total Loss of Freedom:</strong> Over 3.5 million citizens were driven out of their cozy homes at gunpoint under the Group Areas Act.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span><strong>Segregrated Living:</strong> Families were packed into dirty, matchbox homes in townships without proper electricity, running water, or paved roads.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span><strong>Police State Cruelty:</strong> Quiet demonstrations were regularly shut down by armed guards, leading to horrific casualties like the 69 killed in Sharpeville (1960).</span>
                </li>
              </ul>
            </div>

            {/* Short Term Positive Resiliences */}
            <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-150">
              <div className="flex items-center gap-2 text-emerald-800 font-display font-bold text-lg mb-3">
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-600">
                  <Heart className="h-5 w-5" />
                </div>
                Action & Resistance
              </div>
              <ul className="space-y-3.5 text-xs text-slate-700 font-sans leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Unmatched Bravery & Unity:</strong> People built strong, secret defiance coalitions across the country to hold peaceful rallies and burning pass campaigns.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Culture of Freedom Songs:</strong> Protesters used beautiful choir singing and traditional Toyi-Toyi dances to boost morale and stay focused during strikes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Student Resistance:</strong> Young children courageously took a leading stand, claiming they would fight of poor Bantu education, inspiring older generations.</span>
                </li>
              </ul>
            </div>
          </motion.div>
        )}

        {activeCategory === 'long' && (
          <motion.div
            key="long"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Long Term Positive */}
            <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-150">
              <div className="flex items-center gap-2 text-emerald-800 font-display font-bold text-lg mb-3">
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                Long-Term Achievements (Post-1994)
              </div>
              <ul className="space-y-3.5 text-xs text-slate-700 font-sans leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span><strong>Democratic Elections:</strong> South Africa established equal, free voting rights under the law for all adult citizens of all backgrounds.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span><strong>World Class Constitution:</strong> Drafted one of the most progressive human-rights bills globally, protecting people from ever facing official racism again.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span><strong>International Respect:</strong> Returned as a proud global player, famously welcomed as the beautiful "Rainbow Nation" coined by Tutu.</span>
                </li>
              </ul>
            </div>

            {/* Long Term Challenges */}
            <div className="bg-amber-50/50 rounded-2xl p-5 border border-amber-150">
              <div className="flex items-center gap-2 text-amber-800 font-display font-bold text-lg mb-3">
                <div className="p-1.5 rounded-lg bg-amber-100 text-amber-600">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                Ongoing Long-Term Challenges
              </div>
              <ul className="space-y-3.5 text-xs text-slate-700 font-sans leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>Wealth Inequality Gap:</strong> Over fifty years of land theft means white citizens still hold the majority of South African wealth and farms.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>Educational Deficits:</strong> Former Bantu segregated school infrastructures remain underfunded, creating career blockages for townships.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>Generational Healing Needed:</strong> Deep mental and emotional trauma remains across millions of divided South African communities.</span>
                </li>
              </ul>
            </div>
          </motion.div>
        )}

        {activeCategory === 'global' && (
          <motion.div
            key="global"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.15 }}
            className="p-6 bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-sah-gold uppercase tracking-widest font-bold">
                🌎 International Solidarity Campaign
              </span>
              <span className="text-slate-400 font-mono text-[9px]">
                United Nations Resolution 1761
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Item 1: Sports Boycott */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 hover:border-sah-gold/50 transition-all">
                <div className="text-2xl mb-2">🏉</div>
                <h5 className="font-display font-bold text-sm text-sah-gold">Sporting Isolation</h5>
                <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-1">
                  The International Olympic Committee banned South Africa from competing in the Olympic Games from 1964 until 1992. Massive protests also forced global rugby and cricket leagues to ban match tours with all-white South African teams.
                </p>
              </div>

              {/* Item 2: Trade Bans & Sanctions */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 hover:border-sah-gold/50 transition-all">
                <div className="text-2xl mb-2">💸</div>
                <h5 className="font-display font-bold text-sm text-sah-gold">Economic Sanctions</h5>
                <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-1">
                  The UN urged countries to stop buying South African goods. Many global banks stopped funding South Africa's debt, and top corporations like Barclays Bank, Coca-Cola, and General Motors pulled out, crippling South Africa's economy.
                </p>
              </div>

              {/* Item 3: Pop Culture & Concerts */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 hover:border-sah-gold/50 transition-all">
                <div className="text-2xl mb-2">🎸</div>
                <h5 className="font-display font-bold text-sm text-sah-gold">Cultural & Musical Boycotts</h5>
                <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-1">
                  Famous musicians agreed never to play at South Africa's "Sun City" holiday resort. In 1988, a legendary "Wembley Stadium Free Nelson Mandela Tribute Concert" aired to 600 million viewers globally, raising colossal world pressure on the government.
                </p>
              </div>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-center">
              <p className="text-[11px] text-slate-300 italic">
                &ldquo;International pressure proved to the racist government that they could not thrive while cutting off 85% of their own citizens from the world.&rdquo;
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
