'use client';

import { useState, useEffect, useCallback } from 'react';
import { kanaData, LESSONS, KanaCharacter } from '@/data/katakana';

export default function Home() {
  const [selectedLesson, setSelectedLesson] = useState(0); // 0 = all lessons
  const [activeDataSet, setActiveDataSet] = useState<KanaCharacter[]>(kanaData);
  const [currentCharacter, setCurrentCharacter] = useState<KanaCharacter | null>(null);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const getRandomCharacter = useCallback((dataset: KanaCharacter[]) => {
    if (dataset.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * dataset.length);
    return dataset[randomIndex];
  }, []);

  // Effect to handle lesson changes
  useEffect(() => {
    let newDataSet = kanaData;
    if (selectedLesson !== 0) {
      newDataSet = kanaData.filter((kana) => kana.lesson === selectedLesson);
    }
    setActiveDataSet(newDataSet);
    setCurrentCharacter(getRandomCharacter(newDataSet));
    // Reset score when changing lessons
    setScore(0);
    setTotalAttempts(0);
    setFeedback(null);
    setUserInput('');
  }, [selectedLesson, getRandomCharacter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCharacter || !userInput.trim() || feedback !== null) return;

    setTotalAttempts((prev) => prev + 1);

    if (userInput.trim().toLowerCase() === currentCharacter.romaji) {
      setScore((prev) => prev + 1);
      setFeedback('correct');
      setTimeout(() => {
        setFeedback(null);
        setCurrentCharacter(getRandomCharacter(activeDataSet));
        setUserInput('');
      }, 1500); // 1.5 seconds so user can see the katakana answer
    } else {
      setFeedback('incorrect');
      setTimeout(() => {
        setFeedback(null);
        setUserInput('');
      }, 1000);
    }
  };

  if (!currentCharacter) return <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Katakana Master
          </h1>
          <p className="mt-4 text-lg text-slate-400">
            Learn Katakana! (From Hiragana to Katakana)
          </p>
        </div>

        <div className="bg-slate-800 shadow-2xl rounded-3xl p-8 border border-slate-700">
          <div className="mb-8">
            <label
              htmlFor="lesson-select"
              className="block text-sm font-medium text-slate-300 mb-2"
            >
              Select a Lesson:
            </label>
            <select
              id="lesson-select"
              value={selectedLesson}
              onChange={(e) => setSelectedLesson(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-3"
            >
              {LESSONS.map((lesson) => (
                <option key={lesson.value} value={lesson.value}>
                  {lesson.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-between items-center mb-8">
            <div className="text-slate-300">
              <span className="font-semibold text-lg text-indigo-400">
                Score:
              </span>{" "}
              {score} / {totalAttempts}
            </div>
            {totalAttempts > 0 && (
              <div className="text-sm text-slate-400">
                Accuracy: {Math.round((score / totalAttempts) * 100)}%
              </div>
            )}
          </div>

          <div className="flex flex-col items-center justify-center space-y-8">
            <div
              className={`w-48 h-48 flex flex-col items-center justify-center rounded-2xl shadow-inner transition-colors duration-300 ${
                feedback === "correct"
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/50"
                  : feedback === "incorrect"
                    ? "bg-rose-500/20 text-rose-400 border border-rose-500/50"
                    : "bg-slate-700 text-white border border-slate-600"
              }`}
            >
              {feedback === "correct" ? (
                <>
                  <span className="text-7xl font-bold">
                    {currentCharacter.katakana}
                  </span>
                  <span className="text-sm mt-2 text-emerald-200">
                    Katakana for &apos;{currentCharacter.romaji}&apos;
                  </span>
                </>
              ) : (
                <span className="text-8xl font-bold">
                  {currentCharacter.hiragana}
                </span>
              )}
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <div>
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder={
                    feedback === "correct" ? "Correct!" : "Enter romaji"
                  }
                  className={`w-full px-5 py-4 bg-slate-900 border rounded-xl text-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-center transition-colors
                    ${feedback === "incorrect" ? "border-rose-500 focus:ring-rose-500" : "border-slate-600"}
                  `}
                  autoFocus
                  autoComplete="off"
                  disabled={feedback === "correct"}
                />
              </div>
              <button
                type="submit"
                disabled={feedback === "correct" || !userInput.trim()}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 disabled:text-slate-400 text-white font-bold py-4 px-8 rounded-xl transition duration-200"
              >
                Check Answer
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
