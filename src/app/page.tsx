'use client';

import { useState, useEffect, useCallback } from 'react';
import { sentenceData, LESSONS, SentenceData } from '@/data/sentences';

export default function Home() {
  const [selectedLesson, setSelectedLesson] = useState(0);
  const [currentSentence, setCurrentSentence] = useState<SentenceData | null>(null);
  const [options, setOptions] = useState<SentenceData[]>([]);
  const [score, setScore] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<SentenceData | null>(null);

  const activeDataSet = selectedLesson === 0 
    ? sentenceData 
    : sentenceData.filter(d => d.lesson === selectedLesson);

  const generateQuestion = useCallback((dataset: SentenceData[]) => {
    if (dataset.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * dataset.length);
    const correctSentence = dataset[randomIndex];
    
    const wrongOptions: SentenceData[] = [];
    const availableWrongSentences = dataset.filter(s => s.katakana !== correctSentence.katakana);
    const sourceForWrongOptions = availableWrongSentences.length >= 3 ? availableWrongSentences : sentenceData.filter(s => s.katakana !== correctSentence.katakana);

    while (wrongOptions.length < 3 && sourceForWrongOptions.length > 0) {
        const randomWrongIndex = Math.floor(Math.random() * sourceForWrongOptions.length);
        const randomWrongSentence = sourceForWrongOptions[randomWrongIndex];
        
        if (!wrongOptions.find(opt => opt.katakana === randomWrongSentence.katakana)) {
            wrongOptions.push(randomWrongSentence);
        }
    }

    const allOptions = [correctSentence, ...wrongOptions].sort(() => 0.5 - Math.random());
    
    setCurrentSentence(correctSentence);
    setOptions(allOptions);
    setSelectedAnswer(null);
    setFeedback(null);
  }, []);

  // Perbaikan Error: eslint(react-hooks/set-state-in-effect)
  useEffect(() => {
    const timer = setTimeout(() => {
      generateQuestion(sentenceData);
    }, 0);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLessonChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLesson = Number(e.target.value);
    setSelectedLesson(newLesson);
    
    const newDataSet = newLesson === 0 
        ? sentenceData 
        : sentenceData.filter(d => d.lesson === newLesson);
        
    generateQuestion(newDataSet);
    setScore(0);
    setTotalAttempts(0);
  };

  const handleOptionClick = (selectedOpt: SentenceData) => {
    if (!currentSentence || feedback !== null) return;

    setSelectedAnswer(selectedOpt);
    setTotalAttempts((prev) => prev + 1);

    if (selectedOpt.katakana === currentSentence.katakana) {
      setScore((prev) => prev + 1);
      setFeedback('correct');
      setTimeout(() => {
        generateQuestion(activeDataSet);
      }, 2000);
    } else {
      setFeedback('incorrect');
      setTimeout(() => {
        generateQuestion(activeDataSet);
      }, 2000);
    }
  };

  if (!currentSentence) return <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center py-12 px-4">
      <div className="max-w-3xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Katakana Sentence Master
          </h1>
          <p className="mt-4 text-lg text-slate-400">
            Read the sentence and find the correct Katakana equivalent!
          </p>
        </div>

        <div className="bg-slate-800 shadow-2xl rounded-3xl p-8 border border-slate-700">
          
          <div className="mb-8 max-w-sm mx-auto">
             <label htmlFor="lesson-select" className="block text-sm font-medium text-slate-300 mb-2 text-center">
               Select a Lesson:
             </label>
             <select
               id="lesson-select"
               value={selectedLesson}
               onChange={handleLessonChange}
               className="w-full bg-slate-900 border border-slate-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-3 text-center mx-auto"
               disabled={feedback !== null}
             >
               {LESSONS.map((lesson) => (
                 <option key={lesson.value} value={lesson.value}>
                   {lesson.label}
                 </option>
               ))}
             </select>
          </div>

          <div className="flex justify-between items-center mb-8 max-w-sm mx-auto">
            <div className="text-slate-300">
              <span className="font-semibold text-lg text-indigo-400">Score:</span> {score} / {totalAttempts}
            </div>
            {totalAttempts > 0 && (
              <div className="text-sm text-slate-400">
                Accuracy: {Math.round((score / totalAttempts) * 100)}%
              </div>
            )}
          </div>

          <div className="flex flex-col items-center justify-center space-y-8 w-full">
            {/* Perbaikan Warning: min-h-[12rem] menjadi min-h-48 */}
            <div 
              className={`w-full min-h-48 p-6 flex flex-col items-center justify-center rounded-2xl shadow-inner transition-colors duration-300 text-center ${
                feedback === 'correct' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' :
                feedback === 'incorrect' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/50' :
                'bg-slate-700 text-white border border-slate-600'
              }`}
            >
               {feedback === 'correct' ? (
                 <>
                   <span className="text-3xl md:text-5xl font-bold leading-relaxed">{currentSentence.katakana}</span>
                   <span className="text-lg md:text-xl mt-4 text-emerald-200">Correct! ({currentSentence.meaning})</span>
                 </>
               ) : feedback === 'incorrect' ? (
                 <>
                   <span className="text-3xl md:text-5xl font-bold leading-relaxed">{currentSentence.katakana}</span>
                   <span className="text-lg md:text-xl mt-4 text-rose-200">The correct answer means: &quot;{currentSentence.meaning}&quot;</span>
                 </>
               ) : (
                 <>
                   <span className="text-3xl md:text-5xl font-bold leading-relaxed">{currentSentence.hiragana}</span>
                   <span className="text-lg md:text-xl mt-4 text-slate-300">({currentSentence.meaning})</span>
                 </>
               )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              {options.map((option, index) => {
                let buttonStyle = "bg-slate-700 hover:bg-slate-600 border-slate-600 text-white";
                
                if (feedback !== null) {
                    if (option.katakana === currentSentence.katakana) {
                        buttonStyle = "bg-emerald-600 border-emerald-500 text-white";
                    } else if (selectedAnswer?.katakana === option.katakana) {
                        buttonStyle = "bg-rose-600 border-rose-500 text-white";
                    } else {
                        buttonStyle = "bg-slate-800 border-slate-700 text-slate-500 opacity-50";
                    }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(option)}
                    disabled={feedback !== null}
                    
                    className={`py-6 px-4 text-xl md:text-2xl font-bold rounded-xl border-2 transition-all duration-200 min-h-24 wrap-break-word whitespace-normal ${buttonStyle}`}
                  >
                    {option.katakana}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}