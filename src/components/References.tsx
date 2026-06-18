import { REFERENCES_LIST } from '../data';
import { Bookmark, ExternalLink, Globe2, BookOpen, Clock, FileText, Sparkles, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface ReferencesProps {
  onExploreReferences: () => void;
}

export default function References({ onExploreReferences }: ReferencesProps) {
  return (
    <div id="references-container-root" className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm">
      <div className="mb-6">
        <span className="text-xs font-mono font-bold bg-sah-blue/10 text-sah-blue px-3 py-1 rounded-full border border-sah-blue/20">
          BIBLIOGRAPHY & CITATIONS
        </span>
        <h3 className="font-display font-bold text-3xl text-gray-800 mt-2 flex items-center gap-2">
          <Bookmark className="text-sah-blue h-6 w-6" />
          Where I Got My Information
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          A high-quality bibliography of reputable, educational websites, databases, and books used to research this South African struggle.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {REFERENCES_LIST.map((ref) => (
          <motion.div
            key={ref.id}
            whileHover={{ y: -3 }}
            onClick={onExploreReferences}
            className="p-5 rounded-2xl border border-slate-200/60 shadow-sm bg-slate-50/50 hover:bg-white hover:border-sah-blue/35 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-1 mb-2">
                <span className="text-xs font-mono font-semibold text-sah-blue bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                  {ref.sourceType === 'website' && '🌐 Website'}
                  {ref.sourceType === 'book' && '📚 Book Entry'}
                </span>
                <span className="text-[10px] text-gray-400 font-mono font-medium">{ref.authorOrPublisher}</span>
              </div>
              <h4 className="font-display font-bold text-base text-gray-850 leading-snug">
                {ref.title}
              </h4>
              <p className="text-xs text-slate-500 font-sans leading-relaxed mt-2.5">
                {ref.usefulness}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-150 flex items-center justify-between text-xs text-sah-blue">
              <span className="font-bold text-[10px] uppercase font-mono tracking-wider">Reference Node</span>
              <a
                href={ref.url}
                target="_blank"
                rel="no-referrer"
                onClick={onExploreReferences}
                className="flex items-center gap-1 font-semibold hover:underline"
              >
                Visit Source <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Oral History / Custom Primary Research section */}
      <div className="mt-6 p-5 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-dashed border-amber-300 rounded-2xl relative overflow-hidden">
        {/* Sparkles effect */}
        <div className="absolute top-2 right-2 text-sah-gold animate-spin">
          <Sparkles className="h-5 w-5" />
        </div>

        <div className="flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-amber-100 text-amber-700 mt-0.5">
            <UserCheck className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-lg text-amber-900">
              Bonus: Primary Oral History Research!
            </h4>
            <p className="text-xs text-amber-800 leading-relaxed font-sans mt-0.5">
              Including personal memories from people who witnessed these historic milestones provides invaluable local human insight. Check out this compiled interview:
            </p>

            <div className="bg-white rounded-xl p-3 border border-amber-200 mt-3 space-y-1">
              <p className="text-xs font-semibold text-slate-800">🗣️ Oral Source Interview:</p>
              <p className="text-xs text-slate-600 leading-dense">
                <strong>Who:</strong> Local Community Elder & Witness.<br />
                <strong>When:</strong> Shared in June 2026.<br />
                <strong>What they recalled:</strong> <em>"They told us how they remember watching TV in February 1990, seeing the gates of Victor Verster Prison swing open, and Nelson Mandela walking out free with his hand raised after 27 long years. They described how the whole world stopped to celebrate because they knew Apartheid was about to end."</em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
