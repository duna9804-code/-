import React, { useState, useMemo } from 'react';
import { PAST_EXAM_PROBLEMS, PastExamProblem } from '../data/pastExamProblems';
import { 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Filter, 
  Download, 
  Printer, 
  RotateCcw, 
  Award, 
  Flame, 
  Clock, 
  Search, 
  Layers, 
  Check, 
  FileText,
  Lightbulb,
  ArrowRight
} from 'lucide-react';

interface PastExamViewerProps {
  onStartQuizWithProblems?: (chapterTitle: string) => void;
}

export const PastExamViewer: React.FC<PastExamViewerProps> = ({
  onStartQuizWithProblems
}) => {
  // Navigation & Filtering
  const [selectedChapter, setSelectedChapter] = useState<number | 'all'>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Interactive Student Answers: { [problemId]: selectedOption (1-5) }
  const [userAnswers, setUserAnswers] = useState<{ [problemId: string]: number }>({});
  
  // Toggled Explanations: { [problemId]: boolean }
  const [openExplanations, setOpenExplanations] = useState<{ [problemId: string]: boolean }>({});
  
  // Global expand all explanations toggle
  const [expandAll, setExpandAll] = useState<boolean>(false);

  // Available topics for the selected chapter
  const availableTopics = useMemo(() => {
    const problems = selectedChapter === 'all'
      ? PAST_EXAM_PROBLEMS
      : PAST_EXAM_PROBLEMS.filter(p => p.chapterNum === selectedChapter);
    const topics = Array.from(new Set(problems.map(p => p.topic)));
    return topics;
  }, [selectedChapter]);

  // Filtered Problems
  const filteredProblems = useMemo(() => {
    return PAST_EXAM_PROBLEMS.filter(p => {
      const matchChapter = selectedChapter === 'all' || p.chapterNum === selectedChapter;
      const matchTopic = selectedTopic === 'all' || p.topic === selectedTopic;
      const matchDiff = selectedDifficulty === 'all' || p.difficulty === selectedDifficulty;
      const matchQuery = searchQuery.trim() === '' || 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.keyConcept.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.questionText.toLowerCase().includes(searchQuery.toLowerCase());

      return matchChapter && matchTopic && matchDiff && matchQuery;
    });
  }, [selectedChapter, selectedTopic, selectedDifficulty, searchQuery]);

  // Score Calculation
  const stats = useMemo(() => {
    const answeredCount = Object.keys(userAnswers).length;
    let correctCount = 0;
    Object.entries(userAnswers).forEach(([pId, answer]) => {
      const problem = PAST_EXAM_PROBLEMS.find(p => p.id === pId);
      if (problem && problem.correctAnswer === answer) {
        correctCount += 1;
      }
    });
    return {
      answeredCount,
      correctCount,
      accuracy: answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0
    };
  }, [userAnswers]);

  const handleSelectOption = (problemId: string, optionIndex: number) => {
    setUserAnswers(prev => ({
      ...prev,
      [problemId]: optionIndex
    }));
    // Auto-open explanation when answered
    setOpenExplanations(prev => ({
      ...prev,
      [problemId]: true
    }));
  };

  const toggleSingleExplanation = (problemId: string) => {
    setOpenExplanations(prev => ({
      ...prev,
      [problemId]: !prev[problemId]
    }));
  };

  const toggleAllExplanations = () => {
    const nextState = !expandAll;
    setExpandAll(nextState);
    const newOpenState: { [id: string]: boolean } = {};
    filteredProblems.forEach(p => {
      newOpenState[p.id] = nextState;
    });
    setOpenExplanations(newOpenState);
  };

  const handleResetAnswers = () => {
    if (window.confirm('풀이 기록과 정답 선택을 모두 초기화하시겠습니까?')) {
      setUserAnswers({});
      setOpenExplanations({});
      setExpandAll(false);
    }
  };

  const handleDownloadFullSheet = () => {
    let text = `=======================================================\n`;
    text += `[2026 뻔뻔한 화학교실] 평가원 모의고사 & 수능 단원별 기출문제 및 정밀 해설지\n`;
    text += `담당교사: 장광익 | 단원: ${selectedChapter === 'all' ? '전 단원' : `${selectedChapter}단원`}\n`;
    text += `총 문항수: ${filteredProblems.length}문항\n`;
    text += `=======================================================\n\n`;

    filteredProblems.forEach((p, idx) => {
      text += `[문제 ${idx + 1}] ${p.source} (${p.points}점 / ${p.difficulty})\n`;
      text += `단원 및 주제: ${p.chapterName} > ${p.topic}\n`;
      text += `제목: ${p.title}\n\n`;
      text += `[문제]\n${p.questionText}\n`;
      if (p.boxData) {
        text += `\n[자료 및 반응식]\n${p.boxData}\n`;
      }
      if (p.subContext) {
        text += `\n${p.subContext}\n`;
      }
      text += `\n[선택지]\n${p.options.join('  ')}\n\n`;
      text += `-------------------------------------------------------\n`;
      text += `★ [정답]: ${p.correctAnswer}번\n`;
      text += `★ [핵심 개념]: ${p.keyConcept}\n`;
      text += `★ [해설 요약]: ${p.explanation.summary}\n\n`;
      text += `[단계별 정밀 풀이]\n`;
      p.explanation.stepByStep.forEach(step => {
        text += `${step}\n`;
      });
      if (p.explanation.bogiAnalysis) {
        text += `\n[<보기> 분석]\n`;
        text += `• ㄱ: ${p.explanation.bogiAnalysis.bogiG}\n`;
        text += `• ㄴ: ${p.explanation.bogiAnalysis.bogiN}\n`;
        if (p.explanation.bogiAnalysis.bogiD) {
          text += `• ㄷ: ${p.explanation.bogiAnalysis.bogiD}\n`;
        }
      }
      text += `\n[장광익 선생님의 실전 팁]\n${p.explanation.teacherTip}\n`;
      text += `\n=======================================================\n\n`;
    });

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `[화학1_기출문제_정답해설지]_장광익선생님_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Overview of CSAT Past Exam Bank */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-xl border border-indigo-800/60 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                2014~2021 평가원 모의고사 & 수능 기출 족보
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/30 text-indigo-200 border border-indigo-400/40">
                장광익 선생님 전 문항 정밀 해설 탑재
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              📚 단원별 수능·평가원 기출문제 & 실전 마스터 해설관
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              화학 I 전 단원(화학의 첫걸음, 물질의 구조와 성질, 역동적인 화학 반응)의 평가원·수능 기출문제를 단원별로 정돈하여 자가 진단 풀이와 <strong>단계별 상세 해설 & 오답 함정 분석</strong>을 제공합니다.
            </p>
          </div>

          {/* Real-time Student Quiz Scorecard */}
          <div className="bg-slate-950/80 p-4 rounded-xl border border-indigo-700/60 shrink-0 flex items-center gap-4 shadow-md">
            <div className="text-center border-r border-slate-800 pr-4">
              <span className="text-[10px] text-slate-400 block font-semibold">자가진단 풀이</span>
              <span className="text-lg font-black text-teal-400">{stats.answeredCount} / {filteredProblems.length}</span>
            </div>
            <div className="text-center border-r border-slate-800 pr-4">
              <span className="text-[10px] text-slate-400 block font-semibold">정답 수</span>
              <span className="text-lg font-black text-emerald-400">{stats.correctCount}개</span>
            </div>
            <div className="text-center">
              <span className="text-[10px] text-slate-400 block font-semibold">현재 정답률</span>
              <span className="text-lg font-black text-amber-300">{stats.accuracy}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Control Bar: Chapter Filter, Topic Filter, Search, Action Buttons */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        {/* Chapter Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-500 font-bold flex items-center gap-1 px-1 shrink-0">
            <Layers className="w-3.5 h-3.5 text-teal-600" /> 단원 선택:
          </span>
          <button
            onClick={() => {
              setSelectedChapter('all');
              setSelectedTopic('all');
            }}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
              selectedChapter === 'all'
                ? 'bg-slate-900 text-teal-400 shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            전체 단원 ({PAST_EXAM_PROBLEMS.length})
          </button>
          <button
            onClick={() => {
              setSelectedChapter(1);
              setSelectedTopic('all');
            }}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
              selectedChapter === 1
                ? 'bg-slate-900 text-teal-400 shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            1단원. 화학의 첫걸음 (몰·양적관계·농도)
          </button>
          <button
            onClick={() => {
              setSelectedChapter(2);
              setSelectedTopic('all');
            }}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
              selectedChapter === 2
                ? 'bg-slate-900 text-teal-400 shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            2·3단원. 물질의 구조 (이온·공유결합·극성)
          </button>
          <button
            onClick={() => {
              setSelectedChapter(4);
              setSelectedTopic('all');
            }}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
              selectedChapter === 4
                ? 'bg-slate-900 text-teal-400 shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            4단원. 역동적인 화학 반응 (동적평형·pH·중화적정)
          </button>
        </div>

        {/* Secondary Filter: Topic Sub-tabs & Search & Action Tools */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          {/* Subtopic Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs pb-1 md:pb-0">
            <span className="text-slate-500 font-semibold text-[11px] shrink-0">세부 주제:</span>
            <button
              onClick={() => setSelectedTopic('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors shrink-0 ${
                selectedTopic === 'all'
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              전체 주제
            </button>
            {availableTopics.map(top => (
              <button
                key={top}
                onClick={() => setSelectedTopic(top)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors shrink-0 ${
                  selectedTopic === top
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {top}
              </button>
            ))}
          </div>

          {/* Search Input & Action Buttons */}
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="기출 출처 / 키워드 검색..."
                className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white w-44 sm:w-52"
              />
            </div>

            <button
              onClick={toggleAllExplanations}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold flex items-center gap-1 transition-colors"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{expandAll ? '전체 해설 접기' : '전체 해설 열기'}</span>
            </button>

            <button
              onClick={handleDownloadFullSheet}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-teal-400" />
              <span>단원별 해설지 TXT 다운로드</span>
            </button>

            {stats.answeredCount > 0 && (
              <button
                onClick={handleResetAnswers}
                className="p-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 border border-slate-200 text-xs font-bold transition-colors"
                title="풀이 답안 초기화"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Problem Cards List */}
      <div className="space-y-5">
        {filteredProblems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 space-y-2">
            <BookOpen className="w-10 h-10 mx-auto text-slate-300" />
            <p className="font-bold text-sm">해당 조건에 일치하는 기출문제가 없습니다.</p>
            <p className="text-xs">필터 조건을 재설정하거나 검색어를 확인해 주세요.</p>
          </div>
        ) : (
          filteredProblems.map((problem, index) => {
            const userAnswer = userAnswers[problem.id];
            const isAnswered = userAnswer !== undefined;
            const isCorrect = isAnswered && userAnswer === problem.correctAnswer;
            const isExplanationOpen = openExplanations[problem.id] || expandAll;

            return (
              <div
                key={problem.id}
                id={`problem-card-${problem.id}`}
                className={`bg-white rounded-2xl border transition-all shadow-xs overflow-hidden ${
                  isAnswered
                    ? isCorrect
                      ? 'border-emerald-300 ring-1 ring-emerald-300'
                      : 'border-rose-300 ring-1 ring-rose-300'
                    : 'border-slate-200 hover:border-teal-300'
                }`}
              >
                {/* Problem Header */}
                <div className="p-4 sm:p-5 bg-slate-50/80 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-xl bg-slate-900 text-teal-300 font-black text-xs flex items-center justify-center shadow-xs">
                      {index + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-xs sm:text-sm text-slate-900">
                          {problem.source}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {problem.topic}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          problem.difficulty === '킬러정복'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : problem.difficulty === '실전'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}>
                          {problem.difficulty} • {problem.points}점
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        {problem.title}
                      </p>
                    </div>
                  </div>

                  {/* Right: Answer Status Badge & Toggle Button */}
                  <div className="flex items-center gap-2">
                    {isAnswered && (
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-rose-100 text-rose-800 border border-rose-300'
                      }`}>
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>정답! (+{problem.points}점)</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5 text-rose-600" />
                            <span>오답 (정답: {problem.correctAnswer}번)</span>
                          </>
                        )}
                      </span>
                    )}

                    <button
                      onClick={() => toggleSingleExplanation(problem.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                        isExplanationOpen
                          ? 'bg-teal-600 text-white shadow-xs'
                          : 'bg-slate-200/80 hover:bg-slate-300 text-slate-700'
                      }`}
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>{isExplanationOpen ? '해설 접기' : '정답 & 해설 보기'}</span>
                      {isExplanationOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Problem Body */}
                <div className="p-5 sm:p-6 space-y-4 text-slate-900">
                  {/* Question Stem */}
                  <p className="text-sm sm:text-base font-semibold leading-relaxed text-slate-900">
                    {problem.questionText}
                  </p>

                  {/* Box Data (Reactions, Tables, Conditions) */}
                  {problem.boxData && (
                    <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm leading-relaxed border border-slate-800 shadow-inner whitespace-pre-line">
                      {problem.boxData}
                    </div>
                  )}

                  {/* Sub Context (<보기> Section) */}
                  {problem.subContext && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 font-medium whitespace-pre-line">
                      {problem.subContext}
                    </div>
                  )}

                  {/* Interactive Option Selectors (① ~ ⑤) */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      정답 선택 (클릭하여 자가 채점):
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                      {problem.options.map((optText, optIdx) => {
                        const optNumber = optIdx + 1;
                        const isSelected = userAnswer === optNumber;
                        const isThisCorrect = problem.correctAnswer === optNumber;

                        let btnStyle = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-teal-50/60 hover:border-teal-300';
                        if (isAnswered) {
                          if (isSelected && isCorrect) {
                            btnStyle = 'bg-emerald-600 text-white border-emerald-700 shadow-xs font-bold';
                          } else if (isSelected && !isCorrect) {
                            btnStyle = 'bg-rose-500 text-white border-rose-600 font-bold';
                          } else if (isThisCorrect) {
                            btnStyle = 'bg-emerald-50 text-emerald-800 border-emerald-400 font-bold ring-1 ring-emerald-400';
                          } else {
                            btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectOption(problem.id, optNumber)}
                            className={`p-3 rounded-xl border text-xs sm:text-sm font-medium transition-all text-left flex items-center justify-between gap-1.5 ${btnStyle}`}
                          >
                            <span>{optText}</span>
                            {isAnswered && isThisCorrect && (
                              <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Detailed Explanation Drawer (Collapsible) */}
                  {isExplanationOpen && (
                    <div className="mt-5 p-5 rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white border border-indigo-800/80 shadow-xl space-y-4 animate-fadeIn">
                      <div className="flex items-center justify-between border-b border-indigo-800/60 pb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-teal-400 text-slate-950 flex items-center justify-center font-black text-xs">
                            정답
                          </div>
                          <span className="text-base font-black text-teal-300">
                            {problem.correctAnswer}번 ({problem.options[problem.correctAnswer - 1]})
                          </span>
                        </div>
                        <span className="px-2.5 py-1 rounded-md bg-indigo-900/60 text-indigo-200 text-xs font-mono font-bold border border-indigo-700">
                          {problem.keyConcept}
                        </span>
                      </div>

                      {/* Summary */}
                      <div className="p-3 rounded-xl bg-slate-900/90 border border-indigo-900 text-xs text-indigo-100 leading-relaxed">
                        <strong className="text-teal-300 font-bold block mb-1">💡 핵심 해설 요약:</strong>
                        {problem.explanation.summary}
                      </div>

                      {/* Step-by-Step Walkthrough */}
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-teal-400" />
                          단계별 정밀 풀이 과정 (Step-by-Step)
                        </span>
                        <div className="space-y-1.5 pl-1">
                          {problem.explanation.stepByStep.map((step, sIdx) => (
                            <div key={sIdx} className="text-xs leading-relaxed text-slate-200 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                              {step}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* <보기> 정오 분석 표 (Bogi Analysis) */}
                      {problem.explanation.bogiAnalysis && (
                        <div className="p-3.5 rounded-xl bg-indigo-950/60 border border-indigo-800/60 space-y-2">
                          <span className="text-xs font-bold text-amber-300 block">
                            📌 &lt;보기&gt; 지문별 정밀 정오 판별:
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                            <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                              <strong className="text-teal-300 block mb-0.5">ㄱ 지문:</strong>
                              <span className="text-slate-300">{problem.explanation.bogiAnalysis.bogiG}</span>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                              <strong className="text-teal-300 block mb-0.5">ㄴ 지문:</strong>
                              <span className="text-slate-300">{problem.explanation.bogiAnalysis.bogiN}</span>
                            </div>
                            {problem.explanation.bogiAnalysis.bogiD && (
                              <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                                <strong className="text-teal-300 block mb-0.5">ㄷ 지문:</strong>
                                <span className="text-slate-300">{problem.explanation.bogiAnalysis.bogiD}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Teacher's Exam Tips */}
                      <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-800/60 text-amber-200 text-xs flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-amber-300 font-bold block mb-0.5">장광익 선생님의 실전 수능 꿀팁 & 킬러 공략법:</strong>
                          <p className="text-[11px] leading-relaxed text-amber-100">
                            {problem.explanation.teacherTip}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Floating Navigation or Call-to-action */}
      {onStartQuizWithProblems && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-teal-900 via-emerald-950 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-teal-700/60 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-400 text-slate-950 font-bold flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white">
                지금 학습한 단원의 수능 실전 모의고사를 타이머로 풀어볼까요?
              </h3>
              <p className="text-xs text-teal-200 mt-0.5">
                제한 시간 타이머와 시험 종료 알림음이 탑재된 실전 모의고사로 실력을 점검하세요.
              </p>
            </div>
          </div>

          <button
            onClick={() => onStartQuizWithProblems(selectedChapter === 'all' ? '전 단원' : `${selectedChapter}단원`)}
            className="px-4 py-2.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 text-xs font-black shrink-0 flex items-center gap-1.5 transition-all shadow-md hover:scale-102"
          >
            <span>실전 모의고사 시험 시작</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
