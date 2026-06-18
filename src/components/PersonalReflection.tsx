import { useState } from 'react';
import { Sparkles, Save, Edit3, MessageCircle, Heart, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PersonalReflectionProps {
  onCustomize: () => void;
}

export default function PersonalReflection({ onCustomize }: PersonalReflectionProps) {
  const defaultReason = 
    "I chose to study Apartheid in South Africa because it is one of the most powerful and inspiring stories of the 20th century. " +
    "First, it showed me how easily a country can build unfairness directly into its laws if citizens do not stand up for human rights. " +
    "Second, Nelson Mandela's sacrifice of spending 27 years in a tiny island cell shows how powerful courage can be. " +
    "Lastly, I think studying this event is incredibly important for teenagers today because it teaches us that change is always possible, " +
    "even against the most powerful systems, when ordinary people stand together for equality.";

  const [reflectionText, setReflectionText] = useState<string>(defaultReason);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [savedLabel, setSavedLabel] = useState<boolean>(false);

  const handleSave = () => {
    setIsEditing(false);
    setSavedLabel(true);
    onCustomize();
    setTimeout(() => setSavedLabel(false), 3000);
  };

  return (
    <div id="reflection-card-root" className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm relative overflow-hidden notebook-paper">
      
      {/* Visual binder spiral to make it look like a school scrapbook notebook */}
      <div className="absolute top-0 bottom-0 left-2 w-1.5 flex flex-col justify-around py-4 opacity-40">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-5 h-2 bg-slate-400 rounded-full -ml-3 border border-slate-500" />
        ))}
      </div>

      <div className="pl-6 space-y-4">
        <div>
          <span className="text-xs font-mono font-bold bg-sah-clay/10 text-sah-clay px-3 py-1 rounded-full border border-sah-clay/20">
            PERSONAL PERSPECTIVE & REFLECTION
          </span>
          <h3 className="font-display font-bold text-3xl text-gray-800 mt-2 flex items-center gap-2">
            Why I Chose This Event
          </h3>
          <p className="text-sm text-gray-500 font-sans">
            Explain in your own words what drew you to this historical struggle, and why it is significant enough to study in Year 8.
          </p>
        </div>

        {/* Big Essay display Box */}
        <AnimatePresence mode="wait">
          {!isEditing ? (
            <motion.div
              key="view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-amber-50/70 border-2 border-dashed border-amber-200 rounded-2xl p-5 relative min-h-[160px] flex flex-col justify-between"
            >
              <p className="text-sm text-slate-800 leading-relaxed font-sans italic whitespace-pre-line">
                &ldquo;{reflectionText}&rdquo;
              </p>

              <div className="mt-4 pt-3 border-t border-amber-200/50 flex items-center justify-between text-xs text-amber-900 font-mono">
                <span className="flex items-center gap-1"><Heart className="h-4 w-4 text-sah-red fill-sah-red" /> Group Reflection Statement</span>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-white hover:bg-slate-50 text-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 flex items-center gap-1 font-semibold transition-all cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5 text-sah-clay" /> Personalise Statement
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="edit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <label className="block text-xs font-bold text-gray-600 font-mono">
                ✏️ Edit or personalise your response here:
              </label>
              <textarea
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                rows={6}
                maxLength={600}
                className="w-full text-sm p-4 rounded-2xl border-2 border-sah-clay bg-white focus:outline-none focus:ring-4 focus:ring-sah-clay/10 text-slate-800 font-sans shadow-inner"
                placeholder="Type your own thoughts here..."
              />
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-mono">
                  {reflectionText.length}/600 Characters Max
                </span>
                <button
                  onClick={handleSave}
                  className="bg-sah-clay text-white hover:bg-sah-clay/90 px-4 py-2 rounded-xl text-xs font-display font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" /> Save Reflection
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {savedLabel && (
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-emerald-600 font-mono font-bold flex items-center gap-1"
          >
            <Sparkles className="h-4 w-4 animate-spin text-sah-gold" /> Success! Reflection saved. You just personalized your project reflection statement!
          </motion.p>
        )}

        {/* Reflection Tip Card */}
        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-800 leading-relaxed font-sans">
          <p className="font-semibold flex items-center gap-1">
            <Star className="h-4 w-4 fill-sah-gold text-sah-gold" /> Reflection Guide:
          </p>
          <p className="mt-1">
            In this section, feel free to customize the text to describe your own thoughts, what surprised you most about this history, and why understanding human rights struggles matters.
          </p>
        </div>
      </div>
    </div>
  );
}
