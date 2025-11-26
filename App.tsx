import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import TBMForm from './components/TBMForm';
import TBMExecution from './components/TBMExecution';
import { TBMData } from './types';
import { CheckCircle } from 'lucide-react';

type ViewState = 'DASHBOARD' | 'FORM' | 'EXECUTION' | 'COMPLETE';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('DASHBOARD');
  const [tbmData, setTBMData] = useState<TBMData | null>(null);

  const startTBM = () => setView('FORM');
  const cancelForm = () => setView('DASHBOARD');

  const submitForm = (data: TBMData) => {
    setTBMData(data);
    setView('EXECUTION');
  };

  const completeTBM = () => {
      setView('COMPLETE');
  };
  
  const handleBackToDashboard = () => {
      setTBMData(null);
      setView('DASHBOARD');
  }

  return (
    <div className="h-screen w-full bg-slate-100 flex justify-center">
      <div className="w-full max-w-md h-full bg-white shadow-2xl overflow-hidden relative">
        
        {view === 'DASHBOARD' && (
          <Dashboard onStartTBM={startTBM} />
        )}

        {view === 'FORM' && (
          <TBMForm onSubmit={submitForm} onCancel={cancelForm} />
        )}

        {view === 'EXECUTION' && tbmData && (
          <TBMExecution 
            data={tbmData} 
            onComplete={completeTBM} 
            onBack={() => setView('FORM')} // Allow going back to edit form
          />
        )}

        {view === 'COMPLETE' && (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-6 animate-fade-in bg-gradient-to-br from-blue-50 to-white">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-black text-slate-800">TBM 완료</h2>
                <p className="text-slate-600">
                    오늘도 안전한 작업을 위해 노력해주셔서 감사합니다.<br/>
                    이력이 성공적으로 저장되었습니다.
                </p>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 w-full">
                    <p className="text-sm text-slate-500 mb-1">작업 일시</p>
                    <p className="font-bold text-slate-800">{tbmData?.date ? new Date(tbmData.date).toLocaleString() : ''}</p>
                </div>
                <button 
                    onClick={handleBackToDashboard}
                    className="w-full bg-slate-800 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-slate-900 transition-transform active:scale-95"
                >
                    홈으로 이동
                </button>
            </div>
        )}

      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
        }
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default App;