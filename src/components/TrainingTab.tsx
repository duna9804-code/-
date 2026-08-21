import React, { useState } from 'react';
import { 
  WorksheetItem, 
  QuizQuestion, 
  UserProfile, 
  PastExamItem 
} from '../types';
import { WORKSHEETS, QUIZ_QUESTIONS, PAST_EXAM_ITEMS } from '../data/mockData';
import { PAST_EXAM_PROBLEMS } from '../data/pastExamProblems';
import { PastExamViewer } from './PastExamViewer';
import { 
  Download, 
  HelpCircle, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  Clock, 
  Play, 
  ExternalLink, 
  Sparkles, 
  Filter,
  FileText,
  BookOpen,
  UploadCloud,
  Timer,
  Volume2,
  BrainCircuit,
  Award,
  Layers,
  GraduationCap
} from 'lucide-react';

interface TrainingTabProps {
  onStartQuiz: (questions: QuizQuestion[], durationMinutes?: number) => void;
  user: UserProfile | null;
}

export const TrainingTab: React.FC<TrainingTabProps> = ({
  onStartQuiz
}) => {
  // Main Top Segment: 'pastExamViewer' (단원별 기출문제 & 정밀 해설) vs 'pastExams' (자료실 & 활동지) vs 'aiProblems' (AI 생성 문제 & 타이머 모의고사)
  const [mainSegment, setMainSegment] = useState<'pastExamViewer' | 'pastExams' | 'aiProblems'>('pastExamViewer');

  // Past Exam Filter
  const [pastExamList, setPastExamList] = useState<PastExamItem[]>(PAST_EXAM_ITEMS);
  const [selectedPastDifficulty, setSelectedPastDifficulty] = useState<string>('전체');

  // AI Quiz Generator Settings
  const [selectedChapter, setSelectedChapter] = useState<string>('2학기 전범위 (3·4단원)');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'기본' | '내신' | '실전' | '킬러정복'>('실전');
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [timerDuration, setTimerDuration] = useState<number>(10); // in minutes
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Bank Toggle State
  const [toggledAnswers, setToggledAnswers] = useState<{ [qId: string]: boolean }>({});
  const [selectedChapterNum, setSelectedChapterNum] = useState<number | 'all'>('all');

  const filteredPastExams = pastExamList.filter(item => {
    return selectedPastDifficulty === '전체' || item.difficulty === selectedPastDifficulty;
  });

  const filteredQuestions = selectedChapterNum === 'all'
    ? QUIZ_QUESTIONS
    : QUIZ_QUESTIONS.filter(q => q.chapterNum === selectedChapterNum);

  const toggleAnswer = (qId: string) => {
    setToggledAnswers(prev => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const handleDownloadFile = (item: PastExamItem) => {
    const textContent = `[뻔뻔한 화학교실 기출문제 자료]\n연도: ${item.year}\n제목: ${item.title}\n단원: ${item.chapter}\n문항수: ${item.questionCount}문항\n난이도: ${item.difficulty}\n\n[핵심 개념 키워드]\n${item.keyConcepts.join(', ')}\n\n[설명]\n${item.description}\n\n- 화학교사 장광익 -`;
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `[기출문제_${item.id}]_${item.title.replace(/[/\\?%*:|"<>]/g, '')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleStartExamFromViewer = (chapterTitle: string) => {
    // Convert past exam problems into QuizQuestion format and launch quiz
    const convertedQuizQuestions: QuizQuestion[] = PAST_EXAM_PROBLEMS.map((p, idx) => ({
      id: p.id,
      chapterNum: p.chapterNum,
      chapterTitle: p.chapterName,
      questionNumber: idx + 1,
      category: '수능기출',
      questionText: `${p.source} ${p.questionText}`,
      subContext: p.boxData ? `${p.boxData}\n\n${p.subContext || ''}` : p.subContext,
      options: p.options.map(opt => opt.replace(/^[①②③④⑤]\s*/, '')),
      correctAnswer: p.correctAnswer - 1, // 0-indexed for QuizQuestion
      explanation: `${p.explanation.summary}\n\n[풀이 과정]\n${p.explanation.stepByStep.join('\n')}\n\n[선생님 팁]\n${p.explanation.teacherTip}`,
      keyConcept: p.keyConcept,
      hint: p.explanation.teacherTip
    }));

    onStartQuiz(convertedQuizQuestions.slice(0, 10), 20); // 10 questions, 20 minutes
  };

  const handleStartAIGeneratedQuiz = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/gemini/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chapter: selectedChapter,
          difficulty: selectedDifficulty,
          count: questionCount
        })
      });

      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        onStartQuiz(data.questions, timerDuration);
      } else {
        onStartQuiz(filteredQuestions.slice(0, questionCount), timerDuration);
      }
    } catch (err) {
      console.error(err);
      onStartQuiz(filteredQuestions.slice(0, questionCount), timerDuration);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 mb-2">
              <Award className="w-3.5 h-3.5" />
              <span>수능 화학 I 1등급 & 내신 만점 트레이닝</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              트레이닝 센터 (Training Center)
            </h1>
            <p className="text-emerald-100 text-sm mt-1 max-w-2xl leading-relaxed">
              <strong>단원별 수능·평가원 기출문제 & 정밀 해설관</strong>, 장광익 선생님의 <strong>수업 활동지 자료실</strong>, 실시간 타이머 및 종료 종소리가 탑재된 <strong>AI 실전 모의고사</strong>를 활용하세요.
            </p>
          </div>

          {/* Segment Switcher */}
          <div className="flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-2xl border border-emerald-700/50 self-start md:self-center shadow-xl flex-wrap">
            <button
              onClick={() => setMainSegment('pastExamViewer')}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                mainSegment === 'pastExamViewer'
                  ? 'bg-emerald-500 text-slate-950 shadow-md scale-102 font-black'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>1. 단원별 기출문제 & 정밀 해설</span>
            </button>
            <button
              onClick={() => setMainSegment('pastExams')}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                mainSegment === 'pastExams'
                  ? 'bg-emerald-500 text-slate-950 shadow-md scale-102 font-black'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>2. 기출 자료실 & 활동지</span>
            </button>
            <button
              onClick={() => setMainSegment('aiProblems')}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                mainSegment === 'aiProblems'
                  ? 'bg-emerald-500 text-slate-950 shadow-md scale-102 font-black'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BrainCircuit className="w-4 h-4" />
              <span>3. AI 타이머 실전 모의고사</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. 단원별 기출문제 & 정밀 해설관 (FEATURED PAST EXAM & SOLUTION VIEWER) */}
      {/* ========================================================================= */}
      {mainSegment === 'pastExamViewer' && (
        <PastExamViewer onStartQuizWithProblems={handleStartExamFromViewer} />
      )}

      {/* ========================================================================= */}
      {/* 1. 기출문제 자료실 (PAST EXAMS & WORKSHEETS SECTION) */}
      {/* ========================================================================= */}
      {mainSegment === 'pastExams' && (
        <div className="space-y-6">
          {/* Teacher Incoming Upload Placeholder Zone */}
          <div className="bg-amber-50/80 rounded-2xl p-5 border-2 border-dashed border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-amber-950 text-sm">
                  📌 담당교사 장광익 선생님 기출문제 파일 추가 대기 공간
                </h3>
                <p className="text-xs text-amber-800 mt-0.5">
                  선생님께서 추후 전달해 주시는 학교 기출문제지 및 단원별 족보 파일이 이곳에 실시간으로 등록·업데이트됩니다.
                </p>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-amber-200 text-amber-900 text-xs font-bold shrink-0">
              추후 기출 파일 반영 예정
            </span>
          </div>

          {/* Past Exam Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700">난이도 필터:</span>
              {['전체', '기본', '실전', '킬러정복'].map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedPastDifficulty(diff)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    selectedPastDifficulty === diff
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-500 font-mono">총 {filteredPastExams.length}개 기출 세트</span>
          </div>

          {/* Past Exam Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPastExams.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {item.year}
                    </span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                      item.difficulty === '킬러정복' ? 'bg-rose-100 text-rose-800 border-rose-200' :
                      item.difficulty === '실전' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                      'bg-slate-100 text-slate-800 border-slate-200'
                    }`}>
                      {item.difficulty} ({item.questionCount}문항)
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>

                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      핵심 공략 개념:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {item.keyConcepts.map((kc, idx) => (
                        <span key={idx} className="text-[10px] bg-white text-slate-700 px-1.5 py-0.5 rounded border border-slate-200 font-mono">
                          {kc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                  <span className="text-[11px] text-slate-400 font-mono">{item.fileType} • {item.fileSize}</span>
                  <button
                    onClick={() => handleDownloadFile(item)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-emerald-600 text-white font-bold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>기출 다운로드</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Worksheets Grid */}
          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">단원별 수업 활동지 (Worksheets)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {WORKSHEETS.map((ws) => (
                <div key={ws.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between space-y-2">
                  <div>
                    <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                      {ws.chapterTitle}
                    </span>
                    <h4 className="font-bold text-xs text-slate-900 mt-1">{ws.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{ws.description}</p>
                  </div>
                  <button
                    onClick={() => {
                      const textContent = `[뻔뻔한 화학 활동지]\n${ws.title}\n${ws.keyFormulas.join('\n')}`;
                      const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `${ws.title}.txt`;
                      a.click();
                    }}
                    className="w-full py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 hover:text-teal-700 text-slate-700 font-bold text-xs flex items-center justify-center gap-1 transition-colors"
                  >
                    <Download className="w-3 h-3" />
                    <span>활동지 다운로드</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. AI 맞춤 문제 생성 & 타이머 모의고사 (AI QUIZ GENERATOR & TIMER EXAM) */}
      {/* ========================================================================= */}
      {mainSegment === 'aiProblems' && (
        <div className="space-y-6">
          {/* AI Generator Control Box */}
          <div className="bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-2xl p-6 shadow-xl border border-teal-800/80 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-800/60 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-400/30 flex items-center justify-center">
                  <BrainCircuit className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-lg text-white">AI 맞춤형 실전 모의고사 생성기</h3>
                  <p className="text-xs text-teal-200">원하는 단원, 난이도, 제한 시간을 설정하면 즉시 수능형 5지선다 문항을 출제합니다.</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-teal-900/60 px-3 py-1.5 rounded-xl border border-teal-700 text-xs">
                <Volume2 className="w-4 h-4 text-amber-400 animate-pulse" />
                <span className="font-bold text-amber-300">시험 종료 시 학교 종소리 알림 탑재</span>
              </div>
            </div>

            {/* Generator Form Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              {/* Chapter Select */}
              <div className="space-y-1.5">
                <label className="font-bold text-teal-300 block">출제 단원 선택</label>
                <select
                  value={selectedChapter}
                  onChange={(e) => setSelectedChapter(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-teal-700/80 text-white font-medium focus:outline-none focus:ring-2 focus:ring-teal-400"
                >
                  <option>2학기 전범위 (3·4단원 종합)</option>
                  <option>3단원. 화학 결합과 분자의 세계 (VSEPR, 극성)</option>
                  <option>4단원. 역동적인 화학 반응 (평형, 중화적정, 산화환원)</option>
                  <option>1단원. 화학의 첫걸음 (몰수, 양적관계)</option>
                  <option>2단원. 원자의 세계 (오비탈, 주기율)</option>
                </select>
              </div>

              {/* Difficulty Select */}
              <div className="space-y-1.5">
                <label className="font-bold text-teal-300 block">출제 난이도</label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value as any)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-teal-700/80 text-white font-medium focus:outline-none focus:ring-2 focus:ring-teal-400"
                >
                  <option value="기본">기초 개념 확인 (개념 다지기)</option>
                  <option value="내신">내신 빈출 (중간/기말 대비)</option>
                  <option value="실전">수능/평가원 실전 (4점 문항)</option>
                  <option value="킬러정복">킬러 정복 (초고난도 양적계산)</option>
                </select>
              </div>

              {/* Question Count Select */}
              <div className="space-y-1.5">
                <label className="font-bold text-teal-300 block">문항 수</label>
                <select
                  value={questionCount}
                  onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-teal-700/80 text-white font-medium focus:outline-none focus:ring-2 focus:ring-teal-400"
                >
                  <option value={3}>3문항 (스피드 테스트)</option>
                  <option value={5}>5문항 (표준 미니 모의고사)</option>
                  <option value={10}>10문항 (집중 실전 훈련)</option>
                </select>
              </div>

              {/* Timer Duration Select */}
              <div className="space-y-1.5">
                <label className="font-bold text-teal-300 block flex items-center gap-1">
                  <Timer className="w-3.5 h-3.5 text-amber-400" />
                  <span>제한 시간 타이머 (종소리)</span>
                </label>
                <select
                  value={timerDuration}
                  onChange={(e) => setTimerDuration(parseInt(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-teal-700/80 text-white font-medium focus:outline-none focus:ring-2 focus:ring-teal-400"
                >
                  <option value={3}>3분 (문항당 1분 훈련)</option>
                  <option value={5}>5분 (권장 스피드)</option>
                  <option value={10}>10분 (표준 10분 모의고사)</option>
                  <option value={15}>15분 (고난도 심층 풀이)</option>
                  <option value={20}>20분 (실전 수능 시험)</option>
                  <option value={0}>무제한 (자율 학습)</option>
                </select>
              </div>
            </div>

            {/* Launch Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <span className="text-xs text-teal-300">
                ⏱️ 설정: <strong>{selectedChapter.slice(0, 15)}</strong> • <strong>{selectedDifficulty}</strong> • <strong>{questionCount}문항</strong> • <strong>{timerDuration === 0 ? '무제한' : `${timerDuration}분`}</strong>
              </span>

              <button
                onClick={handleStartAIGeneratedQuiz}
                disabled={isGenerating}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-sm shadow-xl flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>AI 맞춤 문항 출제 중...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-slate-950" />
                    <span>AI 타이머 실전 모의고사 시작</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Self-Paced Toggle Bank Section */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-700">단원별 토글 문제은행:</span>
                <button
                  onClick={() => setSelectedChapterNum('all')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    selectedChapterNum === 'all'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  전체
                </button>
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    onClick={() => setSelectedChapterNum(num)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      selectedChapterNum === num
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {num}단원
                  </button>
                ))}
              </div>

              <span className="text-xs text-slate-500 font-mono">총 {filteredQuestions.length}문항 수록</span>
            </div>

            {/* Questions List with Toggle Answers */}
            <div className="space-y-3">
              {filteredQuestions.map((q) => {
                const isToggled = toggledAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded font-bold bg-slate-900 text-white font-mono text-[10px]">
                          문항 {q.questionNumber}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
                          {q.category}
                        </span>
                        <span className="text-slate-500 font-medium text-xs">{q.chapterTitle}</span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        핵심: <strong className="text-slate-700">{q.keyConcept}</strong>
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-relaxed">
                        {q.questionText}
                      </h4>
                      {q.subContext && (
                        <div className="mt-2 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 font-mono whitespace-pre-line leading-relaxed">
                          {q.subContext}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {q.options.map((opt, i) => (
                        <div
                          key={i}
                          className={`p-2.5 rounded-lg border flex items-center gap-2 font-medium ${
                            isToggled && i === q.correctAnswer
                              ? 'bg-teal-50 border-teal-400 text-teal-950 font-bold ring-1 ring-teal-200'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                            isToggled && i === q.correctAnswer ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-600'
                          }`}>
                            {i + 1}
                          </span>
                          <span>{opt}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => toggleAnswer(q.id)}
                        className="px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold flex items-center gap-1.5 transition-colors border border-teal-200"
                      >
                        {isToggled ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{isToggled ? '정답/해설 접기' : '정답 & 해설 보기 (Toggle)'}</span>
                      </button>

                      {q.googleFormUrl && (
                        <a
                          href={q.googleFormUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] text-slate-500 hover:text-teal-700 flex items-center gap-1 font-medium"
                        >
                          <span>구글 폼 온라인 퀴즈</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    {isToggled && (
                      <div className="p-3.5 rounded-lg bg-teal-50/60 border border-teal-200 text-xs space-y-2 animate-fadeIn">
                        <div className="flex items-center gap-1.5 font-bold text-teal-900 text-xs">
                          <CheckCircle2 className="w-4 h-4 text-teal-600" />
                          <span>정답: {q.correctAnswer + 1}번 — {q.options[q.correctAnswer]}</span>
                        </div>
                        <div className="text-slate-700 whitespace-pre-line leading-relaxed font-sans bg-white p-2.5 rounded-md border border-teal-100">
                          {q.explanation}
                        </div>
                        <div className="p-2 rounded bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-medium flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3 text-amber-600 shrink-0" />
                          <span>풀이 팁: {q.hint}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
