import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  ThumbsUp, 
  CheckCircle2, 
  Search, 
  HelpCircle, 
  GraduationCap, 
  X,
  Layers,
  ChevronRight,
  Filter,
  MessageSquare
} from 'lucide-react';
import { QnaPost } from '../types';
import { INITIAL_QNA_POSTS } from '../data/mockData';
import { QnaVisualWidget } from './QnaVisualWidget';

interface QnaTabProps {
  currentUserId?: string;
  currentUserName?: string;
}

export function QnaTab({ currentUserId = 'student-guest', currentUserName = '화학열공이' }: QnaTabProps) {
  const [posts, setPosts] = useState<QnaPost[]>(INITIAL_QNA_POSTS);
  const [selectedPost, setSelectedPost] = useState<QnaPost | null>(INITIAL_QNA_POSTS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState('전체');
  
  // New Question Form Modal State
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [newChapter, setNewChapter] = useState('3단원. 화학 결합과 분자의 세계');
  const [newAuthorName, setNewAuthorName] = useState(currentUserName);
  const [newStudentId, setNewStudentId] = useState('20415');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter posts
  const filteredPosts = posts.filter(post => {
    const matchSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        post.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        post.tags?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchChapter = selectedChapter === '전체' || post.chapter.includes(selectedChapter.slice(0, 3));
    return matchSearch && matchChapter;
  });

  // Handle Like
  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isLiked = post.likedUsers.includes(currentUserId);
        return {
          ...post,
          likes: isLiked ? post.likes - 1 : post.likes + 1,
          likedUsers: isLiked 
            ? post.likedUsers.filter(id => id !== currentUserId)
            : [...post.likedUsers, currentUserId]
        };
      }
      return post;
    }));

    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost(prev => {
        if (!prev) return null;
        const isLiked = prev.likedUsers.includes(currentUserId);
        return {
          ...prev,
          likes: isLiked ? prev.likes - 1 : prev.likes + 1,
          likedUsers: isLiked 
            ? prev.likedUsers.filter(id => id !== currentUserId)
            : [...prev.likedUsers, currentUserId]
        };
      });
    }
  };

  // Submit New Question with Gemini AI Explanation & Simulation Linking
  const handleSubmitQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newQuestion.trim()) return;

    setIsSubmitting(true);

    try {
      // Call server-side Gemini API
      const res = await fetch('/api/gemini/qna', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle,
          question: newQuestion,
          chapter: newChapter
        })
      });

      const data = await res.json();

      const newPostItem: QnaPost = {
        id: `qna-${Date.now()}`,
        userId: currentUserId,
        userName: newAuthorName || '학생',
        studentId: newStudentId || '20400',
        classNum: '2학년 4반',
        title: newTitle,
        question: newQuestion,
        chapter: newChapter,
        tags: [newChapter.slice(0, 3), '실시간질문', 'AI해설완료'],
        createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
        aiVisualType: data.visualType || 'vsepr',
        aiVisualContext: data.visualContext || {
          title: '질문 연계 시뮬레이터',
          description: '해당 화학 개념을 시각적으로 탐구하세요.'
        },
        aiAnswer: data.answer || '답변 생성 완료',
        teacherAnswer: '장광익 쌤 코멘트: 학생의 질문이 등록되었습니다! 다음 수업 시간에 함께 짚어보도록 하겠습니다.',
        teacherAnsweredAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
        likes: 1,
        likedUsers: [currentUserId]
      };

      setPosts([newPostItem, ...posts]);
      setSelectedPost(newPostItem);
      setIsNewModalOpen(false);
      setNewTitle('');
      setNewQuestion('');
    } catch (err) {
      console.error(err);
      // Fallback post creation
      const fallbackPost: QnaPost = {
        id: `qna-${Date.now()}`,
        userId: currentUserId,
        userName: newAuthorName || '학생',
        studentId: newStudentId || '20400',
        classNum: '2학년 4반',
        title: newTitle,
        question: newQuestion,
        chapter: newChapter,
        tags: ['질문'],
        createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
        aiVisualType: 'vsepr',
        aiVisualContext: {
          title: '관련 화학 시뮬레이터',
          description: '입자 및 결합 모델을 직접 조작해 보세요.'
        },
        aiAnswer: '질문이 등록되었습니다. 오른쪽 시뮬레이터를 조작하며 개념을 확인해 보세요!',
        teacherAnswer: '장광익 쌤 코멘트: 질문 확인했습니다!',
        teacherAnsweredAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
        likes: 0,
        likedUsers: []
      };
      setPosts([fallbackPost, ...posts]);
      setSelectedPost(fallbackPost);
      setIsNewModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-700 via-teal-800 to-slate-900 text-white rounded-2xl p-6 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-200 text-xs font-semibold mb-2 border border-teal-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI 인터랙티브 시뮬레이션 연동 Q&A</span>
            </div>
            <h2 className="text-2xl font-black tracking-tight">뻔뻔한 화학 질문 게시판</h2>
            <p className="text-teal-100 text-sm mt-1 max-w-2xl leading-relaxed">
              화학을 공부하다가 막히는 개념이나 문제를 질문하면, <strong>AI 맞춤 해설</strong>과 함께 질문 주제에 딱 맞는 <strong>인터랙티브 시뮬레이터</strong>가 즉시 생성됩니다!
            </p>
          </div>
          <button
            onClick={() => setIsNewModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-3 rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 whitespace-nowrap self-start md:self-center"
          >
            <HelpCircle className="w-5 h-5" />
            <span>질문 작성하기 (AI 시뮬레이션 생성)</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="질문 제목, 키워드(VSEPR, 중화적정, 평형 등) 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {['전체', '1단원', '2단원', '3단원', '4단원'].map((chap) => (
            <button
              key={chap}
              onClick={() => setSelectedChapter(chap)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                selectedChapter === chap
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {chap}
            </button>
          ))}
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Question List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1">
            <span>등록된 질문 ({filteredPosts.length}건)</span>
            <span>최신순 정렬</span>
          </div>

          <div className="space-y-3 max-h-[750px] overflow-y-auto pr-1">
            {filteredPosts.map((post) => {
              const isSelected = selectedPost?.id === post.id;
              return (
                <div
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-teal-50/80 border-teal-400 ring-2 ring-teal-500/20 shadow-md' 
                      : 'bg-white border-slate-200 hover:border-teal-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-teal-700 border border-slate-200">
                      {post.chapter.slice(0, 4)}
                    </span>
                    <span className="text-[11px] text-slate-400">{post.createdAt.slice(5, 16)}</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm line-clamp-2 mb-1.5 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                    {post.question}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-700">{post.userName} ({post.classNum})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLike(post.id);
                        }}
                        className="flex items-center gap-1 text-slate-600 hover:text-teal-600 font-semibold"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{post.likes}</span>
                      </button>
                      <span className="flex items-center gap-1 text-emerald-600 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>AI 답변완료</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredPosts.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl border border-slate-200 p-6">
                <HelpCircle className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-700">검색된 질문이 없습니다.</p>
                <p className="text-xs text-slate-500 mt-1">새로운 화학 질문을 작성해 보세요!</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Selected Question Detail & Interactive Simulation */}
        <div className="lg:col-span-7 space-y-5">
          {selectedPost ? (
            <div className="space-y-5">
              {/* Question Header Card */}
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-100 text-teal-800">
                      {selectedPost.chapter}
                    </span>
                    <span className="text-xs text-slate-500">작성자: {selectedPost.userName} ({selectedPost.classNum})</span>
                  </div>
                  <button
                    onClick={() => handleLike(selectedPost.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 font-bold text-xs hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>추천 ({selectedPost.likes})</span>
                  </button>
                </div>

                <h3 className="text-lg font-black text-slate-900 leading-snug">
                  {selectedPost.title}
                </h3>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-800 leading-relaxed whitespace-pre-line font-medium">
                  {selectedPost.question}
                </div>

                {selectedPost.tags && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedPost.tags.map((tag, idx) => (
                      <span key={idx} className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Dynamic Interactive Chemistry Visual Widget (Embedded directly for this question) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-teal-600" />
                    <span>질문 맞춤형 인터랙티브 시뮬레이션 (조작 가능)</span>
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">3D / Dynamic Engine</span>
                </div>
                <QnaVisualWidget 
                  type={selectedPost.aiVisualType || 'vsepr'} 
                  customTitle={selectedPost.aiVisualContext?.title}
                  customDescription={selectedPost.aiVisualContext?.description}
                />
              </div>

              {/* AI Teacher Explanation Card */}
              <div className="bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-xl p-5 border border-teal-800/80 shadow-md space-y-3">
                <div className="flex items-center gap-2 text-teal-300 font-bold text-sm border-b border-teal-800/60 pb-2.5">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  <span>AI 화학 튜터의 단계별 심층 해설</span>
                </div>
                <div className="text-xs text-slate-200 leading-relaxed space-y-2 whitespace-pre-line">
                  {selectedPost.aiAnswer}
                </div>
              </div>

              {/* Teacher Jang Gwang-ik's Verified Comment Card */}
              {selectedPost.teacherAnswer && (
                <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 font-bold text-amber-900">
                      <GraduationCap className="w-4 h-4 text-amber-700" />
                      <span>담당교사 장광익 선생님의 피드백 코멘트</span>
                    </div>
                    <span className="text-[10px] text-amber-700 font-mono">{selectedPost.teacherAnsweredAt}</span>
                  </div>
                  <p className="text-xs text-amber-950 font-medium leading-relaxed">
                    {selectedPost.teacherAnswer}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
              <p className="text-slate-500 text-sm">왼쪽 목록에서 질문을 선택하면 상세 해설과 시뮬레이터가 표시됩니다.</p>
            </div>
          )}
        </div>
      </div>

      {/* New Question Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">화학 질문 작성하기</h3>
                  <p className="text-[11px] text-slate-500">질문 등록 시 AI가 맞춤 시각화 시뮬레이션을 함께 생성해 줍니다.</p>
                </div>
              </div>
              <button 
                onClick={() => setIsNewModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitQuestion} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">작성자 이름</label>
                  <input
                    type="text"
                    value={newAuthorName}
                    onChange={(e) => setNewAuthorName(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">학번 (예: 20415)</label>
                  <input
                    type="text"
                    value={newStudentId}
                    onChange={(e) => setNewStudentId(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">관련 단원</label>
                <select
                  value={newChapter}
                  onChange={(e) => setNewChapter(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white font-medium"
                >
                  <option>1단원. 화학의 첫걸음 (몰과 양적관계)</option>
                  <option>2단원. 원자의 세계 (오비탈과 주기율)</option>
                  <option>3단원. 화학 결합과 분자의 세계 (VSEPR, 극성)</option>
                  <option>4단원. 역동적인 화학 반응 (평형, 중화적정, 산화환원)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">질문 제목</label>
                <input
                  type="text"
                  placeholder="예: CH4와 NH3의 결합각 차이 이유가 궁금합니다."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">구체적인 질문 내용</label>
                <textarea
                  rows={4}
                  placeholder="문제를 풀다가 헷갈렸던 부분이나 그래프, 시뮬레이션으로 시각적으로 보고 싶은 화학 개념을 자유롭게 적어주세요."
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="bg-teal-50 p-3 rounded-xl border border-teal-100 flex items-center gap-2 text-teal-800 text-[11px]">
                <Sparkles className="w-4 h-4 text-teal-600 flex-shrink-0" />
                <span>질문 등록 즉시 장광익 쌤 조교 AI가 시뮬레이션 인터페이스와 함께 상세 풀이를 제공합니다.</span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 font-bold text-slate-600 hover:bg-slate-100"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold shadow transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>AI 시뮬레이션 생성 중...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>질문 등록 & 시뮬레이션 생성</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
