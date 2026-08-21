import React, { useState, useEffect } from 'react';
import { TextbookChapter, UserProfile, SimulationInfo, TabType } from '../types';
import { TEXTBOOKS, SIMULATIONS } from '../data/mockData';
import { MoleStoichiometrySimulator } from './simulations/MoleStoichiometrySimulator';
import { OrbitalSpectrumSimulator } from './simulations/OrbitalSpectrumSimulator';
import { VseprSimulator } from './simulations/VseprSimulator';
import { TitrationSimulator } from './simulations/TitrationSimulator';
import { EquilibriumSimulator } from './simulations/EquilibriumSimulator';
import { GalvanicSimulator } from './simulations/GalvanicSimulator';
import { CustomWebSimulator } from './simulations/CustomWebSimulator';
import { UploadSimulationModal } from './UploadSimulationModal';
import { 
  BookOpen, 
  Lock, 
  Sparkles, 
  Atom, 
  Newspaper, 
  ArrowRight, 
  PlusCircle, 
  Globe, 
  Layers, 
  HelpCircle, 
  CheckCircle2, 
  ExternalLink,
  Filter,
  Monitor,
  Flame,
  Zap,
  FlaskConical,
  Scale
} from 'lucide-react';

interface ResourcesTabProps {
  onOpenTextbookModal: (chapter: TextbookChapter) => void;
  user: UserProfile | null;
  onNavigateTab?: (tab: TabType, options?: { articleId?: string; chapterNum?: number | 'all' }) => void;
}

