import React, { useState, useEffect } from 'react';
import { TBMData, Season, EMERGENCY_CONTACTS, QuizQuestion } from '../types';
import { analyzeJobRisks, generateSafetyQuiz } from '../services/geminiService';
import { Check, Shield, AlertTriangle, Phone, FileText, Activity, Megaphone, ArrowRight, Loader2, ArrowLeft, MapPin, HardHat, Footprints, Component, User } from 'lucide-react';
import SafetyQuiz from './SafetyQuiz';

interface TBMExecutionProps {
  data: TBMData;
  onComplete: () => void;
  onBack: () => void;
}

enum Step {
  INTRO = 0,
  HEALTH = 1,
  PPE = 2,
  AI_ANALYSIS = 3,
  EMERGENCY = 4,
  STRETCHING = 5,
  DOCS = 6,
  CHECK_POINTS = 7,
  SLOGAN = 8,
  QUIZ = 9,
}

// Safety Sign Component (Mandatory Action - Blue Circle)
const SafetySign: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <div className="flex flex-col items-center group cursor-pointer">
    <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center shadow-md border-4 border-white ring-2 ring-blue-600 group-hover:bg-blue-700 transition-colors mb-2">
      <div className="text-white transform scale-125">
        {icon}
      </div>
    </div>
    <span className="text-sm font-bold text-slate-700 text-center">{label}</span>
  </div>
);

