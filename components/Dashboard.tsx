import React from 'react';
import { AccidentCase } from '../types';
import { Plus, Calendar, AlertTriangle, ChevronRight } from 'lucide-react';
import { Safety3D } from './Safety3D';

interface DashboardProps {
  onStartTBM: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onStartTBM }) => {
  const today = new Date();
  const currentMonth = today.getMonth() + 1;

  // Mock Data for "Accident of the Month"
  const accidentCase: AccidentCase = {
    title: "사다리 작업 중 추락",
    date: "2024-03-15",
    cause: "A형 사다리 최상단 발판 작업 중 중심을 잃고 추락",
    measure: "사다리 작업 시 2인 1조 작업 준수 및 최상단 작업 금지, 안전모 턱끈 체결 철저",
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto pb-20">
      {/* Header */}
      <header className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-900 rounded-md flex items-center justify-center text-white font-bold text-xs">
            WH
          </div>
          <h1 className="text-xl font-bold text-slate-800">원익홀딩스 <span className="text-blue-600">AI TBM</span></h1>
        </div>
        <div className="text-xs text-slate-500 font-medium">
          {today.toLocaleDateString()}
        </div>
      </header>

      <div className="p-4 space-y-6 max-w-md mx-auto w-full">
        <Safety3D />
        
        {/* Start Button */}
        <button
          onClick={onStartTBM}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 rounded-xl shadow-lg flex items-center justify-between hover:from-blue-700 hover:to-indigo-800 transition-all transform active:scale-95 group"
        >
          <div className="flex flex-col items-start">
            <span className="text-lg font-bold">AI TBM 시작하기</span>
            <span className="text-blue-100 text-sm">오늘의 작업 안전을 시작하세요</span>
          </div>
          <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition-colors">
            <Plus className="w-6 h-6" />
          </div>
        </button>

        {/* Accident Case of the Month */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-red-50 p-3 border-b border-red-100 flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h2 className="font-bold text-red-700">이달의 중대재해 사례 ({currentMonth}월)</h2>
          </div>
          <div className="p-4">
            <h3 className="font-bold text-slate-800 mb-2">{accidentCase.title}</h3>
            <div className="space-y-3 text-sm">
              <div className="bg-slate-50 p-3 rounded-lg">
                <span className="text-xs font-bold text-slate-500 block mb-1">원인</span>
                <p className="text-slate-700">{accidentCase.cause}</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <span className="text-xs font-bold text-green-600 block mb-1">대책</span>
                <p className="text-slate-700">{accidentCase.measure}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Simple Monthly Calendar View */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-800 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-blue-500" />
              {currentMonth}월 안전 캘린더
            </h2>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-sm">
            {['일', '월', '화', '수', '목', '금', '토'].map((day, i) => (
              <div key={day} className={`text-xs font-bold ${i === 0 ? 'text-red-500' : 'text-slate-400'}`}>{day}</div>
            ))}
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className={`p-2 rounded-lg ${i + 1 === today.getDate() ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-50 text-slate-600'}`}>
                {i + 1}
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center text-xs text-slate-500">
             <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div> 무재해
             <div className="w-2 h-2 rounded-full bg-red-500 mx-2"></div> 재해
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;