export const ResourcesTab: React.FC<ResourcesTabProps> = ({
  onOpenTextbookModal,
  user,
  onNavigateTab
}) => {
  // Main section filter: all, simulations, textbooks
  const [resourceSection, setResourceSection] = useState<'all' | 'simulations' | 'textbooks'>('all');

  // Chapter filter for simulations: 'all' | 1 | 2 | 3 | 4 | 'custom'
  const [selectedChapterFilter, setSelectedChapterFilter] = useState<'all' | 1 | 2 | 3 | 4 | 'custom'>('all');

  // Simulation Library list (Merged with default mock data and localStorage custom additions)
  const [simulationList, setSimulationList] = useState<SimulationInfo[]>(() => {
    try {
      const saved = localStorage.getItem('chemistry_custom_simulations_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Merge without duplicate IDs
        const existingIds = new Set(SIMULATIONS.map(s => s.id));
        const customUnique = parsed.filter((p: SimulationInfo) => !existingIds.has(p.id));
        return [...SIMULATIONS, ...customUnique];
      }
    } catch (e) {
      console.warn('Error loading custom simulations:', e);
    }
    return SIMULATIONS;
  });

  // Active selected simulation ID (Defaults to teacher's Netlify custom web simulator)
  const [activeSimulationId, setActiveSimulationId] = useState<string>('custom-netlify-sim');

  // Modal for upload / edit
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [editingSimulation, setEditingSimulation] = useState<SimulationInfo | null>(null);

  // Guide popover state
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);

  // Filtered simulations based on selected chapter
  const filteredSimulations = simulationList.filter((sim) => {
    if (selectedChapterFilter === 'all') return true;
    if (selectedChapterFilter === 'custom') return sim.type === 'custom_web' || sim.id.startsWith('custom-');
    return sim.chapterNum === selectedChapterFilter;
  });

  // Save to localStorage when list changes
  const handleSaveSimulation = (newSim: SimulationInfo) => {
    setSimulationList((prev) => {
      const index = prev.findIndex(s => s.id === newSim.id);
      let updated: SimulationInfo[];
      if (index >= 0) {
        updated = [...prev];
        updated[index] = newSim;
      } else {
        updated = [newSim, ...prev];
      }

      try {
        const customOnly = updated.filter(s => s.type === 'custom_web' && s.id !== 'custom-netlify-sim');
        localStorage.setItem('chemistry_custom_simulations_v1', JSON.stringify(customOnly));
      } catch (e) {
        console.warn(e);
      }

      return updated;
    });

    setActiveSimulationId(newSim.id);
  };

  const handleDeleteSimulation = (simId: string) => {
    if (window.confirm('이 시뮬레이션을 자료실 목록에서 삭제하시겠습니까?')) {
      setSimulationList((prev) => {
        const updated = prev.filter(s => s.id !== simId);
        try {
          const customOnly = updated.filter(s => s.type === 'custom_web' && s.id !== 'custom-netlify-sim');
          localStorage.setItem('chemistry_custom_simulations_v1', JSON.stringify(customOnly));
        } catch (e) {
          console.warn(e);
        }
        return updated;
      });

      if (activeSimulationId === simId) {
        setActiveSimulationId('mole');
      }
    }
  };

  // Find currently active simulation object
  const activeSim = simulationList.find(s => s.id === activeSimulationId) || simulationList[0];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Tab Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200 font-mono">
              학습 보조 리소스 & 디지털 가상 실험실
            </span>
            <span className="text-xs text-slate-500 font-mono">고2 화학 I 전 단원</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            🧪 뻔뻔(Fun & Funda)한 자료실 & 시뮬레이션
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            단원별 <strong>인터랙티브 시뮬레이션</strong>, 선생님이 직접 배포한 <strong>Netlify 웹 실험실</strong>, <strong>비밀번호 보호 교과서 PDF</strong>를 한곳에서 학습합니다.
          </p>
        </div>

        {/* Filter Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 shrink-0 self-start sm:self-auto text-xs">
          <button
            onClick={() => setResourceSection('all')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              resourceSection === 'all' ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            전체 보기
          </button>
          <button
            onClick={() => setResourceSection('simulations')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              resourceSection === 'simulations' ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            가상 시뮬레이션
          </button>
          <button
            onClick={() => setResourceSection('textbooks')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              resourceSection === 'textbooks' ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            교과서 자료실
          </button>
        </div>
      </div>

      {/* 1. [단원별 인터랙티브 시뮬레이터 섹션] */}
      {(resourceSection === 'all' || resourceSection === 'simulations') && (
        <section className="space-y-4">
          {/* Section Sub-header & Action Buttons */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-900 text-white p-4 sm:p-5 rounded-2xl border border-slate-800 shadow-md">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-teal-500 text-slate-950 shadow-md font-bold shrink-0">
                <Atom className="w-5 h-5 animate-spin" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    단원별 인터랙티브 화학 시뮬레이터 & 웹 실험실
                  </h2>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                    총 {simulationList.length}개 시뮬레이션 탑재
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  1단원(양적관계)부터 4단원(중화·평형·전지) 및 배포 웹 시뮬레이션(Netlify)을 실시간으로 조작합니다.
                </p>
              </div>
            </div>

            {/* Custom Upload & Guide Buttons */}
            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              <button
                id="open-guide-btn"
                onClick={() => setIsGuideOpen(!isGuideOpen)}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Netlify 배포 연동 가이드</span>
              </button>

              <button
                id="upload-sim-btn"
                onClick={() => {
                  setEditingSimulation(null);
                  setIsUploadModalOpen(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-md transition-all hover:scale-102"
              >
                <PlusCircle className="w-4 h-4" />
                <span>새 시뮬레이션 등록 / 업로드</span>
              </button>
            </div>
          </div>

          {/* Guide Popover Card (Collapsible) */}
          {isGuideOpen && (
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-indigo-700/60 text-white shadow-xl space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-indigo-800/60 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  <h3 className="text-sm font-bold text-teal-300">
                    💡 장광익 선생님의 Netlify 시뮬레이션 배포 및 본 포털 연동 안내
                  </h3>
                </div>
                <button
                  onClick={() => setIsGuideOpen(false)}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  닫기 ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed text-slate-300">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                  <span className="font-bold text-teal-300 block flex items-center gap-1">
                    1️⃣ Netlify 배포본 실시간 연동
                  </span>
                  <p className="text-[11px] text-slate-300">
                    선생님이 배포하신 주소(<code>https://majestic-yeot-22c55a.netlify.app/</code>)는 기본 탑재되어 있으며, 새 시뮬레이션 등록 버튼을 통해 언제든 새로운 Netlify/Vercel URL을 추가할 수 있습니다.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                  <span className="font-bold text-teal-300 block flex items-center gap-1">
                    2️⃣ 안전한 샌드박스 & 반응형
                  </span>
                  <p className="text-[11px] text-slate-300">
                    외부 사이트는 고화질 반응형 <code>&lt;iframe&gt;</code> 샌드박스로 로드되며, 학생 환경에 맞춰 <strong>PC/태블릿/모바일 뷰포트 전환</strong> 및 <strong>새 탭 원본 열기</strong>를 지원합니다.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                  <span className="font-bold text-teal-300 block flex items-center gap-1">
                    3️⃣ 학생부 세특 탐구 보고서 연계
                  </span>
                  <p className="text-[11px] text-slate-300">
                    학생들이 시뮬레이션을 조작한 뒤 하단의 <strong>[시사 이슈 & 논문 읽기]</strong>와 <strong>[탐구 보고서 제출]</strong> 버튼을 통해 실험 결론을 즉시 기록하도록 유도할 수 있습니다.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Unit / Chapter Filter Navigation Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <span className="text-slate-500 font-semibold flex items-center gap-1 px-1 shrink-0">
              <Filter className="w-3.5 h-3.5" /> 2022 개정 단원 분류:
            </span>
            <button
              onClick={() => setSelectedChapterFilter('all')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
                selectedChapterFilter === 'all'
                  ? 'bg-slate-900 text-teal-400 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              전체 단원 ({simulationList.length})
            </button>
            <button
              onClick={() => setSelectedChapterFilter(1)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
                selectedChapterFilter === 1
                  ? 'bg-slate-900 text-teal-400 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              1단원. 화학의 언어 (몰·양적관계)
            </button>
            <button
              onClick={() => setSelectedChapterFilter(2)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
                selectedChapterFilter === 2
                  ? 'bg-slate-900 text-teal-400 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              2단원. 물질의 구조와 성질 (전기분해·VSEPR)
            </button>
            <button
              onClick={() => setSelectedChapterFilter(3)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
                selectedChapterFilter === 3
                  ? 'bg-slate-900 text-teal-400 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              3단원. 화학 평형 (동적평형·르샤틀리에)
            </button>
            <button
              onClick={() => setSelectedChapterFilter(4)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
                selectedChapterFilter === 4
                  ? 'bg-slate-900 text-teal-400 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              4단원. 역동적인 화학 반응 (몰농도·중화적정)
            </button>
            <button
              onClick={() => setSelectedChapterFilter('custom')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 flex items-center gap-1 ${
                selectedChapterFilter === 'custom'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>선생님 배포작 & Netlify ({simulationList.filter(s => s.type === 'custom_web').length})</span>
            </button>
          </div>

          {/* Simulation Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredSimulations.map((sim) => {
              const isActive = activeSimulationId === sim.id;
              const isCustom = sim.type === 'custom_web';

              return (
                <button
                  key={sim.id}
                  id={`sim-card-${sim.id}`}
                  onClick={() => setActiveSimulationId(sim.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-800 shadow-md ring-2 ring-teal-400'
                      : 'bg-white border-slate-200 hover:border-teal-400 hover:bg-slate-50/80 text-slate-800'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className={`px-2 py-0.5 rounded-md font-bold ${
                        isActive 
                          ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30' 
                          : isCustom 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {sim.badge}
                      </span>
                      <span className={`font-mono ${isActive ? 'text-teal-200' : 'text-slate-400'}`}>
                        {sim.chapterNum ? `${sim.chapterNum}단원` : '통합'} • {sim.difficulty}
                      </span>
                    </div>

                    <h3 className="font-bold text-xs sm:text-sm line-clamp-1 mt-0.5">
                      {sim.title}
                    </h3>

                    {sim.achievementStandard && (
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-semibold ${
                          isActive 
                            ? 'bg-indigo-950/80 text-indigo-300 border border-indigo-700/60' 
                            : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        }`}>
                          {sim.achievementStandard}
                        </span>
                      </div>
                    )}

                    <p className={`text-[11px] line-clamp-2 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                      {sim.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 mt-2 border-t border-slate-100/10 flex items-center justify-between text-[10px]">
                    <span className={isActive ? 'text-teal-300 font-bold' : 'text-slate-400'}>
                      {isCustom ? '🌐 Netlify/웹 실행' : '⚡ 캔버스 실시간 실행'}
                    </span>
                    <span className={`font-bold flex items-center gap-0.5 ${isActive ? 'text-teal-400' : 'text-teal-600'}`}>
                      {isActive ? '실행 중 ▶' : '선택하기 →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Simulation Viewport Engine */}
          <div className="transition-all duration-300 pt-1">
            {activeSimulationId === 'mole' && <MoleStoichiometrySimulator />}
            {activeSimulationId === 'orbital' && <OrbitalSpectrumSimulator />}
            {activeSimulationId === 'vsepr' && <VseprSimulator />}
            {activeSimulationId === 'titration' && <TitrationSimulator />}
            {activeSimulationId === 'equilibrium' && <EquilibriumSimulator />}
            {activeSimulationId === 'galvanic' && <GalvanicSimulator />}
            {activeSim.type === 'custom_web' && (
              <CustomWebSimulator
                simulation={activeSim}
                onEdit={() => {
                  setEditingSimulation(activeSim);
                  setIsUploadModalOpen(true);
                }}
                onDelete={activeSim.id !== 'custom-netlify-sim' ? () => handleDeleteSimulation(activeSim.id) : undefined}
              />
            )}
          </div>

          {/* Connected Current Affairs & Research Linkage Banner */}
          {onNavigateTab && (
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg border border-indigo-800/60">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center justify-center shrink-0">
                  <Newspaper className="w-5 h-5 text-indigo-300" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-indigo-500/30 text-indigo-200 text-[10px] font-bold">
                      {activeSim.chapterNum ? `${activeSim.chapterNum}단원 연계 시사 & 학술 논문` : '화학 I 연계 탐구'}
                    </span>
                    <span className="text-xs font-bold text-teal-300">학생부 세특 심화 탐구 추천</span>
                  </div>
                  <p className="text-xs text-indigo-100 mt-1">
                    {activeSim.chapterNum === 1 && '🌱 친환경 생분해성 바이오 플라스틱(PLA) 합성 반응의 몰 질량 및 수득률 분석'}
                    {activeSim.chapterNum === 2 && '⚡ 페로브스카이트 태양전지의 오비탈 에너지 밴드갭 엔지니어링 & 광전 효율'}
                    {activeSim.chapterNum === 3 && '🧬 알파폴드3 AI 분자구조 예측 & 맥신(MXene) 나노소재 결합 원리'}
                    {activeSim.chapterNum === 4 && (
                      activeSimulationId === 'titration'
                        ? '🧪 미세플라스틱 분해 효소 FAST-PETase & 영구잔류물질(PFAS) 촉매 분해'
                        : activeSimulationId === 'equilibrium'
                        ? '🌍 탄소 포집·활용(CCUS)과 르샤틀리에 화학 평형 이동 심층 분석'
                        : '⚡ 전고체 리튬 배터리 산화·환원 메커니즘 & 그린수소 수전해 기술'
                    )}
                    {!activeSim.chapterNum && '🔬 최신 화학 연구와 실생활 첨단 신소재 개발 메커니즘 심층 분석'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  const targetChap = activeSim.chapterNum || 4;
                  if (targetChap === 1) {
                    onNavigateTab('currentAffairs', { articleId: 'news-pla-bioplastic', chapterNum: 1 });
                  } else if (targetChap === 2) {
                    onNavigateTab('currentAffairs', { articleId: 'news-perovskite-solar', chapterNum: 2 });
                  } else if (targetChap === 3) {
                    onNavigateTab('currentAffairs', { articleId: 'news-alphafold-vsepr', chapterNum: 3 });
                  } else {
                    onNavigateTab('currentAffairs', { articleId: 'news-solid-battery', chapterNum: 4 });
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all shadow-md hover:scale-102"
              >
                <span>시사 이슈 & 논문 읽기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* 2. 교과서 PDF 자료실 섹션 */}
      {(resourceSection === 'all' || resourceSection === 'textbooks') && (
        <section className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900">
                  교과서 PDF 및 단원별 핵심 요약집 자료실
                </h2>
                <p className="text-[11px] text-slate-500">
                  저작권 보호를 위해 학생 전용 비밀번호(수업코드: 2026 또는 학번) 입력 후 열람/다운로드
                </p>
              </div>
            </div>
          </div>

          {/* Textbook Chapters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {TEXTBOOKS.map((tb) => (
              <div
                key={tb.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-slate-900 text-teal-400 font-bold text-xs flex items-center justify-center shadow-xs">
                        {tb.chapterNum}
                      </span>
                      <div>
                        <h3 className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-teal-700 transition-colors">
                          {tb.title}
                        </h3>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {tb.pageRange} • {tb.fileSize}
                        </span>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      비번 보호
                    </span>
                  </div>

                  {/* Subtopics List */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-[10px] font-bold text-slate-500 block">단원 소주제:</span>
                    {tb.subtopics.map((sub, i) => (
                      <div key={i} className="text-[11px] text-slate-700 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                        <span>{sub}</span>
                      </div>
                    ))}
                  </div>

                  {/* Key summary highlights preview */}
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-slate-600 block">핵심 요약 미리보기:</span>
                    <p className="text-[11px] text-slate-600 line-clamp-2 bg-teal-50/40 p-2 rounded-lg border border-teal-100">
                      {tb.summaryHighlights[0]}
                    </p>
                  </div>
                </div>

                {/* Open / Download Trigger Button */}
                <button
                  id={`textbook-open-btn-${tb.id}`}
                  onClick={() => onOpenTextbookModal(tb)}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <Lock className="w-3.5 h-3.5 text-teal-400" />
                  비밀번호 입력하고 교과서 요약집 열람하기
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Upload / Edit Simulation Modal */}
      <UploadSimulationModal
        isOpen={isUploadModalOpen}
        onClose={() => {
          setIsUploadModalOpen(false);
          setEditingSimulation(null);
        }}
        onSave={handleSaveSimulation}
        initialData={editingSimulation}
        user={user}
      />
    </div>
  );
};
