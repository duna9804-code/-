import React, { useState, useEffect } from 'react';
import { GalleryItem, GalleryComment, UserProfile } from '../types';
import { db, collection, addDoc, onSnapshot, query, orderBy, doc, updateDoc, increment } from '../firebase';
import confetti from 'canvas-confetti';
import { Heart, MessageSquare, Award, CheckCircle2, Send, X, User, Calendar, Sparkles } from 'lucide-react';

interface GalleryDetailModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  user: UserProfile | null;
  onRequireLogin: () => void;
}

export const GalleryDetailModal: React.FC<GalleryDetailModalProps> = ({
  item,
  onClose,
  user,
  onRequireLogin
}) => {
  const [comments, setComments] = useState<GalleryComment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [likes, setLikes] = useState<number>(item?.likes || 0);
  const [hasLiked, setHasLiked] = useState<boolean>(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (!item) return;
    setLikes(item.likes);
    if (user && item.likedUsers?.includes(user.uid)) {
      setHasLiked(true);
    } else {
      setHasLiked(false);
    }

    try {
      const q = query(collection(db, `gallery_${item.id}_comments`), orderBy('createdAt', 'desc'));
      const unsub = onSnapshot(q, (snapshot) => {
        const list: GalleryComment[] = [];
        snapshot.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() } as GalleryComment);
        });
        setComments(list);
      }, (err) => {
        console.warn('Comments query notice:', err);
      });
      return () => unsub();
    } catch (e) {
      console.error(e);
    }
  }, [item, user]);

  if (!item) return null;

  const handleLike = async () => {
    if (hasLiked) return;
    setLikes(prev => prev + 1);
    setHasLiked(true);

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 }
    });

    try {
      const itemRef = doc(db, 'gallery', item.id);
      await updateDoc(itemRef, {
        likes: increment(1)
      });
    } catch (e) {
      console.warn('Like updated locally');
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    if (!user) {
      onRequireLogin();
      return;
    }

    setIsSending(true);
    try {
      const newComment: Omit<GalleryComment, 'id'> = {
        galleryId: item.id,
        userId: user.uid,
        userName: user.displayName,
        studentId: user.studentId,
        content: commentText.trim(),
        createdAt: new Date().toISOString()
      };

      await addDoc(collection(db, `gallery_${item.id}_comments`), newComment);
      setCommentText('');
    } catch (err) {
      console.error('Comment error:', err);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-xl border border-slate-200 overflow-hidden my-6 animate-fadeIn flex flex-col max-h-[90vh]">
        {/* Top Visual Banner */}
        <div className={`p-4 sm:p-5 bg-gradient-to-r ${item.accentColor} text-white relative flex-shrink-0`}>
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-1 rounded-md bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/20 backdrop-blur-xs text-white">
              {item.category}
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/10 text-white/90">
              {item.chapter}
            </span>
            {item.badge && (
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-slate-900 flex items-center gap-1 shadow-xs">
                <Award className="w-3 h-3" />
                {item.badge}
              </span>
            )}
          </div>

          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">{item.title}</h2>

          <div className="flex items-center gap-3 text-[11px] text-white/80 mt-2">
            <span className="font-semibold text-white">{item.gradeClass} {item.author} ({item.studentId})</span>
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {item.date}</span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {/* Summary */}
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              연구 요약 (Abstract)
            </span>
            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
              {item.summary}
            </p>
          </div>

          {/* Key Findings List */}
          <div>
            <span className="text-xs font-bold text-slate-900 block mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              핵심 탐구 성과 및 발견 (Key Findings)
            </span>
            <div className="space-y-1.5">
              {item.keyFindings.map((kf, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-700 bg-teal-50/50 p-2.5 rounded-lg border border-teal-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                  <span>{kf}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Full Report Text (if available) */}
          {item.fullReportText && (
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
              <span className="font-bold text-slate-800 block text-[11px]">탐구 본문 발췌</span>
              <p className="text-[11px]">{item.fullReportText}</p>
            </div>
          )}

          {/* Like / Cheer Action */}
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-500 block">이 탐구 결과물이 유익했나요?</span>
              <span className="text-xs font-bold text-slate-800">동료 학생에게 응원의 좋아요를 보내주세요!</span>
            </div>

            <button
              id="gallery-like-btn"
              onClick={handleLike}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all active:scale-95 ${
                hasLiked
                  ? 'bg-rose-500 text-white'
                  : 'bg-white hover:bg-rose-50 text-rose-600 border border-rose-200'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${hasLiked ? 'fill-white' : ''}`} />
              <span>좋아요 {likes}</span>
            </button>
          </div>

          {/* Comments / Peer Review Section */}
          <div className="space-y-2.5 pt-1">
            <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-teal-600" />
              동료 피드백 & 선생님 칭찬 한마디 ({comments.length})
            </span>

            {/* New Comment Input */}
            <form onSubmit={handleCommentSubmit} className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder={user ? "칭찬 또는 질문을 남겨보세요..." : "로그인 후 댓글을 남길 수 있습니다."}
                className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="submit"
                disabled={isSending || !commentText.trim()}
                className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white text-xs font-bold rounded-lg flex items-center gap-1 shadow-xs transition-colors"
              >
                <Send className="w-3 h-3" />
                등록
              </button>
            </form>

            {/* Comment List */}
            <div className="space-y-1.5 max-h-44 overflow-y-auto">
              {comments.length === 0 ? (
                <p className="text-[11px] text-slate-400 text-center py-3">
                  아직 작성된 댓글이 없습니다. 첫 응원의 메시지를 남겨보세요!
                </p>
              ) : (
                comments.map((c) => (
                  <div key={c.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs space-y-0.5">
                    <div className="flex items-center justify-between text-slate-500 text-[10px]">
                      <span className="font-bold text-slate-800 flex items-center gap-1">
                        <User className="w-3 h-3 text-slate-400" />
                        {c.userName} {c.studentId ? `(${c.studentId})` : ''}
                      </span>
                      <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-slate-700 text-[11px]">{c.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-100 bg-slate-50 flex justify-end flex-shrink-0">
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
