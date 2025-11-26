import { GoogleGenAI, Type } from "@google/genai";
import { AIRiskAnalysis, QuizQuestion } from "../types";

// NOTE: In a real app, ensure process.env.API_KEY is handled securely. 
// For this demo, we assume the environment is set up to inject it or user provides it differently if using a proxy.
// Given the prompt restrictions, we assume process.env.API_KEY is available.

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeJobRisks = async (jobDetails: string, site: string): Promise<AIRiskAnalysis> => {
  try {
    const prompt = `
      Analyze the following construction/industrial job task: "${jobDetails}" at site "${site}".
      Identify 3 critical safety risks and 3 corresponding safety countermeasures.
      Return the response in JSON format with 'risks' (array of strings) and 'measures' (array of strings).
      Keep descriptions concise and suitable for a mobile screen.
      Language: Korean.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            risks: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            measures: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIRiskAnalysis;
    }
    throw new Error("No response from AI");
  } catch (error) {
    console.error("AI Analysis Error:", error);
    // Fallback for demo purposes if API fails or key is missing
    return {
      risks: ["작업 반경 내 충돌 위험", "작업 도구 낙하 위험", "비정형 작업으로 인한 부상 위험"],
      measures: ["신호수 배치 및 작업 반경 통제", "낙하물 방지망 설치", "작업 전 TBM 철저 이행 및 SOP 준수"]
    };
  }
};

export const generateSafetyQuiz = async (jobDetails: string): Promise<QuizQuestion[]> => {
  try {
    const prompt = `
      Create 3 multiple-choice safety quiz questions relevant to this job: "${jobDetails}".
      Each question should have 4 options and 1 correct answer.
      Return JSON.
      Language: Korean.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.INTEGER },
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as QuizQuestion[];
    }
    throw new Error("No quiz generated");
  } catch (error) {
    console.error("AI Quiz Error:", error);
    return [
      {
        id: 1,
        question: "작업 중 이상 징후 발생 시 가장 먼저 해야 할 행동은?",
        options: ["계속 작업한다", "작업을 중지하고 즉시 보고한다", "동료와 상의한다", "퇴근한다"],
        correctIndex: 1,
        explanation: "이상 징후 발생 시 즉시 작업을 중단하고 관리자에게 보고하여 조치를 받아야 합니다."
      },
      {
        id: 2,
        question: "높은 곳에서 작업 시 필수 보호구는?",
        options: ["보안경", "안전대(Safety Harness)", "귀마개", "방진마스크"],
        correctIndex: 1,
        explanation: "추락 위험이 있는 고소 작업 시에는 반드시 안전대를 착용하고 체결해야 합니다."
      },
      {
        id: 3,
        question: "TBM의 주된 목적이 아닌 것은?",
        options: ["작업 내용 공유", "위험 요인 파악", "휴식 시간 잡담", "안전 대책 수립"],
        correctIndex: 2,
        explanation: "TBM은 작업 전 안전을 확보하기 위한 회의입니다."
      }
    ];
  }
};