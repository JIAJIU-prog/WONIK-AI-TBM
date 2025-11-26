import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle, XCircle, Loader2, RefreshCw } from 'lucide-react';

interface SafetyQuizProps {
  questions: QuizQuestion[];
  loading: boolean;
  onPass: () => void;
}

const SafetyQuiz: React.FC<SafetyQuizProps> = ({ questions, loading, onPass }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
        <p className="text-slate-600">AI가 안전 퀴즈를 생성하고 있습니다...</p>
      </div>
    );
  }

  if (questions.length === 0) {
      return <div className="text-center p-10">퀴즈를 불러올 수 없습니다.</div>;
  }

  const currentQuestion = questions[currentQIndex];

  // Safeguard: if currentQuestion is undefined, return null or a placeholder
  if (!currentQuestion) {
      return <div className="text-center p-10">오류: 문제를 불러올 수 없습니다.</div>;
  }

  const handleAnswer = (optionIndex: number) => {
    if (selectedOption !== null) return; // Prevent double click

    setSelectedOption(optionIndex);
    const correct = optionIndex === currentQuestion.correctIndex;
    setIsCorrect(correct);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (isCorrect) {
      if (currentQIndex < questions.length - 1) {
        // Next Question
        setCurrentQIndex(prev => prev + 1);
        setSelectedOption(null);
        setIsCorrect(null);
        setShowExplanation(false);
      } else {
        // Quiz Completed
        onPass();
      }
    } else {
      // Retry same question
      setSelectedOption(null);
      setIsCorrect(null);
      setShowExplanation(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex justify-between items-center mb-4">
         <h2 className="text-xl font-bold text-blue-900">안전 퀴즈 ({currentQIndex + 1}/{questions.length})</h2>
         <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-bold">오답 시 재풀이</span>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
        <h3 className="font-bold text-lg text-slate-800 mb-6 leading-relaxed">
          Q. {currentQuestion.question}
        </h3>

        <div className="space-y-3">
          {(currentQuestion.options || []).map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              disabled={selectedOption !== null}
              className={`w-full text-left p-4 rounded-lg border transition-all relative ${
                selectedOption === null 
                  ? 'border-slate-200 hover:bg-slate-50 hover:border-blue-300' 
                  : selectedOption === idx 
                    ? (isCorrect ? 'bg-green-50 border-green-500 ring-1 ring-green-500' : 'bg-red-50 border-red-500 ring-1 ring-red-500')
                    : (idx === currentQuestion.correctIndex && selectedOption !== null ? 'bg-green-50 border-green-500' : 'opacity-50')
              }`}
            >
              <span className={`font-medium ${selectedOption === idx ? (isCorrect ? 'text-green-800' : 'text-red-800') : 'text-slate-700'}`}>
                {idx + 1}. {option}
              </span>
              
              {selectedOption === idx && (
                 <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    {isCorrect ? <CheckCircle className="text-green-600 w-6 h-6" /> : <XCircle className="text-red-600 w-6 h-6" />}
                 </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {showExplanation && (
        <div className={`rounded-xl p-5 ${isCorrect ? 'bg-green-100' : 'bg-red-100'} animate-fade-in`}>
           <h4 className={`font-bold mb-2 flex items-center ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
             {isCorrect ? '정답입니다! 🎉' : '오답입니다. 다시 풀어보세요.'}
           </h4>
           <p className="text-sm text-slate-700 mb-4">{currentQuestion.explanation}</p>
           
           <button
             onClick={handleNext}
             className={`w-full py-3 rounded-lg font-bold text-white shadow-md flex items-center justify-center ${isCorrect ? 'bg-green-600 hover:bg-green-700' : 'bg-red-500 hover:bg-red-600'}`}
           >
             {isCorrect ? (currentQIndex < questions.length - 1 ? '다음 문제' : '퀴즈 완료 및 TBM 종료') : (
                 <>
                   <RefreshCw className="w-4 h-4 mr-2" /> 다시 풀기
                 </>
             )}
           </button>
        </div>
      )}
    </div>
  );
};

export default SafetyQuiz;