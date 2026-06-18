import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TIMELINE_EVENTS } from '../data';
import { TimelineEvent } from '../types';
import { Calendar, Users, MapPin, Award, ShieldAlert, BadgeCheck, HelpCircle, Flame, ArrowRight } from 'lucide-react';

interface TimelineInteractiveProps {
  onExplore5Ws: () => void;
}

export default function TimelineInteractive({ onExplore5Ws }: TimelineInteractiveProps) {
  // Tabs for 5Ws vs Timeline Event Board
  const [activeTab, setActiveTab] = useState<'5ws' | 'timeline'>('5ws');
  
  // Selected timeline event
  const [selectedEventId, setSelectedEventId] = useState<string>('t1');
  const [selectedW, setSelectedW] = useState<string | null>('what'); // default to 'what'

  const activeEvent = TIMELINE_EVENTS.find(e => e.id === selectedEventId) || TIMELINE_EVENTS[0];

  const handleWSelect = (id: string) => {
    setSelectedW(id);
    onExplore5Ws();
  };

  const handleEventSelect = (id: string) => {
    setSelectedEventId(id);
    onExplore5Ws();
  };

  const wData = [
    {
      id: 'what',
      w: 'What?',
      tagline: 'Legalised Segregation',
      summary: 'What was Apartheid?',
      icon: ShieldAlert,
      color: 'bg-rose-50 border-rose-200 text-rose-800',
      iconColor: 'text-rose-600',
      details: 'Apartheid was a system of legally enforced racial segregation established by South Africa’s government. It forced white and non-white citizens to live completely separate lives, stripping black South Africans of basic human rights, access to proper education, votes, and ownership of 87% of the nation’s land.'
    },
    {
      id: 'who',
      w: 'Who?',
      tagline: 'Activists vs Oppressors',
      summary: 'Who was involved?',
      icon: Users,
      color: 'bg-blue-50 border-blue-200 text-blue-800',
      iconColor: 'text-blue-600',
      details: 'The National Party government crafted public laws to benefit the white minority. On the opposition, Nelson Mandela, his wife Winnie Mandela, Archbishop Desmond Tutu, and the African National Congress (ANC) led millions of citizens in non-violent resistance and struggles for human rights alongside millions of ordinary heroic South Africans.'
    },
    {
      id: 'when',
      w: 'When?',
      tagline: '1948 – 1994 (20th Century)',
      summary: 'When did it happen?',
      icon: Calendar,
      color: 'bg-amber-50 border-amber-200 text-amber-800',
      iconColor: 'text-amber-600',
      details: 'It began in 1948 when the all-white National Party came to power. The strict segregation went on for nearly 46 years, despite massive global protests and civil unrest, until it was dismantled in April 1994 under the release of Nelson Mandela and the historical democratic election.'
    },
    {
      id: 'where',
      w: 'Where?',
      tagline: 'Republic of South Africa',
      summary: 'Where did it take place?',
      icon: MapPin,
      color: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      iconColor: 'text-emerald-600',
      details: 'In South Africa, heavily concentrated in segregated cities and urban townships like Soweto (near Johannesburg) and District Six (near Cape Town). Black South Africans were also exiled into rural, drought-ridden homelands called "Bantustans" which were cut off from the wealthy urban core.'
    },
    {
      id: 'why',
      w: 'Why?',
      tagline: 'The Pursuit of Wealth and Power',
      summary: 'Why did it happen?',
      icon: HelpCircle,
      color: 'bg-purple-50 border-purple-200 text-purple-800',
      iconColor: 'text-purple-600',
      details: 'The colonial white minority wanted to guarantee complete economic, political, and land control over South Africa. By forcing black citizens to work as cheap labor in gold/diamond mines and farms, while banning them from having a say in government, they kept South Africa’s high wealth in white hands.'
    }
  ];

  return (
    <div id="interactive-timeline-root" className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm">
      {/* Tab Selectors */}
      <div className="flex bg-slate-100 p-1.5 rounded-2xl max-w-md mx-auto mb-6">
        <button
          onClick={() => setActiveTab('5ws')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-display font-bold transition-all ${
            activeTab === '5ws'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          🔍 The 5 Ws Questionnaire
        </button>
        <button
          onClick={() => setActiveTab('timeline')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-display font-bold transition-all ${
            activeTab === 'timeline'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          📅 Time Capsule (1948 - 1994)
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === '5ws' ? (
          <motion.div
            key="5ws"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div className="text-center max-w-lg mx-auto mb-4">
              <span className="text-xs font-mono font-bold bg-sah-green/10 text-sah-green px-3 py-1 rounded-full border border-sah-green/20">
                CLASSWORK REQUIREMENT 1
              </span>
              <h4 className="font-display font-bold text-3xl text-gray-800 mt-2">
                Answering the 5 Ws!
              </h4>
              <p className="text-sm text-gray-500 mt-1.5">
                Every great history report starts with the building blocks. Click each folder to answer the essential questions about Apartheid.
              </p>
            </div>

            {/* Grid of the 5 Ws */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
              {wData.map((item) => {
                const isSelected = selectedW === item.id;
                const Icon = item.icon;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleWSelect(item.id)}
                    className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all text-center relative ${
                      isSelected
                        ? `${item.color} ring-4 ring-sah-gold/20 shadow-md transform scale-[1.03]`
                        : 'bg-white hover:bg-slate-50 border-gray-200 text-gray-600'
                    }`}
                  >
                    <div className={`p-2 rounded-xl mb-2 ${isSelected ? 'bg-white' : 'bg-slate-100'}`}>
                      <Icon className={`h-6 w-6 ${item.iconColor}`} />
                    </div>
                    <span className="font-display font-bold text-lg">{item.w}</span>
                    <span className="text-[10px] font-mono mt-0.5 opacity-85 leading-tight">{item.tagline}</span>

                    {/* Explored section indicators */}
                    {isSelected && (
                      <span className="absolute -top-1.5 -right-1.5 bg-sah-gold text-[10px] text-yellow-950 font-bold px-1.5 py-0.5 rounded-full shadow border border-yellow-200">
                        ⭐ Explored
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer Display Card */}
            <AnimatePresence mode="wait">
              {selectedW && (
                <motion.div
                  key={selectedW}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col md:flex-row gap-5 items-center md:items-start"
                >
                  {/* Big Stamp */}
                  <div className="bg-white px-5 py-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center min-w-[120px]">
                    <span className="text-3xl font-display font-extrabold text-sah-clay uppercase tracking-widest leading-none">
                      {wData.find(w => w.id === selectedW)?.w}
                    </span>
                    <span className="text-[9px] font-mono font-bold text-gray-400 mt-2 uppercase">Verified Fact</span>
                  </div>

                  <div className="flex-1 space-y-2 text-center md:text-left">
                    <h5 className="font-display font-bold text-2xl text-slate-800">
                      {wData.find(w => w.id === selectedW)?.summary}
                    </h5>
                    <p className="text-sm font-sans text-slate-600 leading-relaxed">
                      {wData.find(w => w.id === selectedW)?.details}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div className="text-center max-w-lg mx-auto">
              <span className="text-xs font-mono font-bold bg-sah-blue/10 text-sah-blue px-3 py-1 rounded-full border border-sah-blue/20">
                CHRONOLOGICAL TIMELINE
              </span>
              <h4 className="font-display font-bold text-3xl text-gray-800 mt-2">
                Apartheid Time Capsule
              </h4>
              <p className="text-sm text-gray-500 mt-1.5">
                Drag the interactive slider below or click on the year bubbles to trace the dramatic journey from the rise of Apartheid in 1948 to the dawn of democracy in 1994.
              </p>
            </div>

            {/* Interactive Drag & Drop / Slider Panel */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sah-blue animate-ping" />
                  Drag Slider to Travel Through Time
                </span>
                <span className="text-2xl font-display font-black text-slate-800 bg-white border border-slate-200 px-4 py-1.5 rounded-xl shadow-xs">
                  {activeEvent.year}
                </span>
              </div>

              {/* Slider Input */}
              <div className="relative py-4">
                <input
                  type="range"
                  min="0"
                  max={TIMELINE_EVENTS.length - 1}
                  value={TIMELINE_EVENTS.findIndex(e => e.id === selectedEventId)}
                  onChange={(e) => {
                    const idx = parseInt(e.target.value, 10);
                    if (!isNaN(idx) && TIMELINE_EVENTS[idx]) {
                      handleEventSelect(TIMELINE_EVENTS[idx].id);
                    }
                  }}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-800 focus:outline-none"
                  style={{
                    background: `linear-gradient(to right, #020617 ${
                      (TIMELINE_EVENTS.findIndex(e => e.id === selectedEventId) / (TIMELINE_EVENTS.length - 1)) * 100
                    }%, #e2e8f0 ${
                      (TIMELINE_EVENTS.findIndex(e => e.id === selectedEventId) / (TIMELINE_EVENTS.length - 1)) * 100
                    }%)`
                  }}
                />

                {/* Snap indicators / click points */}
                <div className="flex justify-between mt-3 px-1 absolute left-0 right-0 -top-1 pointer-events-none">
                  {TIMELINE_EVENTS.map((evt, idx) => {
                    const isSelected = selectedEventId === evt.id;
                    return (
                      <div
                        key={evt.id}
                        className={`w-3 h-3 rounded-full border-2 transition-all ${
                          isSelected ? 'bg-slate-900 border-white scale-125' : 'bg-slate-300 border-white'
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Slidable year Labels */}
                <div className="flex justify-between mt-3 px-1">
                  {TIMELINE_EVENTS.map((evt, idx) => {
                    const isSelected = selectedEventId === evt.id;
                    return (
                      <button
                        key={evt.id}
                        onClick={() => handleEventSelect(evt.id)}
                        className={`text-[10px] sm:text-xs font-bold font-mono transition-all flex flex-col items-center select-none cursor-pointer ${
                          isSelected ? 'text-slate-900 scale-110 font-black' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {evt.year}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bubble Year Nodes connected under slider */}
            <div className="relative pb-2">
              <div className="absolute top-[21px] left-0 right-0 h-1 bg-slate-150" />
              <div className="flex justify-between gap-2 overflow-x-auto relative px-2 py-1 scrollbar-none">
                {TIMELINE_EVENTS.map((evt) => {
                  const isSelected = selectedEventId === evt.id;
                  let dotColor = 'border-slate-300 bg-white hover:bg-slate-50';
                  if (isSelected) {
                    if (evt.category === 'policy') dotColor = 'border-sah-gold bg-amber-50 ring-4 ring-amber-100';
                    else if (evt.category === 'clash') dotColor = 'border-sah-red bg-rose-50 ring-4 ring-rose-100';
                    else if (evt.category === 'resistance') dotColor = 'border-sah-green bg-emerald-50 ring-4 ring-emerald-100';
                    else dotColor = 'border-sah-blue bg-blue-50 ring-4 ring-blue-100';
                  }

                  return (
                    <button
                      key={evt.id}
                      onClick={() => handleEventSelect(evt.id)}
                      className={`flex flex-col items-center min-w-[76px] cursor-pointer focus:outline-none relative z-10 transition-all ${
                        isSelected ? 'scale-110' : 'opacity-65 hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full border-4 flex items-center justify-center font-display font-black text-xs select-none shadow ${dotColor}`}
                        style={{ transition: "all 0.15s ease" }}
                      >
                        {evt.year.toString().slice(2)}
                      </div>
                      <span className={`text-[9px] font-semibold font-mono mt-1.5 ${
                        evt.category === 'policy' ? 'text-amber-600' :
                        evt.category === 'clash' ? 'text-rose-600' :
                        evt.category === 'resistance' ? 'text-emerald-700' : 'text-blue-700'
                      }`}>
                        {evt.year}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Event Details Card */}
            <AnimatePresence mode="wait">
              {activeEvent && (
                <motion.div
                  key={activeEvent.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.15 }}
                  className={`border-2 rounded-2xl p-6 shadow-sm border-dashed ${
                    activeEvent.category === 'policy' ? 'bg-amber-50/40 border-amber-200' :
                    activeEvent.category === 'clash' ? 'bg-rose-50/40 border-rose-200' :
                    activeEvent.category === 'resistance' ? 'bg-emerald-50/40 border-emerald-200' :
                    'bg-blue-50/40 border-blue-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full uppercase border ${
                        activeEvent.category === 'policy' ? 'bg-amber-100/60 text-amber-800 border-amber-200' :
                        activeEvent.category === 'clash' ? 'bg-rose-100/60 text-rose-800 border-rose-200' :
                        activeEvent.category === 'resistance' ? 'bg-emerald-100/60 text-emerald-800 border-emerald-200' :
                        'bg-blue-100/60 text-blue-800 border-blue-200'
                      }`}>
                        {activeEvent.category === 'policy' && '📜 System & Policy'}
                        {activeEvent.category === 'clash' && '🔥 Historic Clash'}
                        {activeEvent.category === 'resistance' && '✊ Anti-Apartheid Struggle'}
                        {activeEvent.category === 'change' && '🕊️ Democratic Change'}
                      </span>
                      {activeEvent.location && (
                        <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium border border-slate-200 flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {activeEvent.location}
                        </span>
                      )}
                    </div>
                    <span className="text-2xl font-display font-black text-slate-400">Year {activeEvent.year}</span>
                  </div>

                  <h5 className="font-display font-bold text-2xl text-slate-800 mb-1">
                    {activeEvent.title}
                  </h5>
                  <p className="text-sm font-semibold text-slate-700 mb-2">
                    {activeEvent.shortDesc}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {activeEvent.fullDesc}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap gap-2 items-center justify-between text-[11px] text-gray-500 font-mono">
                    <span>💡 Tip: Adjust the drag-slider above to explore other events</span>
                    <button
                      onClick={() => {
                        const index = TIMELINE_EVENTS.findIndex(e => e.id === selectedEventId);
                        if (index < TIMELINE_EVENTS.length - 1) {
                          setSelectedEventId(TIMELINE_EVENTS[index + 1].id);
                        } else {
                          setSelectedEventId(TIMELINE_EVENTS[0].id);
                        }
                      }}
                      className="text-sah-clay hover:underline inline-flex items-center gap-1 font-semibold"
                    >
                      Next Event <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
