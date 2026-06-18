import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUIZ_QUESTIONS } from '../data';
import { Award, CheckCircle, XCircle, RotateCcw, AlertCircle, Sparkles, BookOpen } from 'lucide-react';

interface RevisionQuizProps {
  onQuizCompleted: () => void;
}

export default function RevisionQuiz({ onQuizCompleted }: RevisionQuizProps) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIdx];

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    if (option === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextClick = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);

    if (currentQuestionIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
    } else {
      setShowResults(true);
      onQuizCompleted();
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  return (
    <div id="revision-quiz-card" className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm">
      <div className="mb-4 pb-3 border-b border-gray-150 flex items-center justify-between">
        <h3 className="font-display font-bold text-2xl text-gray-800 flex items-center gap-2">
          <BookOpen className="text-sah-blue h-6 w-6" />
          Test Your Knowledge: Revision Quiz
        </h3>
        <span className="text-xs font-mono font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full border border-slate-200">
          {!showResults ? `Q: ${currentQuestionIdx + 1}/${QUIZ_QUESTIONS.length}` : 'Quiz Complete'}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!showResults ? (
          <motion.div
            key={currentQuestionIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.15 }}
            className="space-y-4"
          >
            {/* Question Text */}
            <h4 className="font-display font-medium text-lg sm:text-xl text-slate-800 leading-snug">
              {currentQuestion.question}
            </h4>

            {/* Answer Options */}
            <div className="grid grid-cols-1 gap-2.5">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedAnswer === option;
                const isCorrect = option === currentQuestion.correctAnswer;
                let bgStyle = 'bg-slate-50 hover:bg-slate-100/70 border-gray-200 text-slate-700';

                if (isAnswered) {
                  if (isCorrect) {
                    bgStyle = 'bg-emerald-50 border-emerald-400 text-emerald-800 font-semibold';
                  } else if (isSelected) {
                    bgStyle = 'bg-rose-50 border-rose-400 text-rose-800';
                  } else {
                    bgStyle = 'bg-slate-50 border-gray-200 text-gray-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswerClick(option)}
                    disabled={isAnswered}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 text-sm focus:outline-none ${bgStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && isCorrect && <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="h-4 w-4 text-rose-600 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Feedback & explanation display */}
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-2xl border ${
                  selectedAnswer === currentQuestion.correctAnswer
                    ? 'bg-emerald-50/50 border-emerald-150 text-emerald-900'
                    : 'bg-rose-50/50 border-rose-150 text-rose-900'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold mb-1.5 text-xs uppercase tracking-wide font-mono">
                  {selectedAnswer === currentQuestion.correctAnswer ? (
                    <span className="text-emerald-700">✓ Correct Answer!</span>
                  ) : (
                    <span className="text-rose-700">✗ Keep Learning!</span>
                  )}
                </div>
                <p className="text-xs font-sans leading-relaxed">{currentQuestion.explanation}</p>
                <button
                  onClick={handleNextClick}
                  className="mt-3.5 bg-slate-900 hover:bg-slate-800 text-white font-display text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5"
                >
                  {currentQuestionIdx < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'Complete Quiz'}
                </button>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center p-6 text-center space-y-4"
          >
            <div className="relative">
              <Award className="h-20 w-20 text-sah-gold animate-bounce" />
              <div className="absolute -top-1 -right-1">
                <Sparkles className="h-6 w-6 text-amber-500 animate-pulse" />
              </div>
            </div>

            <div className="space-y-1">
              <h4 className="font-display font-extrabold text-2xl text-slate-800">
                You Finished the Quiz!
              </h4>
              <p className="text-sm text-slate-500 font-mono">
                Your Final Score: {score} / {QUIZ_QUESTIONS.length}
              </p>
            </div>

            {/* Score completed messages */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 w-full max-w-sm">
              {score === 5 ? (
                <>
                  <p className="font-display font-extrabold text-emerald-800 text-lg">Perfect Score! 🌟</p>
                  <p className="text-xs text-slate-600 mt-1 font-sans">
                    Fantastic effort! You have successfully answered every question correctly and mastered the core facts.
                  </p>
                </>
              ) : score >= 3 ? (
                <>
                  <p className="font-display font-extrabold text-amber-800 text-lg">Great Effort! 👍</p>
                  <p className="text-xs text-slate-600 mt-1 font-sans">
                    Wonderful performance! You have a solid understanding of the key events and historical details.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-display font-extrabold text-slate-700 text-lg">Keep Practicing! 📚</p>
                  <p className="text-xs text-slate-600 mt-1 font-sans">
                    Good attempt! You can restart the quiz or review the timeline and 5 Ws tab to help find the correct answers.
                  </p>
                </>
              )}
            </div>

            <button
              onClick={handleRestartQuiz}
              className="mt-2 bg-slate-900 hover:bg-slate-800 text-white font-display text-sm font-bold px-5 py-2.5 rounded-xl flex items-center gap-1.5"
            >
              <RotateCcw className="h-4 w-4" /> Restart Challenge
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
