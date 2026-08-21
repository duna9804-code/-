import React from 'react';
import { TabType, WeeklySchedule, NoticeItem, UserProfile, ChemistryFormula } from '../types';
import { WEEKLY_SCHEDULES, NOTICES, CHEMISTRY_FORMULAS, CURRENT_AFFAIRS_ARTICLES } from '../data/mockData';
import { 
  Calendar, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Bell, 
  FlaskConical, 
  FileEdit, 
  Users, 
  BookOpen, 
  Layers,
  ChevronRight,
  HelpCircle,
  Newspaper,
  HeartHandshake,
  GraduationCap
} from 'lucide-react';

interface HomeTabProps {
  onNavigateTab: (tab: TabType, options?: { articleId?: string; chapterNum?: number | 'all' }) => void;
  user: UserProfile | null;
  onOpenPasscodeModal: () => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  onNavigateTab,
  user,
  onOpenPasscodeModal
}) => {
  const currentWeek = WEEKLY_SCHEDULES.find(s => s.isCurrentWeek) || WEEKLY_SCHEDULES[0];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. Hero Slate & Teal Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-slate-900 text-white p-5 sm:p-7 shadow-lg border border-slate-800">
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center gap-1.5 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              2026학년도 2학기 고2 화학 스마트 포털
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              담당교사: 화학교사 장광익
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white leading-snug">
                원리와 시뮬레이션으로 깨우치는{' '}
                <span className="text-teal-400">‘뻔뻔(Fun & Funda)한’ 화학교실</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                {user ? `${user.displayName} 학생, 2학기 개학을 환영합니다! ` : ''}
                공식 암기에서 벗어나 <strong>3D 분자 구조 조작</strong>, <strong>AI 맞춤 타이머 모의고사</strong>, <strong>Q&A 실시간 시뮬레이션</strong>, <strong>탐구 보고서</strong>를 함께 완성해 나갑니다.
              </p>
            </div>

            {/* Quick Action Navigation Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 shrink-0">
              <button
                id="hero-simulation-quick-btn"
                onClick={() => onNavigateTab('resources')}
                className="px-3 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-all hover:scale-102"
              >
                <FlaskConical className="w-4 h-4 text-slate-950" />
                <span>시뮬레이션 실습</span>
              </button>

              <button
                id="hero-quiz-quick-btn"
                onClick={() => onNavigateTab('training')}
                className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 flex items-center justify-center gap-1.5 transition-all hover:scale-102"
              >
                <FileEdit className="w-4 h-4 text-teal-400" />
                <span>기출 & AI 문제</span>
              </button>

              <button
                id="hero-qna-quick-btn"
                onClick={() => onNavigateTab('qna')}
                className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 flex items-center justify-center gap-1.5 transition-all hover:scale-102"
              >
                <HelpCircle className="w-4 h-4 text-indigo-400" />
                <span>Q&A AI 질문방</span>
              </button>

              <button
                id="hero-affairs-quick-btn"
                onClick={() => onNavigateTab('currentAffairs')}
                className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 flex items-center justify-center gap-1.5 transition-all hover:scale-102"
              >
                <Newspaper className="w-4 h-4 text-amber-400" />
                <span>화학 시사 이슈</span>
              </button>

              <button
                id="hero-feedback-quick-btn"
                onClick={() => onNavigateTab('feedback')}
                className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 flex items-center justify-center gap-1.5 transition-all hover:scale-102"
              >
                <HeartHandshake className="w-4 h-4 text-rose-400" />
                <span>수업후기/실험제안</span>
              </button>

              <button
                id="hero-lab-quick-btn"
                onClick={() => onNavigateTab('lab')}
                className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 flex items-center justify-center gap-1.5 transition-all hover:scale-102"
              >
                <Users className="w-4 h-4 text-purple-400" />
                <span>보고서 제출</span>
              </button>
            </div>
          </div>

          {/* Teacher Jang's Note Card */}
          <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-between text-xs gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2.5 py-0.5 rounded-md bg-teal-950 text-teal-300 font-mono text-[10px] font-bold border border-teal-800 shrink-0">
                담당교사 알림
              </span>
              <p className="text-slate-300 text-xs truncate">
                <strong className="text-white font-bold">화학교사 장광익:</strong> "다음 주부터 2학기 1주차 수업이 시작됩니다. 3단원 VSEPR 3D 시뮬레이터를 먼저 탐색해 보세요!"
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('resources')}
              className="text-teal-400 hover:text-teal-300 text-xs font-bold shrink-0 flex items-center gap-0.5"
            >
              확인 <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Featured Netlify Live Simulation Section */}
      <section className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-500 text-slate-950 font-bold shadow-md shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30 font-mono">
                  1단원. 화학의 언어
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
                  [12화학01-02] [12화학01-03]
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  장광익 선생님 배포작
                </span>
                <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                  https://majestic-yeot-22c55a.netlify.app
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-white mt-1">
                🔬 1단원 인터랙티브 화학 시뮬레이션 (몰, 아보가드로수, 기체 22.4L & 양적 관계)
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() => onNavigateTab('resources')}
              className="px-3.5 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
            >
              <span>자료실 1단원에서 탐구하기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Embedded Netlify iFrame Viewport */}
        <div className="w-full bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
          <div className="w-full relative min-h-[900px]">
            <iframe
              src="https://majestic-yeot-22c55a.netlify.app"
              title="장광익 선생님 Netlify 인터랙티브 화학 시뮬레이터"
              width="100%"
              style={{ minHeight: '900px', height: '920px', width: '100%', border: 'none' }}
              className="w-full block bg-white"
              allow="autoplay; fullscreen"
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms allow-modals"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 gap-2 pt-1">
          <p className="text-[11px] text-slate-300">
            💡 <strong>실습 팁:</strong> 모바일 및 PC 화면 크기에 맞춰 반응형으로 100% 최적화되어 있습니다. 직접 조작 후 탐구 결과를 기록해 보세요.
          </p>
          <span className="text-[10px] text-teal-400 font-mono">
            배포 주소: https://majestic-yeot-22c55a.netlify.app
          </span>
        </div>
      </section>

      {/* 3. Main Dashboard Grid: Weekly Progress & Live Update Notice */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Weekly Schedule Roadmap (주간 진도표) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">2026학년도 2학기 주간 진도표</h2>
                <p className="text-[11px] text-slate-500">실시간 이번 주 수업 진도 및 학습 목표 (화학교사 장광익)</p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
              현재 {currentWeek.week}주차 (개학)
            </span>
          </div>

          {/* Progress Visual Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] text-slate-600 font-medium">
              <span>2학기 전체 진도율</span>
              <span className="font-bold text-teal-700 font-mono">6% (1/16주차)</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
              <div className="bg-teal-500 w-[6%] transition-all duration-500" />
            </div>
          </div>

          {/* Current Week Active Banner */}
          <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-teal-600 text-white font-bold text-[10px]">
                  이번 주 ({currentWeek.dateRange})
                </span>
                <span className="text-xs font-semibold text-slate-700">{currentWeek.chapter}</span>
              </div>
              <button
                onClick={() => onNavigateTab('resources')}
                className="text-xs font-bold text-teal-700 hover:text-teal-900 flex items-center gap-1"
              >
                시뮬레이션 실습 <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <h3 className="text-base font-bold text-slate-900">{currentWeek.topic}</h3>

            <div className="space-y-1 text-xs text-slate-700">
              {currentWeek.learningObjectives.map((obj, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>{obj}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {currentWeek.keyKeywords.map((kw, i) => (
                <span key={i} className="px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200 text-[10px] font-mono">
                  #{kw}
                </span>
              ))}
            </div>
          </div>

          {/* All Weeks List */}
          <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              2학기 전체 16주 진도 로드맵
            </span>
            {WEEKLY_SCHEDULES.map((sch) => {
              const isCurrent = sch.isCurrentWeek;
              return (
                <div
                  key={sch.week}
                  className={`p-2.5 rounded-xl border text-xs flex items-center justify-between transition-all ${
                    isCurrent
                      ? 'bg-teal-50 border-teal-400 ring-1 ring-teal-200'
                      : 'bg-slate-50 border-slate-200 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-6 h-6 rounded-lg font-bold flex items-center justify-center text-[10px] shrink-0 ${
                      isCurrent ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {sch.week}W
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900">{sch.topic}</span>
                        {isCurrent && (
                          <span className="px-1.5 py-0.2 rounded bg-rose-500 text-white text-[9px] font-bold">
                            현재 진도
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-500">{sch.chapter} ({sch.dateRange})</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {sch.simulationId && (
                      <button
                        onClick={() => onNavigateTab('resources')}
                        className="px-1.5 py-0.5 rounded bg-teal-100 hover:bg-teal-200 text-teal-800 text-[9px] font-bold transition-colors"
                        title="시뮬레이션 바로가기"
                      >
                        시뮬
                      </button>
                    )}
                    <button
                      onClick={() => {
                        const chapterNumber = sch.chapter.includes('1단원') ? 1 : sch.chapter.includes('2단원') ? 2 : sch.chapter.includes('3단원') ? 3 : 4;
                        onNavigateTab('currentAffairs', { chapterNum: chapterNumber });
                      }}
                      className="px-1.5 py-0.5 rounded bg-indigo-100 hover:bg-indigo-200 text-indigo-800 text-[9px] font-bold transition-colors flex items-center gap-0.5"
                      title="연계 시사 & 논문 보기"
                    >
                      <Newspaper className="w-2.5 h-2.5" />
                      <span>시사</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Recent Updates & Notices */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">최근 업데이트 & 공지사항</h2>
                  <p className="text-[11px] text-slate-500">과제 D-Day, Q&A 질문방, 시사 이슈</p>
                </div>
              </div>
            </div>

            {/* Notice Cards */}
            <div className="space-y-2.5">
              {NOTICES.map((notice) => (
                <div
                  key={notice.id}
                  onClick={() => notice.linkTab && onNavigateTab(notice.linkTab)}
                  className="p-3 rounded-xl border border-slate-200 hover:border-teal-400 hover:shadow-xs transition-all cursor-pointer bg-slate-50 hover:bg-white group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5">
                      <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold border ${notice.badgeColor}`}>
                        {notice.category}
                      </span>
                      {notice.dDay && (
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-600 text-white animate-pulse">
                          {notice.dDay}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">{notice.date}</span>
                  </div>

                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-1">
                    {notice.title}
                  </h3>

                  <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {notice.content}
                  </p>

                  <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                    <span>{notice.author}</span>
                    <span className="text-teal-700 font-semibold group-hover:underline flex items-center gap-0.5">
                      바로가기 <ArrowRight className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Access Card: Textbook & Secret code */}
          <div className="p-4 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-teal-400" />
                2학년 화학 교과서 PDF 자료실
              </span>
              <button
                onClick={onOpenPasscodeModal}
                className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-[11px] font-bold transition-colors"
              >
                비밀번호 열람
              </button>
            </div>
            <p className="text-[11px] text-slate-300">
              저작권 보호를 위해 학생 전용 비밀번호(2026) 입력 시 안전하게 열람 가능합니다.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Featured Current Affairs & Academic Research Hub Showcase */}
      <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-indigo-900/60 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <Newspaper className="w-4 h-4 text-indigo-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-white">
                  🔥 최신 화학 시사 이슈 & 학생부 세특 심화 탐구관
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30 font-mono">
                  10개 전범위 테마
                </span>
              </div>
              <p className="text-[11px] text-indigo-200">
                전고체 배터리, 맥신(MXene), 알파폴드3 등 최신 과학 이슈와 고교 화학I 원리 및 SCI 논문 인용 분석
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('currentAffairs')}
            className="px-3.5 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all shadow-xs self-start sm:self-auto"
          >
            <span>전체 시사 & 논문 10편 허브 열기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4 Representative Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CURRENT_AFFAIRS_ARTICLES.slice(0, 4).map((art) => (
            <div
              key={art.id}
              onClick={() => onNavigateTab('currentAffairs', { articleId: art.id, chapterNum: art.chapterNum })}
              className="p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-indigo-400/60 transition-all cursor-pointer flex flex-col justify-between group space-y-2"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] mb-1.5">
                  <span className="font-bold px-1.5 py-0.5 rounded bg-indigo-500/30 text-indigo-200 border border-indigo-400/20">
                    {art.chapterNum}단원
                  </span>
                  <span className="text-slate-400 font-mono">{art.category}</span>
                </div>
                <h3 className="font-bold text-xs text-white group-hover:text-teal-300 transition-colors line-clamp-2 leading-snug">
                  {art.title}
                </h3>
              </div>

              <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
                <span className="flex items-center gap-1 text-teal-300 font-medium">
                  <GraduationCap className="w-3 h-3" /> 논문 {art.academicPapers.length}편
                </span>
                <span className="text-indigo-300 font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                  분석 보기 <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Essential Chemistry Formula Quick Reference Bar */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">2학기 화학 필수 핵심 공식 퀵 덱 (Quick Deck)</h2>
              <p className="text-[11px] text-slate-500">수능 및 내신 문제 풀이 시 즉시 꺼내보는 공식 요약</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CHEMISTRY_FORMULAS.map((formula, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 hover:bg-teal-50/40 hover:border-teal-300 transition-all">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">{formula.name}</span>
                <span className="text-[9px] font-mono text-slate-500 bg-white px-1.5 py-0.2 rounded border border-slate-200">
                  {formula.unit}
                </span>
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200 font-mono font-bold text-xs text-teal-700 tracking-tight">
                {formula.formula}
              </div>
              <p className="text-[10px] text-slate-500 leading-tight">
                {formula.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
