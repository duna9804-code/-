import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini instance
let aiClient: GoogleGenAI | null = null;
function getGeminiAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Q&A AI Explanation and Interactive Simulation Config Endpoint
app.post('/api/gemini/qna', async (req, res) => {
  try {
    const { title, question, chapter } = req.body;
    const ai = getGeminiAI();

    if (!ai) {
      // Clean fallback if API key is not present yet
      return res.json({
        answer: `[AI 화학 튜터 자동 해설]\n\n질문하신 "${title}"에 대한 핵심 원리입니다:\n\n1. **교과 핵심 원리**: 해당 내용은 ${chapter || '화학'} 단원의 핵심 평가 요소입니다.\n2. **개념 이해 포인트**: 비공유 전자쌍의 반발력, 르샤틀리에 평형 이동, 산-염기 중화 적정 또는 산화수 규칙을 연계하여 분석합니다.\n3. **오른쪽 인터랙티브 시뮬레이터**를 직접 조작하며 입자들의 거동과 수치 변화를 확인해 보세요!`,
        visualType: question?.includes('적정') || question?.includes('pH') ? 'titration' : 
                   question?.includes('평형') || question?.includes('압력') || question?.includes('르샤틀리에') ? 'equilibrium' :
                   question?.includes('농도') || question?.includes('희석') || question?.includes('몰') ? 'molarity' :
                   question?.includes('전지') || question?.includes('산화') || question?.includes('환원') ? 'redox' : 'vsepr',
        visualContext: {
          title: '관련 화학 인터랙티브 시각화',
          description: '슬라이더와 분자/이온 모델을 조작하여 개념을 시각적으로 탐구하세요.'
        }
      });
    }

    const prompt = `당신은 고등학교 2학년 화학 전문 AI 교사이자 장광익 선생님의 조교입니다.
학생이 다음과 같은 화학 질문을 하였습니다:
- 단원: ${chapter || '고2 화학'}
- 제목: ${title}
- 질문 내용: ${question}

다음 요구사항에 맞추어 JSON 형식으로 답변을 제공해 주세요:
1. answer: 학생의 눈높이에 맞춘 친절하고 명쾌한 단계별 개념 설명 및 수능/내신 시험 대비 꿀팁 (마크다운 포맷 적용)
2. visualType: 이 질문의 개념을 가장 잘 시각화할 수 있는 인터랙티브 시뮬레이터 타입 ('vsepr' | 'titration' | 'equilibrium' | 'molarity' | 'redox' 중 택1)
3. visualTitle: 시뮬레이터 카드에 표시할 제목
4. visualDescription: 시뮬레이터 조작 가이드 및 관찰 포인트`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: { type: Type.STRING },
            visualType: { type: Type.STRING, enum: ['vsepr', 'titration', 'equilibrium', 'molarity', 'redox'] },
            visualTitle: { type: Type.STRING },
            visualDescription: { type: Type.STRING }
          },
          required: ['answer', 'visualType', 'visualTitle', 'visualDescription']
        }
      }
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');
    res.json({
      answer: parsed.answer,
      visualType: parsed.visualType || 'vsepr',
      visualContext: {
        title: parsed.visualTitle,
        description: parsed.visualDescription
      }
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/qna:', error);
    res.status(500).json({ 
      error: 'AI 응답 생성 중 오류가 발생했습니다.',
      fallbackAnswer: '질문에 대한 답변을 생성하는 중 일시적인 연결 지연이 발생했습니다. 잠시 후 다시 시도해 주세요.'
    });
  }
});