const TBMExecution: React.FC<TBMExecutionProps> = ({ data, onComplete, onBack }) => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.INTRO);
  const [loadingAI, setLoadingAI] = useState(false);
  const [riskData, setRiskData] = useState<{ risks: string[], measures: string[] } | null>(null);
  const [quizData, setQuizData] = useState<QuizQuestion[]>([]);
  const [loadingQuiz, setLoadingQuiz] = useState(false);

  // Daily Slogan Logic
  const slogans = [
      "안전은 생명입니다, 타협하지 맙시다!",
      "보호구 착용은 선택이 아닌 필수입니다!",
      "오늘도 안전하게, 내일도 행복하게!",
      "설마하는 방심속에 예고없는 사고온다!",
      "정리정돈 잘된곳에 안전사고 사라진다!"
  ];
  const todaySlogan = slogans[new Date().getDate() % slogans.length];

  useEffect(() => {
    const fetchAI = async () => {
      setLoadingAI(true);
      const result = await analyzeJobRisks(data.jobDetails, data.site);
      setRiskData(result);
      setLoadingAI(false);
    };

    const fetchQuiz = async () => {
        setLoadingQuiz(true);
        const quiz = await generateSafetyQuiz(data.jobDetails);
        setQuizData(quiz);
        setLoadingQuiz(false);
    }

    if (!riskData) fetchAI();
    if (quizData.length === 0) fetchQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nextStep = () => {
    if (currentStep < Step.QUIZ) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
      if (currentStep > Step.INTRO) {
          setCurrentStep(prev => prev - 1);
      } else {
          onBack();
      }
  }

  // Render Functions for Steps
  const renderContent = () => {
    switch (currentStep) {
      case Step.INTRO:
        return (
          <div className="text-center space-y-6 animate-fade-in">
             <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Megaphone className="w-10 h-10 text-blue-600" />
             </div>
             <h2 className="text-2xl font-bold text-slate-800">TBM을 시작합니다</h2>
             <div className="bg-slate-50 p-6 rounded-xl text-left border border-slate-200 shadow-sm">
                <p className="mb-2"><span className="font-bold text-slate-600">리더:</span> {data.leader}</p>
                <p className="mb-2"><span className="font-bold text-slate-600">현장:</span> {data.site}</p>
                <p className="mb-2"><span className="font-bold text-slate-600">작업:</span> {data.jobDetails}</p>
                <p className="mb-2"><span className="font-bold text-slate-600">인원:</span> {data.attendees}명</p>
             </div>
             <p className="text-slate-600">팀원들과 서로 인사를 나누고<br/>오늘의 안전을 다짐합시다.</p>
          </div>
        );
      
      case Step.HEALTH:
        return (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-xl font-bold flex items-center justify-center"><Activity className="mr-2 text-red-500" /> 건강 상태 확인</h2>
             <div className="bg-white border-2 border-slate-100 rounded-xl p-6 shadow-sm">
                <h3 className="font-bold text-lg mb-4 text-center border-b pb-2">
                    {data.season === Season.WINTER ? '❄️ 동절기 체크포인트' : 
                     data.season === Season.SUMMER ? '☀️ 하절기 체크포인트' : '😊 일반 건강 체크'}
                </h3>
                <ul className="space-y-3 text-slate-700">
                    <li className="flex items-start"><Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" /> 음주 여부 및 숙취 확인</li>
                    <li className="flex items-start"><Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" /> 혈압 등 기초 건강 상태</li>
                    {data.season === Season.WINTER && <li className="flex items-start"><Check className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0" /> 저체온증 및 동상 예방 복장</li>}
                    {data.season === Season.SUMMER && <li className="flex items-start"><Check className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" /> 온열질환 증상 (어지러움 등) 확인</li>}
                </ul>
             </div>
             <p className="text-center text-sm text-slate-500">건강 이상자는 즉시 작업에서 배제하거나 휴식을 취하게 하십시오.</p>
          </div>
        );

      case Step.PPE:
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-xl font-bold flex items-center justify-center"><Shield className="mr-2 text-blue-600" /> 보호구 착용 확인</h2>
            <p className="text-center text-sm text-slate-500 mb-2">필수 안전 보호구를 착용했는지 서로 확인하세요.</p>
            
            <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                <SafetySign icon={<HardHat size={32} />} label="안전모 (턱끈)" />
                <SafetySign icon={<Footprints size={32} />} label="안전화" />
                <SafetySign icon={<Component size={32} />} label="안전벨트" />
                <SafetySign icon={<User size={32} />} label="각반/장갑" />
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 text-sm mt-4">
                <span className="font-bold text-yellow-800 block mb-1 flex items-center"><AlertTriangle className="w-4 h-4 mr-1"/> 추가 보호구 확인</span>
                <p>내화학복, 방독마스크, 공기호흡기 등 해당 작업({data.jobDetails})에 특화된 보호구가 필요한지 반드시 확인하십시오.</p>
            </div>
          </div>
        );

      case Step.AI_ANALYSIS:
        return (
          <div className="space-y-4 h-full flex flex-col animate-fade-in">
             <div className="flex items-center justify-center mb-2">
                 <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">AI 위험성 평가</div>
             </div>
             
             {loadingAI ? (
                 <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                     <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                     <p className="text-slate-600 animate-pulse">작업 내용을 분석 중입니다...</p>
                 </div>
             ) : (
                 <div className="space-y-4 overflow-y-auto pb-4">
                     <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg shadow-sm">
                         <h3 className="font-bold text-red-700 flex items-center mb-3"><AlertTriangle className="w-5 h-5 mr-2" /> 주요 위험 요인</h3>
                         <ul className="space-y-2">
                             {(riskData?.risks || []).map((risk, idx) => (
                                 <li key={idx} className="flex items-start text-sm text-red-900">
                                     <span className="bg-red-200 text-red-800 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 flex-shrink-0">{idx+1}</span>
                                     {risk}
                                 </li>
                             ))}
                         </ul>
                     </div>

                     <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg shadow-sm">
                         <h3 className="font-bold text-green-700 flex items-center mb-3"><Shield className="w-5 h-5 mr-2" /> 안전 대책</h3>
                         <ul className="space-y-2">
                             {(riskData?.measures || []).map((measure, idx) => (
                                 <li key={idx} className="flex items-start text-sm text-green-900">
                                     <span className="bg-green-200 text-green-800 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 flex-shrink-0">{idx+1}</span>
                                     {measure}
                                 </li>
                             ))}
                         </ul>
                     </div>
                     <p className="text-center text-xs text-slate-400">Gemini 2.5 AI가 분석한 결과입니다.</p>
                 </div>
             )}
          </div>
        );

      case Step.EMERGENCY:
        return (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-xl font-bold flex items-center justify-center text-slate-800"><Phone className="mr-2 text-green-600" /> 비상 연락망 및 집결지</h2>
             
             <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
                <div className="bg-slate-100 p-3 text-center font-bold text-slate-700">현장 비상 연락처 ({data.site})</div>
                <div className="p-8 text-center">
                    <div className="text-3xl font-black text-blue-600 tracking-wider">
                        {EMERGENCY_CONTACTS[data.site]}
                    </div>
                    <p className="text-sm text-slate-500 mt-2">터치하여 전화걸기 (모바일)</p>
                </div>
             </div>

             <div className="bg-orange-50 p-5 rounded-xl border border-orange-200">
                 <h3 className="font-bold text-orange-800 mb-2 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" /> 비상 집결지
                 </h3>
                 <p className="text-orange-900 font-medium text-center text-lg">"현장 내 지정된 안전 집결지"</p>
                 <p className="text-xs text-orange-700 text-center mt-2">(유도 표지를 확인하세요)</p>
             </div>
          </div>
        );

      case Step.STRETCHING:
        return (
            <div className="space-y-4 animate-fade-in">
                <h2 className="text-xl font-bold flex items-center justify-center"><Activity className="mr-2 text-purple-500" /> 스트레칭 (10분)</h2>
                <div className="space-y-2 text-slate-700">
                    {[
                        "목 운동 (좌우 회전)",
                        "어깨/팔 크게 돌리기",
                        "허리/옆구리 굽히기 및 돌리기",
                        "무릎/다리 굽혀 펴기",
                        "손목/발목 털기 및 심호흡"
                    ].map((motion, i) => (
                        <div key={i} className="flex items-center bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold mr-3">{i+1}</div>
                            <span>{motion}</span>
                        </div>
                    ))}
                </div>
                <img src="https://picsum.photos/seed/stretching/400/200" alt="Stretching Guide" className="w-full rounded-xl object-cover h-40 opacity-90" />
            </div>
        );

      case Step.DOCS:
          return (
              <div className="space-y-5 animate-fade-in">
                  <h2 className="text-xl font-bold flex items-center justify-center"><FileText className="mr-2 text-slate-600" /> 필수 서류 및 현황판</h2>
                  <div className="bg-blue-50 p-5 rounded-xl border border-blue-200">
                      <h3 className="font-bold text-blue-800 mb-3 border-b border-blue-200 pb-2">✅ 현장 비치 필수 서류</h3>
                      <ul className="space-y-3">
                          <li className="flex items-center text-blue-900 font-medium">
                              <Check className="w-5 h-5 mr-2 text-blue-500" /> 위험작업 허가서
                          </li>
                          <li className="flex items-center text-blue-900 font-medium">
                              <Check className="w-5 h-5 mr-2 text-blue-500" /> 표준작업 절차서 (SOP)
                          </li>
                           <li className="flex items-center text-blue-900 font-medium">
                              <Check className="w-5 h-5 mr-2 text-blue-500" /> 일일 위험성평가 (DRI)
                          </li>
                      </ul>
                  </div>
                  <div className="bg-slate-100 p-4 rounded-lg text-center text-sm text-slate-600">
                      작업 현황판에 위 서류가 올바르게 부착되었는지 확인하십시오.
                  </div>
              </div>
          );

      case Step.CHECK_POINTS:
          return (
              <div className="space-y-6 animate-fade-in">
                  <h2 className="text-xl font-bold text-center">중점 점검 항목</h2>
                  <div className="space-y-4">
                      {[
                          "안전담당자 교육 이수 여부 확인",
                          "위험작업 허가서 내용과 실제 작업 일치 여부",
                          "작업자 건강상태 재확인",
                          "공구 및 장비 사전 점검 완료 여부"
                      ].map((item, i) => (
                          <label key={i} className="flex items-start p-4 bg-white border rounded-xl shadow-sm cursor-pointer hover:bg-slate-50">
                              <input type="checkbox" className="w-5 h-5 text-blue-600 mt-0.5" />
                              <span className="ml-3 text-slate-700 leading-tight">{item}</span>
                          </label>
                      ))}
                  </div>
                  <p className="text-xs text-red-500 text-center font-bold">* 관리자(리더)는 위 항목을 반드시 육안으로 확인하십시오.</p>
              </div>
          );

       case Step.SLOGAN:
           return (
               <div className="flex flex-col items-center justify-center h-full space-y-8 animate-fade-in">
                   <h2 className="text-xl font-bold text-slate-400 uppercase tracking-widest">Safety Slogan</h2>
                   <div className="text-center">
                       <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-xl transform rotate-1 hover:rotate-0 transition-transform duration-300">
                           <h3 className="text-2xl font-black leading-relaxed break-keep">
                               "{todaySlogan}"
                           </h3>
                       </div>
                       <p className="mt-4 text-slate-600 font-medium">다함께 3회 제창!</p>
                   </div>
               </div>
           );

       case Step.QUIZ:
           return (
               <SafetyQuiz 
                questions={quizData} 
                loading={loadingQuiz} 
                onPass={onComplete} 
               />
           );

      default:
        return null;
    }
  };

  const steps = [
      "인사", "건강", "보호구", "위험성", "비상", "체조", "서류", "점검", "구호", "퀴즈"
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 max-w-md mx-auto relative">
      {/* Progress Bar */}
      <div className="bg-white pt-4 pb-2 px-2 sticky top-0 z-10 shadow-sm">
        <div className="flex justify-between text-xs text-slate-400 mb-2 px-2">
            <span>진행률</span>
            <span>{currentStep + 1} / {steps.length}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
            <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
        </div>
        <div className="flex overflow-x-auto mt-3 pb-2 no-scrollbar space-x-4 px-2">
            {steps.map((label, idx) => (
                <span key={idx} className={`text-xs whitespace-nowrap font-medium ${idx === currentStep ? 'text-blue-600' : 'text-slate-300'}`}>
                    {label}
                </span>
            ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-5 pb-24">
        {renderContent()}
      </div>

      {/* Footer Navigation */}
      <div className="absolute bottom-0 left-0 w-full bg-white border-t p-4 flex justify-between items-center shadow-lg">
        <button 
            onClick={prevStep}
            className="px-6 py-3 rounded-lg text-slate-600 font-bold hover:bg-slate-100 flex items-center"
        >
            <ArrowLeft className="w-5 h-5 mr-1" /> 이전
        </button>
        
        {currentStep !== Step.QUIZ && (
            <button 
                onClick={nextStep}
                disabled={currentStep === Step.AI_ANALYSIS && loadingAI}
                className={`px-8 py-3 rounded-lg bg-blue-600 text-white font-bold shadow-md flex items-center ${
                    (currentStep === Step.AI_ANALYSIS && loadingAI) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'
                }`}
            >
                다음 <ArrowRight className="w-5 h-5 ml-1" />
            </button>
        )}
      </div>
    </div>
  );
};

export default TBMExecution;