import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  BookOpen, 
  Layers, 
  FileText, 
  GraduationCap, 
  Link2, 
  Tag, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Wand2,
  Bookmark,
  Plus,
  Trash2
} from 'lucide-react';
import { CurrentAffairArticle, AcademicPaper, UserProfile } from '../types';

interface UploadCurrentAffairsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (article: CurrentAffairArticle) => void;
  initialData?: CurrentAffairArticle | null;
  user: UserProfile | null;
}

export const LOCAL_STORAGE_CUSTOM_ARTICLES_KEY = 'ppchemistry_custom_current_affairs_v1';

export function getStoredCustomArticles(): CurrentAffairArticle[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_CUSTOM_ARTICLES_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load custom articles from localStorage:', err);
    return [];
  }
}

export function saveCustomArticleToStorage(article: CurrentAffairArticle): CurrentAffairArticle[] {
  const current = getStoredCustomArticles();
  const existingIdx = current.findIndex(a => a.id === article.id);
  let updated: CurrentAffairArticle[];
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = article;
  } else {
    updated = [article, ...current];
  }
  try {
    localStorage.setItem(LOCAL_STORAGE_CUSTOM_ARTICLES_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Error saving article to storage', e);
  }
  return updated;
}

export function deleteCustomArticleFromStorage(articleId: string): CurrentAffairArticle[] {
  const current = getStoredCustomArticles();
  const updated = current.filter(a => a.id !== articleId);
  try {
    localStorage.setItem(LOCAL_STORAGE_CUSTOM_ARTICLES_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Error deleting article from storage', e);
  }
  return updated;
}

export const UploadCurrentAffairsModal: React.FC<UploadCurrentAffairsModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  user
}) => {
  const [title, setTitle] = useState<string>(initialData?.title || '');
  const [category, setCategory] = useState<CurrentAffairArticle['category']>(
    initialData?.category || '친환경/탄소중립'
  );
  const [chapterNum, setChapterNum] = useState<1 | 2 | 3 | 4>(
    initialData?.chapterNum || 1
  );
  const [summary, setSummary] = useState<string>(initialData?.summary || '');
  const [detailedContent, setDetailedContent] = useState<string>(initialData?.detailedContent || '');
  const [curriculumLink, setCurriculumLink] = useState<string>(initialData?.curriculumLink || '');
  const [explorationTip, setExplorationTip] = useState<string>(initialData?.explorationTip || '');
  const [source, setSource] = useState<string>(
    initialData?.source || (user?.displayName ? `${user.displayName} (화학교육 자료실)` : '장광익 선생님 & 과학 저널')
  );
  const [tagsText, setTagsText] = useState<string>(
    initialData?.tags?.join(', ') || '최신시사, 화학I연계, 세특탐구'
  );
  const [accentColor, setAccentColor] = useState<string>(
    initialData?.accentColor || 'from-teal-500 to-emerald-600'
  );

  // Academic Papers
  const [papers, setPapers] = useState<AcademicPaper[]>(
    initialData?.academicPapers || [
      {
        title: '',
        journal: '',
        year: 2026,
        authors: '',
        doi: '',
        url: '',
        summary: '',
        seukTeukPoint: ''
      }
    ]
  );

  const [isAiSuggesting, setIsAiSuggesting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setCategory(initialData.category);
      setChapterNum(initialData.chapterNum);
      setSummary(initialData.summary);
      setDetailedContent(initialData.detailedContent);
      setCurriculumLink(initialData.curriculumLink);
      setExplorationTip(initialData.explorationTip);
      setSource(initialData.source);
      setTagsText(initialData.tags.join(', '));
      setAccentColor(initialData.accentColor);
      setPapers(initialData.academicPapers && initialData.academicPapers.length > 0 
        ? initialData.academicPapers 
        : [{ title: '', journal: '', year: 2026, authors: '', doi: '', url: '', summary: '', seukTeukPoint: '' }]
      );
    } else {
      // Reset defaults for new upload
      setTitle('');
      setCategory('친환경/탄소중립');
      setChapterNum(1);
      setSummary('');
      setDetailedContent('');
      setCurriculumLink('');
      setExplorationTip('');
      setSource(user?.displayName ? `${user.displayName} (화학교육 자료실)` : '장광익 선생님 & 과학 저널');
      setTagsText('최신시사, 화학I연계, 세특탐구');
      setAccentColor('from-teal-500 to-emerald-600');
      setPapers([{ title: '', journal: '', year: 2026, authors: '', doi: '', url: '', summary: '', seukTeukPoint: '' }]);
    }
  }, [initialData, isOpen, user]);

  if (!isOpen) return null;

  const chapterNames: Record<number, string> = {
    1: '1단원. 화학의 첫걸음',
    2: '2단원. 원자의 세계',
    3: '3단원. 화학 결합과 분자의 세계',
    4: '4단원. 역동적인 화학 반응'
  };

  const handleAddPaper = () => {
    setPapers(prev => [
      ...prev,
      {
        title: '',
        journal: '',
        year: 2026,
        authors: '',
        doi: '',
        url: '',
        summary: '',
        seukTeukPoint: ''
      }
    ]);
  };

  const handleRemovePaper = (idx: number) => {
    setPapers(prev => prev.filter((_, i) => i !== idx));
  };

  const handlePaperChange = (index: number, field: keyof AcademicPaper, value: any) => {
    setPapers(prev => {
      const copy = [...prev];
      copy[index] = {
        ...copy[index],
        [field]: value
      };
      return copy;
    });
  };

  // AI Assistant: Auto-generates summary, curriculum link & student exploration tip from title
  const handleAiAutoDraft = () => {
    if (!title.trim()) {
      setErrorMsg('먼저 기사/이슈 제목 또는 핵심 주제 키워드를 입력해주세요.');
      return;
    }
    setErrorMsg(null);
    setIsAiSuggesting(true);

    setTimeout(() => {
      // Intelligent pattern matching based on keywords in title
      const t = title.toLowerCase();
      let detectedChapter: 1 | 2 | 3 | 4 = 1;
      let detectedCat: CurrentAffairArticle['category'] = '친환경/탄소중립';
      let autoCurriculum = '고2 화학 1단원: 화학과 우리 생활, 탄소 화합물의 유용성, 물질의 양(몰)';
      let autoTip = `세특 탐구 아이디어: ‘${title}의 화학 결합 및 반응 메커니즘을 교과서 핵심 원리와 비교 분석하고, 환경적·산업적 기대 효과를 정리한 심화 보고서’`;
      let autoSummary = `${title}에 적용된 최신 화학적 합성 및 반응 메커니즘을 규명하고, 지속 가능한 미래 사회를 위한 친환경 공학적 가치를 조명합니다.`;

      if (t.includes('배터리') || t.includes('전지') || t.includes('리튬') || t.includes('에너지') || t.includes('전위')) {
        detectedChapter = 4;
        detectedCat = '에너지/배터리';
        autoCurriculum = '고2 화학 4단원: 산화·환원 반응, 화학 전지(갈바니 전지), 전위차와 표준 환원 전위, 전자의 이동';
        autoTip = `세특 탐구 아이디어: ‘${title}의 충·방전 산화환원 반응식 분석 및 표준 환원 전위($E^\\circ$)를 이용한 기전력과 깁스 자유 에너지 변화 유도’`;
        autoSummary = `차세대 고에너지 밀도 배터리의 전극 계면 산화-환원 반응 효율 향상 및 가역적 이온 이동 메커니즘을 심층 분석합니다.`;
      } else if (t.includes('오비탈') || t.includes('원자') || t.includes('양자') || t.includes('초전도') || t.includes('동위원소') || t.includes('핵융합')) {
        detectedChapter = 2;
        detectedCat = '신소재/나노';
        autoCurriculum = '고2 화학 2단원: 현대 원자 모형(오비탈), 전자 배치와 스핀 양자수, 주기율표와 유효 핵전하, 동위원소';
        autoTip = `세특 탐구 아이디어: ‘${title}에 나타나는 전자 궤도함수(오비탈) 준위 갈림 및 훈트 규칙에 따른 스핀 자기적 성질의 양자화학적 고찰’`;
        autoSummary = `원자의 전자 오비탈 에너지 준위와 격자 내 전자쌍 상호작용을 통해 발현되는 특이 양자 물리화학적 현상을 다룹니다.`;
      } else if (t.includes('극성') || t.includes('vsepr') || t.includes('분자') || t.includes('결합') || t.includes('수소결합') || t.includes('맥신') || t.includes('페로브스카이트') || t.includes('단백질') || t.includes('알파폴드') || t.includes('pfas')) {
        detectedChapter = 3;
        detectedCat = '노벨화학상';
        autoCurriculum = '고2 화학 3단원: 분자의 입체 구조(VSEPR), 전기음성도와 결합의 극성, 쌍극자 모멘트, 수소 결합과 분자 간 힘';
        autoTip = `세특 탐구 아이디어: ‘${title}의 3차원 분자 기하 구조 및 원자 간 전기음성도 차이에 따른 쌍극자 모멘트 벡터 합 시뮬레이션 분석’`;
        autoSummary = `전자쌍 반발 이론(VSEPR)과 전기음성도 차이에 의한 결합 극성이 3차원 나노·바이오 구조의 기능성을 결정짓는 메커니즘을 밝힙니다.`;
      } else if (t.includes('평형') || t.includes('르샤틀리에') || t.includes('ph') || t.includes('중화') || t.includes('적정') || t.includes('ccus') || t.includes('수전해') || t.includes('효소')) {
        detectedChapter = 4;
        detectedCat = '친환경/탄소중립';
        autoCurriculum = '고2 화학 4단원: 동적 평형, 르샤틀리에 원리, 물의 자동 이온화와 pH, 산·염기 중화 적정';
        autoTip = `세특 탐구 아이디어: ‘${title}의 반응 조건(온도, 압력, 농도) 변화에 따른 르샤틀리에 평형 이동 예측 및 활성화 에너지 장벽 계산’`;
        autoSummary = `동적 화학 평형 상태와 르샤틀리에 원리를 응용하여 반응 수득률을 극대화하고 유해 물질을 무해한 성분으로 전환하는 화학 반응 경로입니다.`;
      }

      setChapterNum(detectedChapter);
      setCategory(detectedCat);
      if (!summary) setSummary(autoSummary);
      if (!curriculumLink) setCurriculumLink(autoCurriculum);
      if (!explorationTip) setExplorationTip(autoTip);
      if (!detailedContent) {
        setDetailedContent(`[화학적 메커니즘과 핵심 원리]\n1. 기본 반응 및 분자 구조:\n   - 화학 반응식 또는 핵심 분자 골격의 특성\n2. 교과 원리 연계:\n   - ${chapterNames[detectedChapter]}의 핵심 개념(결합, 전하 이동, 평형) 적용\n3. 실증 데이터 및 과학적 의의:\n   - 신기술이 기존 한계를 극복한 물리화학적 원인`);
      }

      setIsAiSuggesting(false);
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('시사 이슈 제목을 입력해주세요.');
      return;
    }
    if (!summary.trim()) {
      setErrorMsg('한 줄 핵심 요약을 입력해주세요.');
      return;
    }
    if (!detailedContent.trim()) {
      setErrorMsg('상세 화학 원리 및 메커니즘 내용을 입력해주세요.');
      return;
    }

    const tagList = tagsText
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const validPapers = papers.filter(p => p.title.trim().length > 0);

    const newArticle: CurrentAffairArticle = {
      id: initialData?.id || `custom-article-${Date.now()}`,
      chapterNum,
      chapterName: chapterNames[chapterNum],
      category,
      title: title.trim(),
      summary: summary.trim(),
      detailedContent: detailedContent.trim(),
      curriculumLink: curriculumLink.trim() || `고2 화학 ${chapterNum}단원 핵심 성취기준 연계`,
      explorationTip: explorationTip.trim() || `세특 탐구 아이디어: ‘${title.trim()}의 교과 원리 연계 심층 탐구 보고서’`,
      date: initialData?.date || new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
      tags: tagList.length > 0 ? tagList : ['최신시사', '화학I연계', '세특탐구'],
      source: source.trim() || '장광익 선생님 & 과학 저널',
      likes: initialData?.likes || 0,
      accentColor: accentColor || 'from-teal-500 to-emerald-600',
      academicPapers: validPapers
    };

    // Save to localStorage for instant persistence
    saveCustomArticleToStorage(newArticle);
    onSave(newArticle);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl text-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-300 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {initialData ? '📰 화학 시사 이슈 & 학술 기사 수정' : '🚀 신규 화학 시사 이슈 & 학생부 세특 기사 등록'}
              </h3>
              <p className="text-xs text-slate-400">
                선생님과 학생이 최신 과학 트렌드를 직접 등록하고 1~4단원 교과 원리 및 학술 논문과 연계합니다.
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

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {errorMsg && (
            <div className="p-3 bg-rose-500/20 border border-rose-500/50 rounded-xl text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Title & AI Draft Tool */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-200">
                기사 / 시사 이슈 제목 <span className="text-teal-400">*</span>
              </label>
              <button
                type="button"
                onClick={handleAiAutoDraft}
                disabled={isAiSuggesting}
                className="px-2.5 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/40 text-[11px] font-bold flex items-center gap-1 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>{isAiSuggesting ? 'AI 추천 분석 중...' : '✨ 제목 기반 교과·세특 자동 초안 생성'}</span>
              </button>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 초전도체와 양자 물질의 d-오비탈 쿠퍼쌍 전자 결합 메커니즘"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
              required
            />
          </div>

          {/* Chapter & Category Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-200">
                연계 교과 단원 <span className="text-teal-400">*</span>
              </label>
              <select
                value={chapterNum}
                onChange={(e) => setChapterNum(Number(e.target.value) as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value={1}>1단원. 화학의 첫걸음 (몰·농도·탄소화합물)</option>
                <option value={2}>2단원. 원자의 세계 (오비탈·주기율·동위원소)</option>
                <option value={3}>3단원. 화학 결합과 분자의 세계 (VSEPR·극성·수소결합)</option>
                <option value={4}>4단원. 역동적인 화학 반응 (평형·산화환원·pH·중화)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-200">
                시사 카테고리 테마 <span className="text-teal-400">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="친환경/탄소중립">친환경/탄소중립</option>
                <option value="신소재/나노">신소재/나노</option>
                <option value="에너지/배터리">에너지/배터리</option>
                <option value="바이오/의약">바이오/의약</option>
                <option value="노벨화학상">노벨화학상</option>
                <option value="반도체/전자재료">반도체/전자재료</option>
              </select>
            </div>
          </div>

          {/* One Line Summary */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-200">
              한 줄 핵심 요약 (카드 썸네일에 표시) <span className="text-teal-400">*</span>
            </label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="예: 나노 결정 격자 내 전자쌍 상호작용과 결합 에너지를 조절하여 상온 초전도성을 탐구하는 최신 양자 화학 연구..."
              className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 leading-relaxed"
              required
            />
          </div>

          {/* Detailed Content (Chemical Mechanism) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-200">
                상세 화학 원리 및 반응 메커니즘 (Markdown 지원) <span className="text-teal-400">*</span>
              </label>
              <span className="text-[11px] text-slate-400">화학 반응식 및 번호별 풀이 작성</span>
            </div>
            <textarea
              rows={6}
              value={detailedContent}
              onChange={(e) => setDetailedContent(e.target.value)}
              placeholder="[화학적 메커니즘과 원리]&#10;1. 화학 반응식: 2H₂O(l) → 2H₂(g) + O₂(g)&#10;2. 결합 극성 및 전자 이동 원리...&#10;3. 신기술의 과학적 의의..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 font-mono leading-relaxed"
              required
            />
          </div>

          {/* 2022 Curriculum Link & SeukTeuk Exploration Tip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-teal-300 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>고교 화학 교과 연계 성취기준</span>
              </label>
              <input
                type="text"
                value={curriculumLink}
                onChange={(e) => setCurriculumLink(e.target.value)}
                placeholder="예: 고2 화학 3단원: 결합의 극성과 전기음성도, VSEPR 이론"
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-300 flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>학생부 세특 심화 탐구 주제 추천</span>
              </label>
              <input
                type="text"
                value={explorationTip}
                onChange={(e) => setExplorationTip(e.target.value)}
                placeholder="예: ‘표면 작용기에 따른 쌍극자 모멘트와 용매 분산 안정성 비교 보고서’"
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Tags & Source */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-200">
                키워드 태그 (쉼표로 구분)
              </label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="예: 초전도체, 오비탈, 양자화학, 전하밀도"
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-200">
                출처 및 작성자
              </label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="예: Nature Materials & 장광익 선생님"
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          {/* Academic Papers Section (Optional Citation) */}
          <div className="pt-2 border-t border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Bookmark className="w-4 h-4 text-teal-400" />
                <span className="text-xs font-bold text-white">연계 학술 논문 (SCI/KCI 인용 정보)</span>
              </div>
              <button
                type="button"
                onClick={handleAddPaper}
                className="px-2 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/40 text-[11px] font-bold flex items-center gap-1 hover:bg-teal-500/30 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>논문 추가</span>
              </button>
            </div>

            {papers.map((paper, pIdx) => (
              <div key={pIdx} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-teal-400 font-mono">
                    # 논문 {pIdx + 1}
                  </span>
                  {papers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemovePaper(pIdx)}
                      className="text-slate-400 hover:text-rose-400 p-1"
                      title="삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={paper.title}
                    onChange={(e) => handlePaperChange(pIdx, 'title', e.target.value)}
                    placeholder="논문 제목 (예: Fundamental mechanisms of...)"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={paper.journal}
                      onChange={(e) => handlePaperChange(pIdx, 'journal', e.target.value)}
                      placeholder="저널 (Nature, Science)"
                      className="col-span-2 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500"
                    />
                    <input
                      type="number"
                      value={paper.year}
                      onChange={(e) => handlePaperChange(pIdx, 'year', parseInt(e.target.value) || 2026)}
                      placeholder="연도"
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={paper.authors}
                    onChange={(e) => handlePaperChange(pIdx, 'authors', e.target.value)}
                    placeholder="저자 (예: J. Doe, K. Smith et al.)"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500"
                  />
                  <input
                    type="text"
                    value={paper.url}
                    onChange={(e) => handlePaperChange(pIdx, 'url', e.target.value)}
                    placeholder="논문 DOI 링크 (https://doi.org/...)"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500"
                  />
                </div>

                <input
                  type="text"
                  value={paper.seukTeukPoint}
                  onChange={(e) => handlePaperChange(pIdx, 'seukTeukPoint', e.target.value)}
                  placeholder="세특 보고서 인용 포인트 (논문에서 인용할 핵심 화학 원리 한 줄)"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500"
                />
              </div>
            ))}
          </div>
        </form>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors"
          >
            취소
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs shadow-lg transition-all flex items-center gap-1.5 hover:scale-102"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{initialData ? '수정 내용 저장' : '🚀 시사 이슈 등록 완료'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
