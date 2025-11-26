import React, { useState, useEffect } from 'react';
import { SiteLocation, JobGrade, Season, TBMData } from '../types';
import { MapPin, Briefcase, User, Calendar, AlertCircle } from 'lucide-react';

interface TBMFormProps {
  onSubmit: (data: TBMData) => void;
  onCancel: () => void;
}

const TBMForm: React.FC<TBMFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Partial<TBMData>>({
    attendees: 0,
    jobDetails: '',
    leader: '',
  });

  const [dateStr, setDateStr] = useState('');
  const [season, setSeason] = useState<Season>(Season.GENERAL);

  useEffect(() => {
    const now = new Date();
    // Auto-set date string
    const isoString = now.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
    setDateStr(isoString);

    // Auto-detect season
    const month = now.getMonth() + 1;
    let currentSeason = Season.GENERAL;
    if (month >= 12 || month <= 2) currentSeason = Season.WINTER;
    else if (month >= 6 && month <= 8) currentSeason = Season.SUMMER;
    
    setSeason(currentSeason);
    setFormData(prev => ({ ...prev, date: now.toISOString(), season: currentSeason }));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.site && formData.jobGrade && formData.jobDetails && formData.leader && formData.attendees && dateStr) {
      onSubmit({
        ...formData,
        date: new Date(dateStr).toISOString(),
      } as TBMData);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white max-w-md mx-auto">
      <div className="p-4 border-b flex items-center">
        <button onClick={onCancel} className="text-slate-500 mr-4">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="text-lg font-bold">TBM 작업 등록</h2>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* Read Only Info */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
             <label className="text-xs text-slate-500 block mb-1">작업 일시 (자동)</label>
             <div className="font-semibold text-sm text-slate-800 flex items-center">
               <Calendar className="w-3 h-3 mr-1" />
               {dateStr.replace('T', ' ')}
             </div>
           </div>
           <div className={`p-3 rounded-lg border flex items-center justify-between ${season === Season.WINTER ? 'bg-blue-50 border-blue-100 text-blue-700' : season === Season.SUMMER ? 'bg-red-50 border-red-100 text-red-700' : 'bg-green-50 border-green-100 text-green-700'}`}>
             <div>
               <label className="text-xs opacity-70 block mb-1">절기 (자동)</label>
               <div className="font-bold text-sm">{season}</div>
             </div>
             {season === Season.WINTER && <span className="text-2xl">❄️</span>}
             {season === Season.SUMMER && <span className="text-2xl">☀️</span>}
           </div>
        </div>

        {/* Site Selection */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
            <MapPin className="w-4 h-4 mr-1 text-blue-600" /> 사업장(현장) 선택
          </label>
          <div className="grid grid-cols-3 gap-2">
            {Object.values(SiteLocation).map((site) => (
              <button
                key={site}
                type="button"
                onClick={() => setFormData({ ...formData, site })}
                className={`py-2 px-1 text-sm rounded-md border ${
                  formData.site === site
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                } transition-all`}
              >
                {site}
              </button>
            ))}
          </div>
        </div>

        {/* Job Grade */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
            <AlertCircle className="w-4 h-4 mr-1 text-orange-500" /> 작업 등급
          </label>
          <div className="flex gap-4">
             {Object.values(JobGrade).map(grade => (
               <label key={grade} className={`flex-1 cursor-pointer border rounded-xl p-3 flex items-center justify-center transition-all ${formData.jobGrade === grade ? (grade === JobGrade.DANGEROUS ? 'bg-red-50 border-red-500 text-red-700 ring-1 ring-red-500' : 'bg-blue-50 border-blue-500 text-blue-700 ring-1 ring-blue-500') : 'border-slate-200 text-slate-500'}`}>
                 <input 
                    type="radio" 
                    name="jobGrade" 
                    className="hidden" 
                    checked={formData.jobGrade === grade} 
                    onChange={() => setFormData({...formData, jobGrade: grade})}
                 />
                 <span className="font-bold">{grade}</span>
               </label>
             ))}
          </div>
        </div>

        {/* Leader & Attendees */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">TBM 리더</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                required
                className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="성명 입력"
                value={formData.leader}
                onChange={(e) => setFormData({ ...formData, leader: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">참석 인원</label>
            <input
              type="number"
              min="1"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="명"
              value={formData.attendees || ''}
              onChange={(e) => setFormData({ ...formData, attendees: parseInt(e.target.value) })}
            />
          </div>
        </div>

        {/* Job Details */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
             <Briefcase className="w-4 h-4 mr-1 text-slate-600" /> 작업 내용 상세
          </label>
          <textarea
            required
            rows={4}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
            placeholder="구체적인 작업 내용과 장비를 입력해주세요. (예: 2층 배관 용접 작업, 사다리 사용)"
            value={formData.jobDetails}
            onChange={(e) => setFormData({ ...formData, jobDetails: e.target.value })}
          />
          <p className="text-xs text-slate-400 mt-1">* 상세히 입력할수록 AI의 위험성 평가가 정확해집니다.</p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-blue-700 transition-colors mt-auto"
        >
          저장하고 TBM 시작
        </button>

      </form>
    </div>
  );
};

export default TBMForm;