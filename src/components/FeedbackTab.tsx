import React, { useState } from 'react';
import { 
  HeartHandshake, 
  MessageSquarePlus, 
  ThumbsUp, 
  GraduationCap, 
  CheckCircle2, 
  Sparkles, 
  Filter, 
  Search,
  FlaskConical,
  Send,
  X
} from 'lucide-react';
import { ClassFeedbackItem } from '../types';
import { INITIAL_FEEDBACK_ITEMS } from '../data/mockData';

interface FeedbackTabProps {
  currentUserId?: string;
  currentUserName?: string;
}

export function FeedbackTab({ currentUserId = 'student-guest', currentUserName = '화학열공이' }: FeedbackTabProps) {
  const [items, setItems] = useState<ClassFeedbackItem[]>(INITIAL_FEEDBACK_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modal Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [category, setCategory] = useState<'수업후기' | '실험희망' | '수업건의' | '교재/문제'>('실험희망');
  const [authorName, setAuthorName] = useState(currentUserName);
  const [studentId, setStudentId] = useState('20418');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ['전체', '실험희망', '수업후기', '수업건의', '교재/문제'];

  const filteredItems = items.filter(item => {
    const matchCat = selectedCategory === '전체' || item.category === selectedCategory;
    const matchSearch = item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        item.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        (item.teacherNote && item.teacherNote.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  const handleLike = (id: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const isLiked = item.likedUsers.includes(currentUserId);
        return {
          ...item,
          likes: isLiked ? item.likes - 1 : item.likes + 1,
          likedUsers: isLiked 
            ? item.likedUsers.filter(uId => uId !== currentUserId)
            : [...item.likedUsers, currentUserId]
        };
      }
      return item;
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);

    const newItem: ClassFeedbackItem = {
      id: `fb-${Date.now()}`,
      userId: currentUserId,
      userName: authorName || '익명 학생',
      studentId: studentId || '20400',
      classNum: '2학년 4반',
      category: category,
      content: content,
      likes: 1,
      likedUsers: [currentUserId],
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      teacherNote: '장광익 쌤: 학생의 소중한 의견을 확인했습니다! 수업과 실험 계획에 적극 검토하여 반영하겠습니다.',
      isAddressed: true
    };

    setTimeout(() => {
      setItems([newItem, ...items]);
      setIsModalOpen(false);
      setContent('');
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-rose-900 via-purple-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 bg-[radial-gradient(#f43f5e_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-400/30 mb-2">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>함께 만들어가는 참여형 화학 수업</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">수업 후기 & 바라는 점 / 실험 제안</h2>
            <p className="text-rose-100 text-sm mt-1 max-w-2xl leading-relaxed">
              수업에서 이해가 쏙쏙 되었던 후기나 <strong>"이 실험 꼭 해보고 싶어요!"</strong> 하는 희망 실험, 건의사항을 자유롭게 들려주세요. 장광익 선생님이 직접 피드백을 남겨드립니다.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-400 text-white font-bold px-5 py-3 rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 whitespace-nowrap self-start md:self-center"
          >
            <MessageSquarePlus className="w-5 h-5" />
            <span>의견/실험 제안 남기기</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="후기, 실험 제안 키워드 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                  item.category === '실험희망' ? 'bg-purple-100 text-purple-800 border-purple-200' :
                  item.category === '수업후기' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
                  item.category === '수업건의' ? 'bg-amber-100 text-amber-800 border-amber-200' :
                  'bg-blue-100 text-blue-800 border-blue-200'
                }`}>
                  {item.category}
                </span>
                <span className="text-[11px] text-slate-400 font-mono">{item.createdAt.slice(0, 16)}</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed whitespace-pre-line">
                {item.content}
              </p>

              <div className="text-[11px] text-slate-500 font-medium">
                작성자: {item.userName} ({item.classNum})
              </div>

              {/* Teacher Jang's Reply Note */}
              {item.teacherNote && (
                <div className="bg-amber-50/90 rounded-xl p-3 border border-amber-200 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-amber-900 text-[11px]">
                    <GraduationCap className="w-3.5 h-3.5 text-amber-700" />
                    <span>장광익 선생님의 피드백</span>
                  </div>
                  <p className="text-amber-950 font-medium text-[11px] leading-relaxed">
                    {item.teacherNote}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
              <button
                onClick={() => handleLike(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-colors ${
                  item.likedUsers.includes(currentUserId)
                    ? 'bg-rose-100 text-rose-700 border border-rose-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-600'
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>공감해요 ({item.likes})</span>
              </button>

              <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>선생님 확인완료</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
          <HeartHandshake className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-bold text-slate-700">해당 분류의 의견이 없습니다.</p>
          <p className="text-xs text-slate-500 mt-1">첫 번째 수업 후기나 희망 실험을 남겨보세요!</p>
        </div>
      )}

      {/* New Feedback Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">수업 후기 / 바라는 점 남기기</h3>
                  <p className="text-[11px] text-slate-500">화학 수업과 실험에 대한 모든 의견을 환영합니다.</p>
                </div>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">작성자 이름</label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">학번 (예: 20418)</label>
                  <input
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">의견 분류</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white font-medium"
                >
                  <option value="실험희망">🧪 실험 희망 (해보고 싶은 화학 실험 제안)</option>
                  <option value="수업후기">📝 수업 후기 (이해된 내용, 좋았던 점)</option>
                  <option value="수업건의">💡 수업 건의 (진도, 설명 방식, 시뮬레이터 제안)</option>
                  <option value="교재/문제">📚 교재/문제 (추가 희망 자료, 기출 문항)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">내용 작성</label>
                <textarea
                  rows={4}
                  placeholder="예: 2학기 산화환원 단원에서 은거울 반응 시험관 실험이랑 화학 전지 전압 측정 실험 꼭 직접 해보고 싶어요!"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 font-bold text-slate-600 hover:bg-slate-100"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold shadow transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>등록 중...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>의견 등록하기</span>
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
