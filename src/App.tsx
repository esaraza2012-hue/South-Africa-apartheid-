import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import MapInteractive from './components/MapInteractive';
import TimelineInteractive from './components/TimelineInteractive';
import LifeSimulator from './components/LifeSimulator';
import ImpactScale from './components/ImpactScale';
import RevisionQuiz from './components/RevisionQuiz';
import PersonalReflection from './components/PersonalReflection';
import References from './components/References';
import { BookOpen, MapPin, Scale, HelpCircle, GraduationCap, Archive, Award, CheckCircle2, ChevronRight, Sparkles, Star } from 'lucide-react';

export default function App() {
  const [activePanel, setActivePanel] = useState<string>('5ws');

  // Track user progress across sections
  const [progress, setProgress] = useState({
    read5Ws: false,
    exploreMap: false,
    exploreImpacts: false,
    readGlobalView: false,
    quizCompleted: false,
    reflectionCustomized: false,
    referencesViewed: false,
  });

  const markProgress = (field: keyof typeof progress) => {
    setProgress((prev) => {
      if (prev[field]) return prev; // Already true
      return { ...prev, [field]: true };
    });
  };

  const navItems = [
    { id: '5ws', label: '🔍 The 5 Ws & Timeline', count: progress.read5Ws },
    { id: 'life', label: '🪑 Life Under Segregation', count: progress.exploreMap }, // Represents direct daily segregation research
    { id: 'map', label: '🗺️ Map Exploration', count: progress.exploreMap },
    { id: 'impacts', label: '⚖️ Impacts & Global View', count: progress.exploreImpacts || progress.readGlobalView },
    { id: 'reflection', label: '📝 Personal Reflection', count: progress.reflectionCustomized },
    { id: 'references', label: '📚 Reference Citations', count: progress.referencesViewed },
    { id: 'quiz', label: '✍️ Revision Challenge', count: progress.quizCompleted },
  ];

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-gray-800 font-sans pb-16 selection:bg-sah-gold/50">
      
      {/* South African National Banner Strip Top */}
      <div className="h-3.5 w-full flex">
        <div className="bg-sah-red flex-1" />
        <div className="bg-sah-gold w-8" />
        <div className="bg-sah-green flex-1" />
        <div className="bg-black w-8" />
        <div className="bg-sah-blue flex-1" />
      </div>

      {/* Main Educational Dashboard Container */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-8 space-y-8">
        
        {/* Header Hero Board */}
        <header className="bg-slate-900 text-slate-100 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-md">
          {/* Subtle geographic layout element overlay */}
          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_2px,transparent_2px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-2.5 py-1 rounded-full border border-slate-700">
                  Topic: Human Rights struggle
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white">
                Apartheid in South Africa
              </h1>
              <p className="text-slate-400 font-sans text-xs sm:text-sm max-w-xl">
                An interactive history exhibition explaining the rise of apartheid, the courageous fight for democracy, key events, and the lasting global legacy.
              </p>
            </div>

            {/* Student attribution box */}
            <div className="bg-slate-850 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
              <div>
                <p className="text-slate-400 font-mono text-[9px] uppercase tracking-wider">Research Project By</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="font-display font-bold text-sm text-white">Esa Raza, Hussein, Omar and Lucas</span>
                  <Award className="h-4 w-4 text-sah-gold fill-sah-gold animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Section */}
        <div className="w-full">
          
          {/* Interactive Slides / Tabs Viewer */}
          <main className="space-y-6">
            
            {/* Custom Tab Ribbon */}
            <div className="bg-white rounded-2xl p-2 border border-gray-150 shadow-sm flex overflow-x-auto gap-1 scrollbar-none">
              {navItems.map((item) => {
                const isSelected = activePanel === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActivePanel(item.id)}
                    className={`whitespace-nowrap px-3.5 py-2.5 rounded-xl text-xs font-display font-bold transition-all relative ${
                      isSelected
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.count && (
                      <span className="absolute -top-1 right-1 w-2.5 h-2.5 bg-sah-gold rounded-full border border-white" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Content Display Panels Container */}
            <div className="transition-all">
              <AnimatePresence mode="wait">
                {activePanel === '5ws' && (
                  <motion.div
                    key="5ws"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                  >
                    <TimelineInteractive onExplore5Ws={() => markProgress('read5Ws')} />
                  </motion.div>
                )}

                {activePanel === 'life' && (
                  <motion.div
                    key="life"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                  >
                    <LifeSimulator onExplore={() => markProgress('exploreMap')} />
                  </motion.div>
                )}

                {activePanel === 'map' && (
                  <motion.div
                    key="map"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                  >
                    <MapInteractive onExplore={() => markProgress('exploreMap')} />
                  </motion.div>
                )}

                {activePanel === 'impacts' && (
                  <motion.div
                    key="impacts"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                  >
                    <ImpactScale
                      onExploreImpacts={() => markProgress('exploreImpacts')}
                      onExploreGlobal={() => markProgress('readGlobalView')}
                    />
                  </motion.div>
                )}

                {activePanel === 'reflection' && (
                  <motion.div
                    key="reflection"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                  >
                    <PersonalReflection onCustomize={() => markProgress('reflectionCustomized')} />
                  </motion.div>
                )}

                {activePanel === 'references' && (
                  <motion.div
                    key="references"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                  >
                    <References onExploreReferences={() => markProgress('referencesViewed')} />
                  </motion.div>
                )}

                {activePanel === 'quiz' && (
                  <motion.div
                    key="quiz"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                  >
                    <RevisionQuiz onQuizCompleted={() => markProgress('quizCompleted')} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Scrapbook Progression Footer Guided Navigation */}
            <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-lg space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-sah-gold uppercase tracking-widest flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sah-gold block" />
                    Interactive Scrapbook Flow
                  </span>
                  <p className="text-sm font-display font-bold text-white">
                    {activePanel === '5ws' && "Step 1: Discover the 5 Ws & Time capsule. Adjust the slider above!"}
                    {activePanel === 'life' && "Step 2: Understand the daily reality of racial segregation in South Africa."}
                    {activePanel === 'map' && "Step 3: Explore key hot-spots and historical landmarks on the physical map."}
                    {activePanel === 'impacts' && "Step 4: Analyze systemic impacts and how the international world responded."}
                    {activePanel === 'reflection' && "Step 5: Document your thoughts and feelings about the struggle for equality."}
                    {activePanel === 'references' && "Step 6: Review primary sources of research before tackling the final challenge."}
                    {activePanel === 'quiz' && "Final Step: Showcase what you've learned in the final revision challenge!"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Previous Button */}
                  {activePanel !== '5ws' && (
                    <button
                      onClick={() => {
                        const steps = ['5ws', 'life', 'map', 'impacts', 'reflection', 'references', 'quiz'];
                        const curIdx = steps.indexOf(activePanel);
                        if (curIdx > 0) setActivePanel(steps[curIdx - 1]);
                      }}
                      className="bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white font-display font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition-all select-none cursor-pointer"
                    >
                      ← Previous
                    </button>
                  )}

                  {/* Next Step / Action Button */}
                  <button
                    onClick={() => {
                      const steps = ['5ws', 'life', 'map', 'impacts', 'reflection', 'references', 'quiz'];
                      const curIdx = steps.indexOf(activePanel);
                      if (curIdx < steps.length - 1) {
                        const targetStep = steps[curIdx + 1];
                        setActivePanel(targetStep);
                        // trigger progression hooks if needed
                        if (targetStep === 'life') markProgress('read5Ws');
                        if (targetStep === 'map') markProgress('exploreMap');
                        if (targetStep === 'impacts') markProgress('exploreMap');
                      } else {
                        // Restart journey
                        setActivePanel(steps[0]);
                      }
                    }}
                    className={`font-display font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md select-none cursor-pointer flex items-center gap-1.5 ${
                      activePanel === 'quiz'
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-black'
                        : activePanel === 'references'
                        ? 'bg-sah-gold hover:bg-yellow-400 text-slate-950 font-extrabold animate-pulse'
                        : 'bg-white hover:bg-slate-100 text-slate-900 border border-slate-200'
                    }`}
                  >
                    {activePanel === 'quiz' && "Restart Journey 🔄"}
                    {activePanel === 'references' && "Start Final Quiz! ✍️"}
                    {activePanel !== 'quiz' && activePanel !== 'references' && (
                      <>
                        Continue Stage <ChevronRight className="h-3 w-3" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Progress Segment Bars */}
              <div className="grid grid-cols-7 gap-1.5 pt-2 border-t border-slate-800">
                {['5ws', 'life', 'map', 'impacts', 'reflection', 'references', 'quiz'].map((step, idx) => {
                  const steps = ['5ws', 'life', 'map', 'impacts', 'reflection', 'references', 'quiz'];
                  const curIdx = steps.indexOf(activePanel);
                  const isCompleted = idx < curIdx;
                  const isActive = idx === curIdx;

                  return (
                    <div key={step} className="space-y-1">
                      <div
                        className={`h-1.5 rounded-full transition-all ${
                          isActive
                            ? 'bg-sah-gold'
                            : isCompleted
                            ? 'bg-emerald-500'
                            : 'bg-slate-800'
                        }`}
                      />
                      <div className="hidden sm:block text-[9px] font-mono text-center text-slate-400 truncate">
                        {idx + 1}. {step === '5ws' ? '5Ws & Timeline' : step === 'life' ? 'Daily Life' : step === 'map' ? 'Map Study' : step === 'impacts' ? 'Impacts' : step === 'reflection' ? 'Reflection' : step === 'references' ? 'Sources' : 'Final Quiz'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}
