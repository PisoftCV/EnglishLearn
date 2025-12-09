import React, { useState } from 'react';
import { UnitData } from '../types';
import { Button } from './Button';

interface QuizProps {
  unit: UnitData;
  onFinish?: () => void;
}

type QuizMode = 'VOCAB' | 'CLOZE' | 'COMPREHENSION' | null;

export const Quiz: React.FC<QuizProps> = ({ unit, onFinish }) => {
  const [mode, setMode] = useState<QuizMode>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);

  // --- Question Generators ---
  const getVocabQuestions = () => {
    const shuffled = [...unit.vocabulary].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 10).map(item => {
      const distractors = unit.vocabulary
        .filter(v => v.en !== item.en)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(v => v.cn);
      const options = [...distractors, item.cn].sort(() => 0.5 - Math.random());
      return {
        type: 'VOCAB',
        prompt: "Select the correct meaning:",
        mainText: item.en,
        correct: item.cn,
        options
      };
    });
  };

  const getClozeQuestions = () => {
    const questions = unit.cloze || [];
    return questions.map(q => ({
        type: 'CLOZE',
        prompt: "Complete the sentence:",
        mainText: q.question,
        correct: q.answer,
        options: q.options.sort(() => 0.5 - Math.random())
    }));
  };

  const getCompQuestions = () => {
    const questions = unit.comprehension || [];
    return questions.map(q => ({
        type: 'COMPREHENSION',
        prompt: "Read carefully and answer:",
        passage: q.passage,
        mainText: q.question,
        correct: q.answer,
        options: q.options.sort(() => 0.5 - Math.random())
    }));
  };

  const startQuiz = (selectedMode: QuizMode) => {
    let qs: any[] = [];
    if (selectedMode === 'VOCAB') qs = getVocabQuestions();
    if (selectedMode === 'CLOZE') qs = getClozeQuestions();
    if (selectedMode === 'COMPREHENSION') qs = getCompQuestions();

    if (qs.length === 0) {
      alert("No questions available for this mode yet.");
      return;
    }

    setQuestions(qs);
    setMode(selectedMode);
    setCurrentIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswerChecked(false);
  };

  const handleSelect = (option: string) => {
    if (isAnswerChecked) return;
    setSelectedOption(option);
  };

  const handleCheck = () => {
    setIsAnswerChecked(true);
    if (selectedOption === questions[currentIndex].correct) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
      setSelectedOption(null);
      setIsAnswerChecked(false);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setMode(null);
    setQuestions([]);
    setScore(0);
    setCurrentIndex(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswerChecked(false);
  };

  // Mode Selection Screen
  if (!mode) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 py-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">Practice Mode</h2>
          <p className="text-lg text-gray-500 mt-3">Select a challenge to test your knowledge.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
          <button 
            onClick={() => startQuiz('VOCAB')}
            className="group flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm border-2 border-transparent hover:border-blue-500 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform">📚</div>
            <h3 className="font-bold text-xl text-gray-900">Vocabulary</h3>
            <p className="text-gray-500 mt-2 text-center">Match English words to their meanings</p>
          </button>

          <button 
            onClick={() => startQuiz('CLOZE')}
            className="group flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm border-2 border-transparent hover:border-green-500 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform">✍️</div>
            <h3 className="font-bold text-xl text-gray-900">Fill in Blanks</h3>
            <p className="text-gray-500 mt-2 text-center">Choose the correct words to complete sentences</p>
          </button>

          <button 
            onClick={() => startQuiz('COMPREHENSION')}
            className="group flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm border-2 border-transparent hover:border-purple-500 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform">🧠</div>
            <h3 className="font-bold text-xl text-gray-900">Reading</h3>
            <p className="text-gray-500 mt-2 text-center">Read short passages and answer questions</p>
          </button>
        </div>
      </div>
    );
  }

  // Result Screen
  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    let message = "Keep practicing!";
    if (percentage >= 80) message = "Excellent work!";
    else if (percentage >= 60) message = "Good job!";

    return (
      <div className="bg-white rounded-2xl p-10 text-center shadow-lg border border-gray-100 max-w-2xl mx-auto mt-8">
        <div className="mb-8">
          <div className={`w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6 ${
            percentage >= 80 ? 'bg-yellow-100 text-6xl' : 'bg-blue-100 text-6xl'
          }`}>
            {percentage >= 80 ? '🏆' : '🎯'}
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{message}</h2>
          <p className="text-gray-500 text-lg">You scored <span className="font-bold text-gray-900">{score}</span> out of {questions.length}</p>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-4 mb-8 overflow-hidden">
          <div className="bg-blue-600 h-4 rounded-full transition-all duration-1000" style={{ width: `${percentage}%` }}></div>
        </div>
        <div className="flex justify-center gap-4">
           <Button onClick={handleReset} variant="outline" size="lg">Try Another Mode</Button>
           {onFinish && <Button onClick={onFinish} size="lg">Finish Review</Button>}
        </div>
      </div>
    );
  }

  // Question Screen
  const currentQ = questions[currentIndex];
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mt-4">
      {/* Header with Progress */}
      <div className={`p-6 text-white ${
        mode === 'VOCAB' ? 'bg-blue-600' :
        mode === 'CLOZE' ? 'bg-green-600' : 'bg-purple-600'
      }`}>
        <div className="flex justify-between items-center mb-4">
            <button onClick={handleReset} className="text-white/80 hover:text-white text-sm font-medium flex items-center gap-1">
              <span>✕</span> Quit
            </button>
            <span className="font-mono bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              {currentIndex + 1} / {questions.length}
            </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-black/20 rounded-full h-1.5 mb-2">
            <div 
              className="bg-white/90 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
        </div>

        <h3 className="text-2xl font-bold mt-2">
            {mode === 'VOCAB' && 'Vocabulary Quiz'}
            {mode === 'CLOZE' && 'Fill in the Blank'}
            {mode === 'COMPREHENSION' && 'Reading Comprehension'}
        </h3>
      </div>
      
      <div className="p-8 md:p-10">
        <div className="mb-10">
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-3 font-bold">{currentQ.prompt}</p>
          
          {currentQ.passage && (
            <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 mb-6 text-left text-gray-800 leading-relaxed text-lg shadow-inner">
                {currentQ.passage}
            </div>
          )}

          <h2 className="text-3xl font-extrabold text-gray-900 leading-snug">
            {currentQ.mainText}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {currentQ.options.map((option: string, idx: number) => {
            let btnClass = "border-2 p-5 rounded-xl text-left transition-all font-medium text-xl shadow-sm hover:shadow-md ";
            
            if (isAnswerChecked) {
              if (option === currentQ.correct) btnClass += "bg-green-50 border-green-500 text-green-800 ring-1 ring-green-500";
              else if (option === selectedOption) btnClass += "bg-red-50 border-red-500 text-red-800";
              else btnClass += "border-gray-100 text-gray-400 opacity-60";
            } else {
              if (selectedOption === option) btnClass += "border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500 transform scale-[1.01]";
              else btnClass += "border-gray-200 hover:border-blue-300 hover:bg-gray-50 text-gray-700 hover:-translate-y-0.5";
            }

            return (
              <button
                key={idx}
                className={btnClass}
                onClick={() => handleSelect(option)}
                disabled={isAnswerChecked}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="mt-10 pt-6 border-t border-gray-100 flex justify-end">
          {!isAnswerChecked ? (
            <Button onClick={handleCheck} disabled={!selectedOption} size="lg" className="w-full sm:w-auto text-lg px-8">
              Check Answer
            </Button>
          ) : (
            <Button onClick={handleNext} variant={mode === 'CLOZE' ? 'secondary' : 'primary'} size="lg" className="w-full sm:w-auto text-lg px-8 animate-bounce-subtle">
              {currentIndex === questions.length - 1 ? "Finish Quiz" : "Next Question →"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};