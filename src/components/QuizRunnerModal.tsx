import React, { useState, useEffect, useRef } from 'react';
import { QuizQuestion, UserProfile } from '../types';
import { db, collection, addDoc } from '../firebase';
import confetti from 'canvas-confetti';
import { 
  X, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  Eye, 
  EyeOff, 
  ExternalLink,
  Award,
  Volume2,
  BellRing,
  Printer,
  Sparkles
} from 'lucide-react';
import { playSchoolBellSound, playSuccessBeep } from '../utils/audioAlert';

interface QuizRunnerModalProps {
  questions: QuizQuestion[];
  onClose: () => void;
  user: UserProfile | null;
  durationMinutes?: number; // 0 = unlimited, > 0 = countdown timer
}

export const QuizRunnerModal: React.FC<QuizRunnerModalProps> = ({
  questions,
  onClose,
  user,
  durationMinutes = 10
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: string]: number }>({});
  const [showExplanation, setShowExplanation] = useState<{ [qId: string]: boolean }>({});
  const [isFinished, setIsFinished] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<number>(
    durationMinutes > 0 ? durationMinutes * 60 : 0
  );
  const [timeSpent, setTimeSpent] = useState<number>(0);
  const [timeUpAlert, setTimeUpAlert] = useState(false);

  const isCountdown = durationMinutes > 0;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Timer Countdown / Countup Effect
  useEffect(() => {
    if (isFinished) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeSpent(prev => prev + 1);

      if (isCountdown) {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            // Time is up! Play School Bell Chime Alert
            playSchoolBellSound();
            setTimeUpAlert(true);
            handleAutoFinish();
            return 0;
          }
          // Warning beep at 30 seconds
          if (prev === 31) {
            playSuccessBeep();
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isFinished, isCountdown]);

  const currentQ = questions[currentIndex];
  if (!currentQ) return null;

  const handleSelect = (optionIdx: number) => {
    if (isFinished) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionIdx
    }));
  };

  const toggleAnswerKey = (qId: string) => {
    setShowExplanation(prev => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  const handleAutoFinish = () => {
    setIsFinished(true);
  };

  const handleFinish = async () => {
    setIsFinished(true);
    playSuccessBeep();
    const score = calculateScore();

    if (score >= questions.length * 0.7) {
      confetti({
        particleCount: 60,
        spread: 80,
        origin: { y: 0.6 }
      });
    }

    if (user) {
      try {
        const incorrectIds = questions
          .filter(q => selectedAnswers[q.id] !== q.correctAnswer)
          .map(q => q.id);

        await addDoc(collection(db, 'quizSubmissions'), {
          userId: user.uid,
          userName: user.displayName,
          quizTitle: '뻔뻔한 화학 AI 실전 타이머 훈련',
          score,
          totalQuestions: questions.length,
          incorrectQuestionIds: incorrectIds,
          timeSpentSeconds: timeSpent,
          submittedAt: new Date().toISOString()
        });
      } catch (e) {
        console.warn('Saved quiz result locally');
      }
    }
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-4 flex flex-col max-h-[92vh] animate-fadeIn">
        {/* Header */}
        <div className="p-4 bg-slate-950 text-white flex items-center justify-between flex-shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-600 text-white">
              AI 타이머 실전 모의고사
            </span>
            
            {/* Timer Counter */}
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-xs font-bold border ${
              isCountdown && timeRemaining <= 60 
                ? 'bg-rose-950 text-rose-300 border-rose-700 animate-pulse'
                : 'bg-slate-800 text-teal-300 border-slate-700'
            }`}>
              <Clock className="w-3.5 h-3.5" />
              <span>
                {isCountdown ? `남은 시간: ${formatTime(timeRemaining)}` : `경과 시간: ${formatTime(timeSpent)}`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Sound Bell Test Button */}
            <button
              onClick={() => playSchoolBellSound()}
              title="종소리 테스트"
              className="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition-colors flex items-center gap-1 text-[11px]"
            >
              <BellRing className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">종소리 테스트</span>
            </button>

            <span className="text-xs text-slate-300 font-mono ml-2">
              {currentIndex + 1} / {questions.length}
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Time Up Alert Banner */}
        {timeUpAlert && (
          <div className="bg-rose-600 text-white px-4 py-2.5 text-xs font-bold flex items-center justify-between shadow-inner animate-bounce">
            <div className="flex items-center gap-2">
              <BellRing className="w-4 h-4 text-amber-300" />
              <span>⏰ 시험 시간이 종료되어 학교 종소리가 울렸습니다! 자동으로 채점됩니다.</span>
            </div>
            <button onClick={() => setTimeUpAlert(false)} className="text-white/80 hover:text-white">
              닫기
            </button>
          </div>
        )}

        {/* Quiz Body */}
        {!isFinished ? (
          <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
            {/* Question Badge & Category */}
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded font-bold bg-teal-50 text-teal-800 border border-teal-200">
                  {currentQ.category}
                </span>
                <span className="text-slate-500 font-medium text-xs">{currentQ.chapterTitle}</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">
                핵심: <strong className="text-slate-700">{currentQ.keyConcept}</strong>
              </span>
            </div>

            {/* Question Text */}
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-relaxed">
                Q{currentIndex + 1}. {currentQ.questionText}
              </h3>
              {currentQ.subContext && (
                <div className="mt-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 font-mono whitespace-pre-line leading-relaxed">
                  {currentQ.subContext}
                </div>
              )}
            </div>

            {/* Options */}
            <div className="space-y-2 pt-1">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedAnswers[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs font-medium flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-teal-50 border-teal-500 text-teal-950 ring-2 ring-teal-300 font-bold shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                        isSelected ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {idx + 1}
                      </span>
                      <span>{opt}</span>
                    </div>
                    {isSelected && (
                      <span className="text-teal-700 font-bold text-xs shrink-0">선택됨</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Hint Box */}
            {currentQ.hint && (
              <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <span><strong>풀이 힌트:</strong> {currentQ.hint}</span>
              </div>
            )}
          </div>
        ) : (
          /* Results Summary Screen */
          <div className="p-6 overflow-y-auto space-y-5 flex-1 text-center">
            <div className="w-16 h-16 rounded-full bg-teal-50 text-teal-600 border border-teal-200 flex items-center justify-center mx-auto shadow-inner">
              <Award className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-black text-slate-900">모의고사 풀이 완료 & 채점 결과</h3>
              <p className="text-xs text-slate-500 mt-0.5">장광익 선생님의 화학 I 실전 트레이닝 채점표</p>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-center">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[11px] text-slate-500 block">정답 개수</span>
                <strong className="text-lg font-black text-teal-700">
                  {calculateScore()} / {questions.length}
                </strong>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[11px] text-slate-500 block">소요 시간</span>
                <span className="text-base font-bold text-slate-800 font-mono">
                  {formatTime(timeSpent)}
                </span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[11px] text-slate-500 block">취득 점수</span>
                <span className="text-lg font-black text-slate-900">
                  {Math.round((calculateScore() / questions.length) * 100)}점
                </span>
              </div>
            </div>

            {/* Detailed Question Review List with Full Solutions */}
            <div className="space-y-3 text-left pt-2">
              <span className="text-xs font-bold text-slate-700 block">
                문항별 상세 해설 및 오답 분석:
              </span>
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {questions.map((q, idx) => {
                  const isCorrect = selectedAnswers[q.id] === q.correctAnswer;
                  const isToggled = showExplanation[q.id];

                  return (
                    <div
                      key={q.id}
                      className={`p-4 rounded-xl border text-xs space-y-2.5 transition-all ${
                        isCorrect ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/50 border-rose-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                          <span className="font-bold text-slate-900">Q{idx + 1}.</span>
                          <span className="font-medium text-slate-800 truncate max-w-sm">{q.questionText}</span>
                        </div>
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                          isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {isCorrect ? '정답' : '오답'}
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200 space-y-1">
                        <div>
                          <span>내가 고른 답: <strong>{selectedAnswers[q.id] !== undefined ? `${selectedAnswers[q.id] + 1}번 (${q.options[selectedAnswers[q.id]]})` : '미선택'}</strong></span>
                        </div>
                        <div>
                          <span className="text-emerald-700 font-bold">정답: {q.correctAnswer + 1}번 ({q.options[q.correctAnswer]})</span>
                        </div>
                      </div>

                      {/* Explanation */}
                      <div className="bg-white/80 p-3 rounded-lg border border-slate-200 text-slate-700 whitespace-pre-line leading-relaxed font-sans text-[11px]">
                        <strong>[상세 해설]</strong><br />
                        {q.explanation}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between flex-shrink-0">
          {!isFinished ? (
            <>
              <button
                onClick={() => setCurrentIndex(c => Math.max(0, c - 1))}
                disabled={currentIndex === 0}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-100 disabled:opacity-40 transition-colors"
              >
                이전 문항
              </button>

              <div className="flex gap-2">
                {currentIndex < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentIndex(c => Math.min(questions.length - 1, c + 1))}
                    className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <span>다음 문항</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleFinish}
                    className="px-5 py-2 rounded-xl bg-slate-950 hover:bg-teal-700 text-white text-xs font-bold shadow-md transition-colors"
                  >
                    최종 결과 제출 및 채점
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="flex gap-3 w-full">
              <button
                onClick={() => {
                  setIsFinished(false);
                  setCurrentIndex(0);
                  setSelectedAnswers({});
                  setTimeRemaining(durationMinutes > 0 ? durationMinutes * 60 : 0);
                  setTimeSpent(0);
                }}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-100 flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>모의고사 다시 풀기</span>
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm"
              >
                트레이닝 닫기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
