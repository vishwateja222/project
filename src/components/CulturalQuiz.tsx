import React, { useState } from 'react';
import { CULTURAL_QUIZ_QUESTIONS } from '../data/quizData';
import { Award, CheckCircle2, XCircle, RotateCcw, ArrowRight, HelpCircle } from 'lucide-react';

export const CulturalQuiz: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQ = CULTURAL_QUIZ_QUESTIONS[currentQuestionIndex];

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(idx);
    setIsAnswerSubmitted(true);
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < CULTURAL_QUIZ_QUESTIONS.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setQuizCompleted(false);
  };

  return (
    <section id="cultural-quiz" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-20">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
          <HelpCircle className="w-4 h-4 text-amber-600" />
          <span>Test Your Knowledge</span>
        </div>
        <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-stone-900 tracking-wide mb-3">
          BHARAT CULTURAL HERITAGE QUIZ
        </h2>
        <p className="font-serif italic text-stone-600 text-sm sm:text-base">
          Discover how well you know India’s living architecture, sacred arts, dances, and ancient lore.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm">
        {!quizCompleted ? (
          <div className="space-y-6">
            {/* Progress Header */}
            <div className="flex items-center justify-between gap-4 text-xs font-semibold text-stone-500 pb-4 border-b border-stone-100">
              <span className="uppercase tracking-wider">
                Question {currentQuestionIndex + 1} of {CULTURAL_QUIZ_QUESTIONS.length}
              </span>
              <span className="text-amber-800 font-bold bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                Score: {score}
              </span>
            </div>

            {/* Question Card */}
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-700 font-semibold block mb-2">
                Topic: {currentQ.culturalTopic}
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                {currentQ.question}
              </h3>
            </div>

            {/* Options Grid */}
            <div className="space-y-3">
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctIndex;

                let buttonClass = 'bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200';
                if (isAnswerSubmitted) {
                  if (isCorrect) {
                    buttonClass = 'bg-emerald-50 text-emerald-900 border-emerald-500 font-bold';
                  } else if (isSelected) {
                    buttonClass = 'bg-rose-50 text-rose-900 border-rose-500 font-bold';
                  } else {
                    buttonClass = 'bg-stone-50 text-stone-400 border-stone-200 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswerSubmitted}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-4 rounded-xl border text-left text-sm sm:text-base flex items-center justify-between gap-3 transition-all cursor-pointer ${buttonClass}`}
                  >
                    <span>{option}</span>
                    {isAnswerSubmitted && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {isAnswerSubmitted && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation Card */}
            {isAnswerSubmitted && (
              <div className="p-4 bg-amber-50/70 rounded-xl border border-amber-200/80 animate-in fade-in duration-200 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  Cultural Insight & Context:
                </div>
                <p className="text-sm text-stone-700 leading-relaxed font-sans">
                  {currentQ.explanation}
                </p>
                <div className="pt-2 text-right">
                  <button
                    onClick={handleNextQuestion}
                    className="px-5 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs sm:text-sm font-semibold rounded-lg shadow-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{currentQuestionIndex + 1 === CULTURAL_QUIZ_QUESTIONS.length ? 'View Final Results' : 'Next Question'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Final Results Screen */
          <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 mx-auto bg-amber-100 text-amber-700 rounded-full flex items-center justify-center shadow-inner">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-stone-900">
                Quiz Completed!
              </h3>
              <p className="text-base text-stone-600">
                You scored <strong className="text-amber-800 font-serif text-xl">{score}</strong> out of{' '}
                <strong className="text-stone-900">{CULTURAL_QUIZ_QUESTIONS.length}</strong>
              </p>
            </div>

            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 max-w-md mx-auto text-sm text-stone-700">
              {score >= 8
                ? '🏆 Outstanding Master Scholar of Indian Heritage! You possess deep wisdom of Bharat’s architecture, classical traditions, and folklore.'
                : score >= 5
                ? '✨ Commendable Cultural Explorer! You have a wonderful foundation in India’s vibrant customs and history.'
                : '🌱 The journey has just begun! Explore more states on the interactive map to uncover timeless stories.'}
            </div>

            <div>
              <button
                onClick={handleRestartQuiz}
                className="px-6 py-3 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded-lg shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Heritage Quiz</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
