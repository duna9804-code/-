import React, { useState, useEffect } from 'react';
import { 
  X, 
  Globe, 
  Sparkles, 
  Link, 
  BookOpen, 
  Layers, 
  HelpCircle, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  Wand2,
  Bookmark
} from 'lucide-react';
import { SimulationInfo, UserProfile } from '../types';
import { CURRICULUM_STANDARDS, detectChapterAndStandards, CurriculumStandard } from '../data/mockData';

interface UploadSimulationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (simulation: SimulationInfo) => void;
  initialData?: SimulationInfo | null;
  user: UserProfile | null;
}

export const UploadSimulationModal: React.FC<UploadSimulationModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  user
}) => {
  const [title, setTitle] = useState<string>(initialData?.title || '');
  const [subtitle, setSubtitle] = useState<string>(initialData?.subtitle || '');
  const [chapterNum, setChapterNum] = useState<number>(initialData?.chapterNum || 1);
  const [url, setUrl] = useState<string>(initialData?.url || '');
  const [difficulty, setDifficulty] = useState<'기초' | '표준' | '심화'>(initialData?.difficulty || '표준');
  const [badge, setBadge] = useState<string>(initialData?.badge || '1단원 교사 배포작');
  const [description, setDescription] = useState<string>(initialData?.description || '');
  const [selectedStandardCode, setSelectedStandardCode] = useState<string>(
    initialData?.standards?.[0] || '[12화학01-02]'
  );
  const [featuresText, setFeaturesText] = useState<string>(
    initialData?.features?.join(', ') || '1단원 몰 & 양적 관계 성취기준 연동, 실시간 인터랙티브 조작, 반응형 뷰포트'
  );
  const [showGuide, setShowGuide] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [autoDetectedInfo, setAutoDetectedInfo] = useState<string | null>(null);

  if (!isOpen) return null;

  const chapterNames: Record<number, string> = {
    1: '1단원. 화학의 언어',
    2: '2단원. 물질의 구조와 성질',
    3: '3단원. 화학 평형',
    4: '4단원. 역동적인 화학 반응'
  };

  const handleApplyAutoDetection = () => {
    const combinedText = `${url} ${title} ${subtitle} ${description} ${featuresText}`;
    const result = detectChapterAndStandards(combinedText);
    setChapterNum(result.suggestedChapterNum);
    if (result.suggestedStandards.length > 0) {
      setSelectedStandardCode(result.suggestedStandards[0].code);
      setBadge(`${result.suggestedChapterNum}단원 교사 배포작`);
    }
    setAutoDetectedInfo(`✨ 2022 개정 ${result.suggestedChapterName} (${result.suggestedStandards.map(s => s.code).join(', ')})으로 자동 분류되었습니다.`);
    setTimeout(() => setAutoDetectedInfo(null), 4000);
  };

  const handleUrlChange = (inputUrl: string) => {
    setUrl(inputUrl);
    setErrorMsg(null);

    // Auto-detect and auto-draft details when a URL is entered if fields are empty
    if (inputUrl.trim().length > 8) {
      const lower = inputUrl.toLowerCase();
      let autoTitle = title;
      let autoSub = subtitle;
      let autoDesc = description;
      let targetChap = chapterNum;

      if (lower.includes('majestic-yeot') || lower.includes('stoich') || lower.includes('mole')) {
        targetChap = 1;
        if (!title.trim() || title === '새 웹 시뮬레이션') {
          autoTitle = '🚀 [1단원] 몰 & 화학 반응식 양적 관계 시뮬레이터';
          autoSub = '아보가드로수, 기체 1몰 부피 22.4L 및 계수비 한계반응물 탐구';
          autoDesc = '반응물과 생성물의 몰수 변화와 질량 보존 법칙을 직관적인 비주얼 그래프로 실시간 탐구할 수 있는 인터랙티브 시뮬레이션입니다.';
        }
      } else if (lower.includes('orbital') || lower.includes('periodic') || lower.includes('atom')) {
        targetChap = 2;
        if (!title.trim()) {
          autoTitle = '⚛️ [2단원] 오비탈 전자 배치 & 원소 주기율 시뮬레이터';
          autoSub = '주양자수, 방위양자수, 파울리 배타원리 & 훈트 규칙 전자 채움';
          autoDesc = '원자 번호에 따른 오비탈 에너지 준위와 전자 배치 원리를 3D 시각화로 탐구하는 시뮬레이터입니다.';
        }
      } else if (lower.includes('vsepr') || lower.includes('molecule') || lower.includes('bond') || lower.includes('structure')) {
        targetChap = 2;
        if (!title.trim()) {
          autoTitle = '🧪 [2단원] 분자 구조 & VSEPR 전자쌍 반발 시뮬레이터';
          autoSub = '결합각, 입체수(SN), 비공유 전자쌍 반발력 및 극성 유무 판별';
          autoDesc = '전자쌍 간의 정전기적 반발을 최소화하는 3차원 분자 기하 구조를 실시간 회전하며 관찰하는 시뮬레이터입니다.';
        }
      } else if (lower.includes('equilibrium') || lower.includes('lechatelier') || lower.includes('habers')) {
        targetChap = 3;
        if (!title.trim()) {
          autoTitle = '⚖️ [3단원] 화학 평형 이동 & 르샤틀리에 원리 시뮬레이터';
          autoSub = '농도, 압력, 온도 변화에 따른 평형 이동 방향 및 평형 상수(K) 분석';
          autoDesc = '가역 반응에서 외부 조건 변화 시 평형이 어떻게 이동하는지 반응 지수 Q와 K를 비교하며 탐구하는 시뮬레이터입니다.';
        }
      } else if (lower.includes('titration') || lower.includes('acid') || lower.includes('neutral') || lower.includes('ph')) {
        targetChap = 4;
        if (!title.trim()) {
          autoTitle = '💧 [4단원] 중화 적정 & pH 곡선 실시간 시뮬레이터';
          autoSub = '뷰렛 적정량에 따른 pH 변화 곡선, 당량점 및 지시약 변색 판정';
          autoDesc = '강산-강염기, 약산-강염기 중화 적정 실험을 가상으로 수행하며 당량점과 완충 영역을 정밀하게 탐구합니다.';
        }
      } else if (lower.includes('galvanic') || lower.includes('battery') || lower.includes('redox') || lower.includes('voltaic')) {
        targetChap = 4;
        if (!title.trim()) {
          autoTitle = '⚡ [4단원] 화학 전지(볼타·다니엘) & 산화환원 반응 시뮬레이터';
          autoSub = '표준 전극 전위, 산화 환원 반응, 전자의 이동 방향 및 기전력(EMF) 분석';
          autoDesc = '아연-구리 반쪽 전지 반응과 염다리를 통한 이온 이동 메커니즘을 시각적으로 탐구하는 시뮬레이터입니다.';
        }
      } else if (!title.trim()) {
        try {
          const urlObj = new URL(inputUrl.startsWith('http') ? inputUrl : `https://${inputUrl}`);
          const hostname = urlObj.hostname.replace('www.', '');
          autoTitle = `🌐 [웹 시뮬레이션] ${hostname}`;
          autoSub = '실시간 인터랙티브 화학 탐구 웹 시뮬레이터';
        } catch {
          // Keep existing
        }
      }

      if (autoTitle !== title && !title.trim()) {
        setTitle(autoTitle);
        setSubtitle(autoSub);
        if (autoDesc) setDescription(autoDesc);
        setChapterNum(targetChap);
        const std = CURRICULUM_STANDARDS.find(s => s.chapterNum === targetChap);
        if (std) setSelectedStandardCode(std.code);
        setBadge(`${targetChap}단원 교사 배포작`);
      }
    }
  };

  const handleTestUrl = () => {
    if (!url) return;
    let finalUrl = url.trim();
    if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
      finalUrl = 'https://' + finalUrl;
    }
    window.open(finalUrl, '_blank', 'noopener,noreferrer');
  };

  const handleStandardSelect = (std: CurriculumStandard) => {
    setSelectedStandardCode(std.code);
    setChapterNum(std.chapterNum);
    setBadge(`${std.chapterNum}단원 교사 배포작`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!url.trim()) {
      setErrorMsg('배포된 웹 시뮬레이션 URL(주소)을 입력해주세요.');
      return;
    }

    let finalUrl = url.trim();
    if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
      finalUrl = 'https://' + finalUrl;
    }

    // Auto generate title if blank so link-only input works instantly
    let finalTitle = title.trim();
    if (!finalTitle) {
      try {
        const u = new URL(finalUrl);
        finalTitle = `🚀 [${chapterNum}단원] 웹 인터랙티브 시뮬레이션 (${u.hostname})`;
      } catch {
        finalTitle = `🚀 [${chapterNum}단원] 웹 인터랙티브 시뮬레이션`;
      }
    }

    const featureList = featuresText
      .split(',')
      .map(f => f.trim())
      .filter(f => f.length > 0);

    const standardObj = CURRICULUM_STANDARDS.find(s => s.code === selectedStandardCode);
    const standardSummary = standardObj ? `${standardObj.code} ${standardObj.topic}` : `[12화학0${chapterNum}-01]`;

    const newSim: SimulationInfo = {
      id: initialData?.id || `custom-sim-${Date.now()}`,
      chapterNum,
      chapter: chapterNames[chapterNum] || `${chapterNum}단원`,
      title: finalTitle,
      subtitle: subtitle.trim() || '웹 기반 실시간 화학 인터랙티브 시뮬레이션',
      badge: badge.trim() || `${chapterNum}단원 교사 배포작`,
      description: description.trim() || '웹 브라우저를 통해 직접 조작하고 반응 원리를 탐구할 수 있는 인터랙티브 시뮬레이션입니다.',
      features: featureList.length > 0 ? featureList : ['실시간 인터랙티브 조작', '반응형 고화질 뷰포트'],
      difficulty,
      type: 'custom_web',
      url: finalUrl,
      author: user?.displayName ? `${user.displayName} (${user.role === 'teacher' ? '선생님' : '학생'})` : '장광익 선생님',
      createdAt: initialData?.createdAt || new Date().toISOString(),
      achievementStandard: standardSummary,
      standards: [selectedStandardCode]
    };

    onSave(newSim);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl text-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-300 flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {initialData ? '웹 시뮬레이션 정보 수정' : '🚀 신규 웹 시뮬레이션 등록 / 2022 개정 단원 연동'}
              </h3>
              <p className="text-xs text-slate-400">
                Netlify, Vercel 등에 배포한 나만의 화학 시뮬레이션을 2022 개정 성취기준과 단원에 맞춰 자동 연동합니다.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto flex-1 text-xs">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-800/80 text-red-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {autoDetectedInfo && (
            <div className="p-3 rounded-xl bg-teal-950/80 border border-teal-500/60 text-teal-200 flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-teal-400" />
              <span>{autoDetectedInfo}</span>
            </div>
          )}

          {/* Quick preset for user's deployed Netlify app */}
          {!initialData && (
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-teal-950/60 to-indigo-950/60 border border-teal-800/50 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-[11px] font-bold text-teal-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> [1단원] 장광익 선생님 배포 Netlify 시뮬레이션 원클릭 채우기
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  https://majestic-yeot-22c55a.netlify.app/ (1단원: 몰, 양적 관계, 22.4L)
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTitle('🚀 [1단원 배포작] Netlify 인터랙티브 화학 시뮬레이터');
                  setSubtitle('원자량, 몰(mol), 기체 22.4L 및 화학 반응식 양적 관계 실시간 웹 실험실');
                  setUrl('https://majestic-yeot-22c55a.netlify.app/');
                  setChapterNum(1);
                  setSelectedStandardCode('[12화학01-02]');
                  setBadge('1단원 교사 배포작');
                  setDifficulty('표준');
                  setDescription('장광익 선생님이 직접 제작하여 배포한 1단원 화학 시뮬레이터입니다. 아보가드로수, 몰질량, 기체 1몰 부피(22.4L) 및 화학 반응식 계수비와 한계 반응물 ICE 표를 실시간으로 탐구합니다.');
                  setFeaturesText('1단원 몰 & 양적 관계 성취기준 연동, Netlify 실시간 호스팅, 고화질 반응형 뷰포트, 직관적 파라미터 조작');
                }}
                className="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shrink-0 shadow-xs"
              >
                1단원 배포작 적용
              </button>
            </div>
          )}

          {/* URL Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="font-bold text-slate-200 flex items-center gap-1">
                <Link className="w-3.5 h-3.5 text-teal-400" /> 배포된 웹 시뮬레이션 주소 (URL) *
              </label>
              {url && (
                <button
                  type="button"
                  onClick={handleTestUrl}
                  className="text-teal-400 hover:text-teal-300 flex items-center gap-1 font-semibold text-[11px]"
                >
                  <span>주소 테스트 (새 창)</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              )}
            </div>
            <input
              type="text"
              required
              placeholder="예: https://majestic-yeot-22c55a.netlify.app/ 또는 https://my-sim.vercel.app"
              value={url}
              onChange={(e) => handleUrlChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 font-mono text-xs"
            />
            <p className="text-[10px] text-slate-400">
              HTTPS 보안 프로토콜 주소를 권장합니다 (Netlify, Vercel, GitHub Pages 기본 지원).
            </p>
          </div>

          {/* Title and Badge */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="font-bold text-slate-200">시뮬레이션 제목 *</label>
                <button
                  type="button"
                  onClick={handleApplyAutoDetection}
                  className="text-teal-400 hover:text-teal-300 text-[10px] font-bold flex items-center gap-1"
                >
                  <Wand2 className="w-3 h-3" />
                  <span>단원/성취기준 자동 판별</span>
                </button>
              </div>
              <input
                type="text"
                required
                placeholder="예: 1단원 기체 부피와 화학 반응식 양적 관계 시뮬레이터"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setErrorMsg(null);
                }}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-200">배지 라벨</label>
              <input
                type="text"
                placeholder="예: 1단원 교사 배포작"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 text-xs"
              />
            </div>
          </div>

          {/* Chapter & 2022 Curriculum Achievement Standards Selector */}
          <div className="space-y-2 p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <div className="flex items-center justify-between">
              <label className="font-bold text-teal-300 flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5 text-teal-400" />
                2022 개정 핵심 교육과정 성취기준 선택 & 단원 자동 매핑
              </label>
              <span className="text-[10px] text-slate-400 font-mono">
                현재 선택: {chapterNames[chapterNum]}
              </span>
            </div>

            {/* Standard Pills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
              {CURRICULUM_STANDARDS.map((std) => {
                const isSelected = selectedStandardCode === std.code;
                return (
                  <button
                    key={std.code}
                    type="button"
                    onClick={() => handleStandardSelect(std)}
                    className={`p-2 rounded-xl border text-left transition-all flex flex-col justify-between gap-1 ${
                      isSelected
                        ? 'bg-teal-950/80 border-teal-400 ring-1 ring-teal-400 text-white'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className={`font-mono font-bold px-1.5 py-0.2 rounded ${
                        isSelected ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-teal-300'
                      }`}>
                        {std.code}
                      </span>
                      <span className="text-[10px] text-slate-400">{std.chapterNum}단원</span>
                    </div>
                    <p className="text-[11px] font-bold truncate">{std.topic}</p>
                    <p className="text-[10px] text-slate-400 line-clamp-1">{std.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chapter Select & Difficulty */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-200">연계 교과 단원 직접 선택</label>
              <select
                value={chapterNum}
                onChange={(e) => {
                  const num = parseInt(e.target.value);
                  setChapterNum(num);
                  const firstStd = CURRICULUM_STANDARDS.find(s => s.chapterNum === num);
                  if (firstStd) setSelectedStandardCode(firstStd.code);
                  setBadge(`${num}단원 교사 배포작`);
                }}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-hidden focus:border-teal-400 text-xs font-semibold"
              >
                <option value={1}>1단원. 화학의 언어 (몰, 양적 관계, 기체 22.4L)</option>
                <option value={2}>2단원. 물질의 구조와 성질 (전기분해, VSEPR, 극성)</option>
                <option value={3}>3단원. 화학 평형 (동적 평형, 르샤틀리에 원리)</option>
                <option value={4}>4단원. 역동적인 화학 반응 (몰농도, 중화적정, pH)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-200">학습 난이도</label>
              <div className="grid grid-cols-3 gap-2">
                {(['기초', '표준', '심화'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`py-2 rounded-xl border text-center font-bold transition-all ${
                      difficulty === d
                        ? 'bg-teal-500 text-slate-950 border-teal-400 shadow-xs'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Subtitle & Description */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-200">한 줄 요약 (부제목)</label>
            <input
              type="text"
              placeholder="예: 원자량, 몰(mol), 기체 22.4L 및 화학 반응식 양적 관계 실시간 웹 실험실"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-200">상세 설명 및 탐구 포인트</label>
            <textarea
              rows={2}
              placeholder="시뮬레이션에서 학생들이 조작해볼 수 있는 변수와 관찰 포인트를 적어주세요."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 text-xs resize-none"
            />
          </div>

          {/* Feature Tags */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-200">핵심 기능 태그 (쉼표로 구분)</label>
            <input
              type="text"
              placeholder="예: 1단원 몰 & 양적 관계 성취기준 연동, 반응형 뷰포트, ICE 표"
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 text-xs"
            />
          </div>

          {/* Guide Accordion */}
          <div className="border border-slate-800 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowGuide(!showGuide)}
              className="w-full p-3 bg-slate-950/80 hover:bg-slate-950 flex items-center justify-between text-slate-300 font-semibold transition-colors"
            >
              <span className="flex items-center gap-1.5 text-teal-400">
                <HelpCircle className="w-4 h-4" /> 💡 Netlify 배포 시뮬레이션 연동 팁 및 가이드
              </span>
              <span className="text-[11px] text-slate-500">{showGuide ? '접기' : '자세히 보기'}</span>
            </button>

            {showGuide && (
              <div className="p-3.5 bg-slate-950 text-[11px] text-slate-300 space-y-2 border-t border-slate-800 leading-relaxed">
                <p>
                  <strong>1. Netlify 배포 웹 앱 연동:</strong> Netlify에 배포된 정적 사이트(React, Vue, 바닐라 JS 등)는 본 포털의 안전한 <code>&lt;iframe&gt;</code> 샌드박스 플레이어를 통해 학생 화면에 바로 임베드되어 실행됩니다.
                </p>
                <p>
                  <strong>2. 반응형 뷰포트 지원:</strong> 본 허브는 데스크톱, 태블릿, 모바일 3가지 비율 전환과 [새 탭 전체화면 열기]를 기본 지원합니다.
                </p>
                <p>
                  <strong>3. 수업 활용 추천:</strong> 학생들에게 시뮬레이션을 조작하게 한 후, [학생 연구소 / 탐구 보고서 제출] 탭에서 실험 결과 보고서를 작성하게 연계하면 세특 작성이 매우 수월해집니다.
                </p>
              </div>
            )}
          </div>

          {/* Modal Footer Buttons */}
          <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold transition-all shadow-md flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{initialData ? '수정 완료' : '시뮬레이션 자료실에 등록하기'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

