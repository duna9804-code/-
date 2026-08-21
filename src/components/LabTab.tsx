import React, { useState, useEffect } from 'react';
import { LabReport, GalleryItem, UserProfile } from '../types';
import { FEATURED_GALLERY_ITEMS } from '../data/mockData';
import { db, collection, query, orderBy, onSnapshot } from '../firebase';
import { 
  Users, 
  Award, 
  Heart, 
  MessageSquare, 
  CheckCircle2, 
  FileText, 
  Plus, 
  Sparkles, 
  FolderCheck
} from 'lucide-react';

interface LabTabProps {
  user: UserProfile | null;
  onOpenSubmitModal: () => void;
  onOpenGalleryDetail: (item: GalleryItem) => void;
  onRequireLogin: () => void;
}

export const LabTab: React.FC<LabTabProps> = ({
  user,
  onOpenSubmitModal,
  onOpenGalleryDetail,
  onRequireLogin
}) => {
  const [activeSection, setActiveSection] = useState<'gallery' | 'myReports'>('gallery');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [myReports, setMyReports] = useState<LabReport[]>([]);
  const [galleryList] = useState<GalleryItem[]>(FEATURED_GALLERY_ITEMS);

  // Subscribe to user's reports from Firestore
  useEffect(() => {
    if (!user) return;
    try {
      const q = query(collection(db, 'reports'), orderBy('submittedAt', 'desc'));
      const unsub = onSnapshot(q, (snapshot) => {
        const list: LabReport[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as LabReport;
          if (data.userId === user.uid) {
            list.push({ id: docSnap.id, ...data });
          }
        });
        setMyReports(list);
      }, (err) => {
        console.warn('Reports snapshot error:', err);
      });
      return () => unsub();
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  const filteredGallery = selectedCategory === 'all'
    ? galleryList
    : galleryList.filter(g => g.category === selectedCategory);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
              창의 화학 탐구 허브
            </span>
            <span className="text-xs text-slate-500 font-mono">2학년 학생 전용</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-1">
            🧑‍🔬 학생 연구소 (Student Lab)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            가설 설정부터 결과 분석까지 <strong>실험/탐구 보고서 제출</strong> 및 <strong>2학년 우수 결과물 갤러리</strong>
          </p>
        </div>

        {/* Submit Report Trigger Button */}
        <button
          id="open-report-submit-modal-btn"
          onClick={() => {
            if (!user) {
              onRequireLogin();
            } else {
              onOpenSubmitModal();
            }
          }}
          className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all active:scale-98 shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>새 탐구 보고서 제출</span>
        </button>
      </div>

      {/* Main Sub-section Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-2">
        <div className="flex items-center gap-1.5">
          <button
            id="lab-gallery-subtab"
            onClick={() => setActiveSection('gallery')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeSection === 'gallery'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>우수 결과물 갤러리 ({galleryList.length})</span>
          </button>

          <button
            id="lab-myreports-subtab"
            onClick={() => setActiveSection('myReports')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeSection === 'myReports'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FolderCheck className="w-3.5 h-3.5 text-teal-400" />
            <span>내가 제출한 보고서 ({user ? myReports.length : 0})</span>
          </button>
        </div>

        {/* Gallery Category Filter */}
        {activeSection === 'gallery' && (
          <div className="flex items-center gap-1 overflow-x-auto text-xs">
            {['all', '탐구보고서', '3D분자모형', '창의실험', '인포그래픽'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-teal-100 text-teal-900 font-bold'
                    : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                {cat === 'all' ? '전체' : cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 1. 우수 결과물 갤러리 섹션 */}
      {activeSection === 'gallery' && (
        <section className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenGalleryDetail(item)}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-sm hover:border-teal-400 transition-all flex flex-col justify-between cursor-pointer group"
              >
                {/* Visual Top Header */}
                <div className={`p-3.5 bg-gradient-to-r ${item.accentColor} text-white space-y-1.5`}>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="px-1.5 py-0.2 rounded bg-white/20 font-bold backdrop-blur-xs">
                      {item.category}
                    </span>
                    {item.badge && (
                      <span className="px-1.5 py-0.2 rounded bg-amber-400 text-slate-900 font-bold text-[9px] flex items-center gap-1 shadow-xs">
                        <Award className="w-2.5 h-2.5" />
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-xs sm:text-sm text-white group-hover:underline line-clamp-1 leading-snug">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between text-[10px] text-white/80 pt-0.5">
                    <span>{item.gradeClass} {item.author}</span>
                    <span className="font-mono">{item.date}</span>
                  </div>
                </div>

                {/* Body Summary & Key Findings */}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="space-y-1 pt-1.5 border-t border-slate-100 text-[10px]">
                    <span className="font-bold text-slate-700 block">주요 성과:</span>
                    <div className="text-slate-600 flex items-start gap-1 line-clamp-1">
                      <CheckCircle2 className="w-3 h-3 text-teal-600 shrink-0 mt-0.5" />
                      <span>{item.keyFindings[0]}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Interaction Stats */}
                <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <div className="flex items-center gap-2.5">
                    <span className="flex items-center gap-1 text-rose-600 font-semibold">
                      <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                      {item.likes}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500">
                      <MessageSquare className="w-3 h-3" />
                      피드백
                    </span>
                  </div>

                  <span className="text-teal-700 font-bold text-[11px] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                    상세보기 & 댓글
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 2. 내가 제출한 보고서 목록 섹션 */}
      {activeSection === 'myReports' && (
        <section className="space-y-3">
          {!user ? (
            <div className="p-8 rounded-xl bg-white border border-slate-200 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">로그인이 필요한 서비스입니다</h3>
              <p className="text-xs text-slate-500">
                제출한 보고서 목록 및 선생님의 피드백을 확인하려면 Google 계정으로 로그인해 주세요.
              </p>
              <button
                onClick={onRequireLogin}
                className="px-4 py-2 rounded-lg bg-teal-600 text-white text-xs font-bold shadow-xs"
              >
                Google 계정으로 로그인하기
              </button>
            </div>
          ) : myReports.length === 0 ? (
            <div className="p-8 rounded-xl bg-white border border-slate-200 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">제출된 보고서가 없습니다</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  [새 탐구 보고서 제출] 버튼을 눌러 이번 주 실험 보고서를 등록해 보세요!
                </p>
              </div>
              <button
                onClick={onOpenSubmitModal}
                className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                첫 보고서 작성하기
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {myReports.map((rep) => (
                <div
                  key={rep.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                        {rep.chapter}
                      </span>
                      <span className="font-semibold text-slate-500 text-xs">{rep.topic}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        {rep.status}
                      </span>
                      <span className="text-slate-400 font-mono text-[10px]">
                        {new Date(rep.submittedAt).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">{rep.title}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="font-bold text-slate-700 block mb-0.5 text-[10px]">설정한 가설:</span>
                      <p className="text-slate-600 text-[11px]">{rep.hypothesis}</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="font-bold text-slate-700 block mb-0.5 text-[10px]">탐구 결론:</span>
                      <p className="text-slate-600 text-[11px]">{rep.conclusion}</p>
                    </div>
                  </div>

                  {/* Teacher Feedback banner */}
                  <div className="p-2.5 rounded-lg bg-teal-50/70 border border-teal-200 text-xs text-teal-950 flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block mb-0.5 text-[11px]">선생님 확인 및 피드백:</span>
                      <p className="text-slate-700 text-[11px]">
                        {rep.teacherFeedback || '보고서가 정상 접수되었습니다. 선생님이 검토 후 우수작 선정 및 피드백을 전달할 예정입니다.'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
