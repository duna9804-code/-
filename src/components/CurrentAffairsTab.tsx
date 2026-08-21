import React, { useState, useEffect } from 'react';
import { 
  Newspaper, 
  Sparkles, 
  Tag, 
  ThumbsUp, 
  ExternalLink, 
  BookOpen, 
  Lightbulb, 
  Search, 
  CheckCircle,
  Share2,
  FileText,
  Link2,
  GraduationCap,
  ArrowRight,
  FlaskConical,
  Copy,
  ChevronRight,
  Layers,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import { CurrentAffairArticle, TabType, AcademicPaper, UserProfile } from '../types';
import { CURRENT_AFFAIRS_ARTICLES } from '../data/mockData';
import { 
  UploadCurrentAffairsModal, 
  getStoredCustomArticles, 
  deleteCustomArticleFromStorage 
} from './UploadCurrentAffairsModal';

interface CurrentAffairsTabProps {
  currentUserId?: string;
  user?: UserProfile | null;
  onNavigateTab?: (tab: TabType, options?: { articleId?: string; chapterNum?: number | 'all' }) => void;
  initialArticleId?: string;
  initialChapterNum?: number | 'all';
}

export function CurrentAffairsTab({ 
  currentUserId = 'student-guest', 
  user,
  onNavigateTab,
  initialArticleId,
  initialChapterNum
}: CurrentAffairsTabProps) {
  // Merge static mock data with custom user-uploaded articles from localStorage
  const [articles, setArticles] = useState<CurrentAffairArticle[]>(() => {
    const custom = getStoredCustomArticles();
    const map = new Map<string, CurrentAffairArticle>();
    custom.forEach(a => map.set(a.id, a));
    CURRENT_AFFAIRS_ARTICLES.forEach(a => {
      if (!map.has(a.id)) {
        map.set(a.id, a);
      }
    });
    return Array.from(map.values());
  });

  const [selectedChapterNum, setSelectedChapterNum] = useState<number | 'all'>(initialChapterNum ?? 'all');
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'list' | 'detail'>(() => initialArticleId ? 'detail' : 'list');
  const [selectedArticle, setSelectedArticle] = useState<CurrentAffairArticle | null>(() => {
    if (initialArticleId) {
      const found = articles.find(a => a.id === initialArticleId);
      if (found) return found;
    }
    return articles[0] || CURRENT_AFFAIRS_ARTICLES[0];
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedCitation, setCopiedCitation] = useState<string | null>(null);

  // Upload/Edit Modal states
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [editingArticle, setEditingArticle] = useState<CurrentAffairArticle | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialArticleId) {
      const found = articles.find(a => a.id === initialArticleId);
      if (found) {
        setSelectedArticle(found);
        setSelectedChapterNum(found.chapterNum);
        setViewMode('detail');
      }
    } else if (initialChapterNum !== undefined) {
      setSelectedChapterNum(initialChapterNum);
    }
  }, [initialArticleId, initialChapterNum, articles]);

  const categories = ['전체', '친환경/탄소중립', '신소재/나노', '노벨화학상', '에너지/배터리', '바이오/의약', '반도체/전자재료'];

  const chapterList = [
    { num: 'all' as const, label: '전체 단원 (All)', count: articles.length },
    { num: 1 as const, label: '1단원. 화학의 첫걸음', count: articles.filter(a => a.chapterNum === 1).length },
    { num: 2 as const, label: '2단원. 원자의 세계', count: articles.filter(a => a.chapterNum === 2).length },
    { num: 3 as const, label: '3단원. 화학 결합과 분자의 세계', count: articles.filter(a => a.chapterNum === 3).length },
    { num: 4 as const, label: '4단원. 역동적인 화학 반응', count: articles.filter(a => a.chapterNum === 4).length }
  ];

  const filteredArticles = articles.filter(item => {
    const matchChapter = selectedChapterNum === 'all' || item.chapterNum === selectedChapterNum;
    const matchCat = selectedCategory === '전체' || item.category === selectedCategory;
    const matchSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        item.curriculumLink.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        item.chapterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchChapter && matchCat && matchSearch;
  });

  const handleLike = (articleId: string) => {
    setArticles(prev => prev.map(art => {
      if (art.id === articleId) {
        return { ...art, likes: art.likes + 1 };
      }
      return art;
    }));
    if (selectedArticle && selectedArticle.id === articleId) {
      setSelectedArticle(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
    }
  };

  const handleShare = (art: CurrentAffairArticle) => {
    setCopiedId(art.id);
    navigator.clipboard?.writeText(`[뻔뻔한 화학교실 시사 & 세특] ${art.title} (${art.chapterName}) - ${art.curriculumLink}`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCitation = (paper: AcademicPaper, articleTitle: string) => {
    const citation = `[참고 논문 인용] ${paper.authors} (${paper.year}). "${paper.title}". ${paper.journal}. DOI: ${paper.doi || 'N/A'}\n- 세특 탐구 연계: [뻔뻔한 화학] ${articleTitle} 연계 주제 분석`;
    navigator.clipboard?.writeText(citation);
    setCopiedCitation(paper.title);
    setTimeout(() => setCopiedCitation(null), 2500);
  };

  const openArticleDetail = (art: CurrentAffairArticle) => {
    setSelectedArticle(art);
    setViewMode('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectArticleById = (id: string) => {
    const found = articles.find(a => a.id === id);
    if (found) {
      setSelectedArticle(found);
      setViewMode('detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenUpload = (artToEdit?: CurrentAffairArticle) => {
    setEditingArticle(artToEdit || null);
    setIsUploadModalOpen(true);
  };

  const handleSaveArticle = (saved: CurrentAffairArticle) => {
    setArticles(prev => {
      const idx = prev.findIndex(a => a.id === saved.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = saved;
        return copy;
      }
      return [saved, ...prev];
    });
    setSelectedArticle(saved);
    setActionNotice(`🎉 "${saved.title}" 기사가 성공적으로 등록/반영되었습니다!`);
    setTimeout(() => setActionNotice(null), 4000);
  };

  const handleDeleteArticle = (articleId: string, title: string) => {
    if (!window.confirm(`정말로 "${title}" 기사를 삭제하시겠습니까?`)) {
      return;
    }
    deleteCustomArticleFromStorage(articleId);
    setArticles(prev => prev.filter(a => a.id !== articleId));
    if (selectedArticle?.id === articleId) {
      setViewMode('list');
      setSelectedArticle(articles.find(a => a.id !== articleId) || null);
    }
    setActionNotice(`🗑️ "${title}" 기사가 삭제되었습니다.`);
    setTimeout(() => setActionNotice(null), 3500);
  };

  // Next and Previous Article navigation
  const currentIndex = selectedArticle ? articles.findIndex(a => a.id === selectedArticle.id) : -1;
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle = currentIndex >= 0 && currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  return (
    <div className="space-y-6">
      {/* Action Notification Toast */}
      {actionNotice && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/50 rounded-2xl text-emerald-300 text-xs sm:text-sm font-bold flex items-center gap-2.5 shadow-lg">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-7 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-400/30">
              <Newspaper className="w-3.5 h-3.5" />
              <span>최신 과학 트렌드 & 학생부 세특 심화 탐구 아카이브</span>
            </div>

            {/* Direct Upload Button in Banner */}
            <button
              onClick={() => handleOpenUpload()}
              className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg transition-all hover:scale-102"
            >
              <Plus className="w-4 h-4" />
              <span>+ 최신 시사 이슈 / 학술 기사 등록</span>
            </button>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2 flex-wrap">
            <span>화학 시사 이슈 & 학술 논문 허브</span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-400/30 font-mono">
              총 {articles.length}편의 심층 테마 & SCI 논문 수록
            </span>
          </h2>
          <p className="text-indigo-100 text-xs sm:text-sm leading-relaxed max-w-3xl">
            전고체 배터리, mRNA LNP, 나트륨 이온 전지, 초전도체, 탄소 포집(CCUS), 맥신(MXene) 나노소재 등 현대 과학계의 최전선 이슈 속에 담긴 
            <strong> 고2 화학 I 교과 원리(1~4단원)</strong>를 심층 분석하고, <strong>실제 SCI 논문 인용 및 학생부 세특 탐구 보고서</strong>로 발전시켜 보세요.
          </p>
        </div>
      </div>

      {/* Chapter Selector Hub (해당 챕터를 누르면 이와 관련된 시사로 이동) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Layers className="w-4 h-4 text-indigo-600" />
            <span>단원별 시사 이슈 바로가기 (Chapter Hub)</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleOpenUpload()}
              className="text-xs font-bold text-teal-700 hover:text-teal-900 flex items-center gap-1 bg-teal-50 hover:bg-teal-100 px-3 py-1 rounded-lg transition-colors border border-teal-200"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>새 시사 이슈 작성</span>
            </button>
            {viewMode === 'detail' && (
              <button
                onClick={() => setViewMode('list')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg transition-colors"
              >
                <span>← 목록 전체보기</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {chapterList.map((chap) => {
            const isSelected = selectedChapterNum === chap.num;
            return (
              <button
                key={chap.num}
                onClick={() => {
                  setSelectedChapterNum(chap.num);
                  if (viewMode === 'detail') {
                    const firstOfChapter = articles.find(a => chap.num === 'all' || a.chapterNum === chap.num);
                    if (firstOfChapter) {
                      setSelectedArticle(firstOfChapter);
                    }
                  }
                }}
                className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-indigo-900 text-white border-indigo-700 shadow-md ring-2 ring-indigo-500/30'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-indigo-800 text-indigo-200' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {chap.num === 'all' ? '전범위' : `${chap.num}단원`}
                  </span>
                  <span className={`text-xs font-bold font-mono ${isSelected ? 'text-teal-300' : 'text-indigo-600'}`}>
                    {chap.count}편
                  </span>
                </div>
                <span className="text-xs font-bold line-clamp-1">{chap.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. LIST / CARD GRID VIEW (목록 모드) */}
      {/* ========================================================================= */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {/* Filter and Search Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="시사 이슈 키워드, 단원, 태그 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-bold text-slate-600 px-1">
            <span>
              총 <strong className="text-indigo-600">{filteredArticles.length}</strong>건의 심층 시사 주제 수록
            </span>
            <span className="text-[11px] text-slate-400">카드를 누르면 본문 및 논문 상세 분석실로 바로 입장합니다</span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredArticles.map((article) => {
              const isCustom = article.id.startsWith('custom-article');
              return (
                <div
                  key={article.id}
                  onClick={() => openArticleDetail(article)}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-400 hover:shadow-lg transition-all p-5 flex flex-col justify-between cursor-pointer group space-y-4 hover:-translate-y-0.5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-900 text-indigo-100">
                          {article.chapterNum}단원
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">
                          {article.category}
                        </span>
                        {isCustom && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 border border-teal-300">
                            직접등록
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] text-slate-400 font-mono">{article.date}</span>
                        {isCustom && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenUpload(article);
                            }}
                            className="p-1 rounded text-slate-400 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
                            title="수정"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <h3 className="font-black text-slate-900 text-base sm:text-lg leading-snug group-hover:text-indigo-700 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {article.summary}
                    </p>

                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-[11px] text-slate-700 space-y-1">
                      <div className="flex items-center gap-1.5 text-indigo-700 font-bold">
                        <BookOpen className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>고교 화학 I 교육과정 연계:</span>
                      </div>
                      <p className="line-clamp-2 text-slate-600 pl-5">{article.curriculumLink}</p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <div className="flex items-center gap-1.5 text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                        <GraduationCap className="w-3.5 h-3.5 text-teal-600" />
                        <span>SCI 논문 {article.academicPapers.length}편</span>
                      </div>
                      <div className="flex items-center gap-1 font-bold text-indigo-600">
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{article.likes}</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openArticleDetail(article);
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-indigo-600 group-hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
                    >
                      <span>👉 상세 분석 및 학술 논문 열람 (전문 보기)</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <Newspaper className="w-12 h-12 text-slate-300 mx-auto" />
              <h4 className="text-base font-bold text-slate-800">해당 조건에 맞는 시사 이슈가 없습니다.</h4>
              <p className="text-xs text-slate-500">단원 필터나 검색어를 변경해 보세요.</p>
              <button
                onClick={() => {
                  setSelectedChapterNum('all');
                  setSelectedCategory('전체');
                  setSearchQuery('');
                }}
                className="mt-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors"
              >
                필터 전체 초기화
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. DEDICATED FULL ARTICLE READER VIEW (전문 상세 보기 모드) */}
      {/* ========================================================================= */}
      {viewMode === 'detail' && selectedArticle && (
        <div className="space-y-6">
          {/* Top Sticky Navigation Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setViewMode('list')}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-sm"
            >
              <span>← 시사 이슈 전체 목록으로 돌아가기</span>
            </button>

            <div className="flex items-center gap-2 flex-wrap">
              {selectedArticle.id.startsWith('custom-article') && (
                <>
                  <button
                    onClick={() => handleOpenUpload(selectedArticle)}
                    className="px-3 py-1.5 rounded-lg border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold flex items-center gap-1 transition-colors"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>기사 수정</span>
                  </button>
                  <button
                    onClick={() => handleDeleteArticle(selectedArticle.id, selectedArticle.title)}
                    className="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>삭제</span>
                  </button>
                </>
              )}
              {prevArticle && (
                <button
                  onClick={() => openArticleDetail(prevArticle)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors"
                  title={prevArticle.title}
                >
                  <span>◀ 이전 주제</span>
                </button>
              )}
              {nextArticle && (
                <button
                  onClick={() => openArticleDetail(nextArticle)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors"
                  title={nextArticle.title}
                >
                  <span>다음 주제 ▶</span>
                </button>
              )}
              <button
                onClick={() => handleLike(selectedArticle.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs hover:bg-indigo-100 transition-colors border border-indigo-200"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>추천 ({selectedArticle.likes})</span>
              </button>
              <button
                onClick={() => handleShare(selectedArticle)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition-colors border border-slate-200"
              >
                {copiedId === selectedArticle.id ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">복사됨!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>공유</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Main Article Container */}
          <article className="bg-white rounded-2xl p-6 sm:p-9 border border-slate-200 shadow-sm space-y-8">
            {/* Header / Meta */}
            <div className="space-y-4 border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-lg bg-indigo-950 text-indigo-200">
                  {selectedArticle.chapterName} ({selectedArticle.chapterNum}단원)
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-lg bg-indigo-100 text-indigo-800 border border-indigo-200">
                  {selectedArticle.category}
                </span>
                <span className="text-xs text-slate-400 font-mono ml-auto">{selectedArticle.date}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight">
                {selectedArticle.title}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-mono pt-1">
                <p className="flex items-center gap-1.5">
                  <span className="font-semibold text-slate-700">공식 출처:</span>
                  <span className="text-slate-600">{selectedArticle.source}</span>
                </p>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {selectedArticle.tags.map((t, idx) => (
                    <span key={idx} className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Overview Summary Box */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>시사 이슈 브리핑 요약</span>
              </h2>
              <p className="text-sm text-slate-800 font-medium leading-relaxed">
                {selectedArticle.summary}
              </p>
            </div>

            {/* Core Chemistry Curriculum Mapping Box */}
            <div className="bg-gradient-to-r from-teal-50 to-emerald-50 p-5 sm:p-6 rounded-2xl border border-teal-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-teal-900 font-bold text-sm">
                  <BookOpen className="w-5 h-5 text-teal-600" />
                  <span>고등학교 화학 I 연계 교육과정 분석</span>
                </div>
                {onNavigateTab && (
                  <button
                    onClick={() => onNavigateTab('resources')}
                    className="text-xs font-bold text-teal-800 hover:text-teal-950 flex items-center gap-1 bg-teal-100 hover:bg-teal-200 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <FlaskConical className="w-4 h-4" />
                    <span>자료실 3D 시뮬레이터 바로가기</span>
                  </button>
                )}
              </div>
              <p className="text-xs sm:text-sm text-teal-950 font-medium leading-relaxed bg-white/90 p-3.5 rounded-xl border border-teal-100 shadow-xs">
                {selectedArticle.curriculumLink}
              </p>
            </div>

            {/* In-depth Detailed Chemistry Analysis */}
            <section className="space-y-3">
              <h2 className="font-black text-slate-900 text-base sm:text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <span>화학적 상세 원리 & 반응 메커니즘 심층 분석</span>
              </h2>
              <div className="bg-slate-50 p-6 sm:p-7 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-800 leading-loose whitespace-pre-line font-normal shadow-xs">
                {selectedArticle.detailedContent}
              </div>
            </section>

            {/* Academic Literature & Reference Papers Section (참고 논문) */}
            <section className="space-y-4 bg-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-black text-base sm:text-lg text-white">참고 학술 논문 & 연구 문헌 (SCI Literature)</h2>
                    <p className="text-xs text-slate-400">학술지 원문 및 고교 심화 세특 탐구 인용 가이드</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-teal-400 bg-teal-950 px-3 py-1.5 rounded-lg border border-teal-800">
                  {selectedArticle.academicPapers.length}편의 국제 논문 수록
                </span>
              </div>

              <div className="space-y-4">
                {selectedArticle.academicPapers.map((paper, pIdx) => (
                  <div 
                    key={pIdx}
                    className="bg-slate-800/90 p-5 sm:p-6 rounded-2xl border border-slate-700 space-y-3.5 hover:border-indigo-400 transition-all"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold px-2.5 py-1 rounded bg-indigo-600 text-white font-serif italic">
                          {paper.journal}
                        </span>
                        <span className="text-xs text-slate-300 font-mono">({paper.year})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleCopyCitation(paper, selectedArticle.title)}
                          className="text-xs text-indigo-200 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors font-medium border border-slate-600"
                          title="논문 인용 서식 복사"
                        >
                          {copiedCitation === paper.title ? (
                            <>
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-300 font-bold">인용 복사 완료!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>인용 문구 복사</span>
                            </>
                          )}
                        </button>
                        <a
                          href={paper.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-teal-300 hover:text-teal-100 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-950 hover:bg-teal-900 border border-teal-700 font-bold transition-colors"
                        >
                          <span>DOI 원문 링크</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    <h3 className="font-bold text-sm sm:text-base text-slate-100 leading-snug">
                      "{paper.title}"
                    </h3>

                    <p className="text-xs text-slate-400 font-mono">
                      저자: {paper.authors}
                    </p>

                    <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-700 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <strong className="text-indigo-300 block mb-1">📄 [논문 핵심 요약]</strong>
                      {paper.summary}
                    </div>

                    <div className="bg-indigo-950/70 p-3.5 rounded-xl border border-indigo-800/80 text-xs sm:text-sm text-indigo-200 leading-relaxed flex items-start gap-2.5">
                      <GraduationCap className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block mb-1">🎓 생기부 세특 심화 활용 포인트:</strong>
                        <span>{paper.seukTeukPoint}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Student Record Exploration & Activity Tip (세특 탐구 아이디어) */}
            <section className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 sm:p-7 rounded-2xl border border-amber-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm sm:text-base">
                  <Lightbulb className="w-5 h-5 text-amber-600" />
                  <span>🌟 장광익 쌤 추천: 학생부 세특 탐구 보고서 주제</span>
                </div>
                {onNavigateTab && (
                  <button
                    onClick={() => onNavigateTab('lab')}
                    className="text-xs font-bold text-amber-950 bg-amber-200 hover:bg-amber-300 px-3.5 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 shadow-xs"
                  >
                    <span>학생 연구소 보고서 제출하기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <p className="text-xs sm:text-sm text-amber-950 font-semibold leading-relaxed bg-white/90 p-4 rounded-xl border border-amber-200 shadow-xs">
                {selectedArticle.explorationTip}
              </p>
              <p className="text-xs text-amber-800 leading-relaxed">
                💡 위 주제로 탐구 보고서를 작성하여 <strong>[학생 연구소]</strong> 탭에 제출하면 장광익 선생님의 첨삭 피드백과 함께 우수작 갤러리 등재 기회가 제공됩니다.
              </p>
            </section>

            {/* Related Issues Navigation Section (연계 시사 이슈 바로가기) */}
            {selectedArticle.relatedIssueIds && selectedArticle.relatedIssueIds.length > 0 && (
              <section className="pt-4 border-t border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <Link2 className="w-4 h-4 text-indigo-600" />
                  <span>연계된 다른 시사 이슈 살펴보기 (Related Issues)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedArticle.relatedIssueIds.map((relId) => {
                    const relArt = articles.find(a => a.id === relId);
                    if (!relArt) return null;
                    return (
                      <div
                        key={relId}
                        onClick={() => openArticleDetail(relArt)}
                        className="p-3.5 rounded-xl border border-slate-200 hover:border-indigo-400 bg-slate-50 hover:bg-indigo-50/60 transition-all cursor-pointer flex flex-col justify-between group space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800">
                            {relArt.chapterNum}단원
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">{relArt.category}</span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-800 group-hover:text-indigo-700 line-clamp-1">
                          {relArt.title}
                        </h4>
                        <div className="flex items-center gap-1 text-[11px] text-indigo-600 font-bold pt-1">
                          <span>해당 이슈 열람하기</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Bottom Return Button Bar */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={() => setViewMode('list')}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <span>← 시사 이슈 전체 목록으로 돌아가기</span>
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                {prevArticle && (
                  <button
                    onClick={() => openArticleDetail(prevArticle)}
                    className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center gap-1"
                  >
                    <span>◀ 이전 주제</span>
                  </button>
                )}
                {nextArticle && (
                  <button
                    onClick={() => openArticleDetail(nextArticle)}
                    className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1 shadow-sm"
                  >
                    <span>다음 주제 ▶</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        </div>
      )}

      {/* Upload & Edit Current Affairs Modal */}
      {isUploadModalOpen && (
        <UploadCurrentAffairsModal
          isOpen={isUploadModalOpen}
          onClose={() => {
            setIsUploadModalOpen(false);
            setEditingArticle(null);
          }}
          onSave={handleSaveArticle}
          initialData={editingArticle}
          user={user || null}
        />
      )}
    </div>
  );
}