// AI Quiz Generator Endpoint with step-by-step solution
app.post('/api/gemini/quiz', async (req, res) => {
  try {
    const { chapter, difficulty = '실전', count = 5 } = req.body;
    const ai = getGeminiAI();

    if (!ai) {
      // Fallback pre-crafted question set if API key is not yet set
      return res.json({
        questions: [
          {
            id: `ai-q-${Date.now()}-1`,
            chapterNum: 3,
            chapterTitle: chapter || '3단원. 화학 결합과 분자의 세계',
            questionNumber: 1,
            category: '수능기출',
            questionText: '다음은 2주기 원소 X~Z로 구성된 세 가지 분자에 대한 자료이다. X~Z의 모든 원자는 옥텟 규칙을 만족한다. 분자 (가) XZ₂, (나) YZ₃, (다) XZ₄ 중 결합각이 가장 큰 분자와 쌍극자 모멘트가 0인 분자의 짝으로 옳은 것은?',
            options: [
              '결합각 최대: (다), 쌍극자 모멘트 0: (가), (다)',
              '결합각 최대: (가), 쌍극자 모멘트 0: (가), (다)',
              '결합각 최대: (가), 쌍극자 모멘트 0: (나)',
              '결합각 최대: (나), 쌍극자 모멘트 0: (다)',
              '결합각 최대: (다), 쌍극자 모멘트 0: (나), (다)'
            ],
            correctAnswer: 1,
            explanation: '(가) CO₂(180°, 직선형, 무극성), (나) NF₃(102°, 삼각뿔형, 극성), (다) CF₄(109.5°, 정사면체, 무극성)입니다. 따라서 결합각이 가장 큰 분자는 (가) 180°이며, 쌍극자 모멘트가 0인 무극성 분자는 (가), (다)입니다.',
            keyConcept: '옥텟 규칙, VSEPR 결합각 비교, 대칭 구조와 쌍극자 모멘트 합',
            hint: '2주기 원소 중 옥텟을 만족하며 단일/이중결합을 형성하는 탄소(C), 질소(N), 산소(O), 플루오린(F)을 대입해 보세요.'
          },
          {
            id: `ai-q-${Date.now()}-2`,
            chapterNum: 4,
            chapterTitle: chapter || '4단원. 역동적인 화학 반응',
            questionNumber: 2,
            category: '내신빈출',
            questionText: '25℃에서 0.1M 아세트산(CH₃COOH) 수용액 20 mL를 0.1M 수산화 나트륨(NaOH) 표준 용액으로 적정할 때에 대한 설명으로 옳은 것만을 <보기>에서 있는 대로 고른 것은?',
            subContext: '<보기>\nㄱ. 적정 전 아세트산 수용액의 pH는 1이다.\nㄴ. 페놀프탈레인 용액을 지시약으로 사용하기에 적합하다.\nㄷ. 완전 중화 반응을 위해 필요한 NaOH 수용액의 부피는 20 mL이다.',
            options: [
              'ㄱ',
              'ㄴ',
              'ㄱ, ㄷ',
              'ㄴ, ㄷ',
              'ㄱ, ㄴ, ㄷ'
            ],
            correctAnswer: 3,
            explanation: 'ㄱ. 아세트산은 약산(이온화도 << 1)이므로 0.1M이라도 [H⁺] < 0.1M 이어서 pH > 1 입니다. (오답)\nㄴ. 약산-강염기 적정의 당량점은 약염기성(pH 8~9)이므로 변색 범위가 pH 8.2~10.0인 페놀프탈레인이 적합합니다. (정답)\nㄷ. nMV = n\'M\'V\' 공식에 의해 1 × 0.1M × 20mL = 1 × 0.1M × V\' 이므로 V\' = 20mL 입니다. (정답)',
            keyConcept: '약산-강염기 중화적정, 지시약 선택, nMV 양적 관계',
            hint: '아세트산이 약산이라 물에서 일부만 이온화된다는 점과 중화점에서의 액성을 떠올려 보세요.'
          }
        ]
      });
    }

    const prompt = `당신은 대한민국 대학수학능력시험 및 고2 화학 I 출제 위원입니다.
다음 조건에 부합하는 고품질 화학 객관식 5지선다 퀴즈 ${count}문항을 생성해 주세요:
- 출제 단원: ${chapter || '2학기 전범위(화학결합, 동적평형, 산염기, 산화환원)'}
- 난이도: ${difficulty} (기초 / 내신빈출 / 수능실전 / 킬러정복)

각 문항 요구사항:
1. questionText: 명확하고 정교한 수능/모의고사 스타일 발문
2. subContext: 필요 시 <보기> 또는 실험 조건 자료 (선택 사항)
3. options: 정확히 5개의 선택지 문자열 배열
4. correctAnswer: 정답의 인덱스 (0부터 4까지 중 정수)
5. explanation: 정답 및 각 선택지의 오답 이유를 명쾌하게 서술한 단계별 풀이
6. keyConcept: 이 문제에서 묻는 핵심 화학 개념
7. hint: 학생이 막혔을 때 참고할 1문장 힌트`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              questionText: { type: Type.STRING },
              subContext: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
              keyConcept: { type: Type.STRING },
              hint: { type: Type.STRING }
            },
            required: ['questionText', 'options', 'correctAnswer', 'explanation', 'keyConcept', 'hint']
          }
        }
      }
    });

    const parsedList = JSON.parse(response.text?.trim() || '[]');
    const formattedQuestions = parsedList.map((item: any, index: number) => ({
      id: `ai-gen-${Date.now()}-${index + 1}`,
      chapterNum: chapter?.includes('1') ? 1 : chapter?.includes('2') ? 2 : chapter?.includes('3') ? 3 : 4,
      chapterTitle: chapter || '화학 I 맞춤 실전',
      questionNumber: index + 1,
      category: difficulty === '킬러정복' ? '킬러정복' : difficulty === '수능실전' ? '수능기출' : '내신빈출',
      questionText: item.questionText,
      subContext: item.subContext,
      options: item.options,
      correctAnswer: item.correctAnswer,
      explanation: item.explanation,
      keyConcept: item.keyConcept,
      hint: item.hint
    }));

    res.json({ questions: formattedQuestions });
  } catch (error: any) {
    console.error('Error in /api/gemini/quiz:', error);
    res.status(500).json({ error: 'AI 문제 생성 중 오류가 발생했습니다.' });
  }
});

// Vite / Static Files Middleware setup
async function startApp() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`뻔뻔한 화학 교실 Server running on http://0.0.0.0:${PORT}`);
  });
}

startApp();
