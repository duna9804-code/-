import React, { useState } from 'react';
import { UserProfile } from '../types';
import { db, doc, setDoc } from '../firebase';
import { X, UserCheck, GraduationCap } from 'lucide-react';

interface AuthModalProps {
  user: UserProfile | null;
  onClose: () => void;
  onLogin: () => void;
  onUpdatedProfile: (updated: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  user,
  onClose,
  onLogin,
  onUpdatedProfile
}) => {
  const [studentId, setStudentId] = useState(user?.studentId || '');
  const [classNum, setClassNum] = useState(user?.classNum || '2학년 4반');
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSaving(true);
    try {
      const updated: UserProfile = {
        ...user,
        displayName: displayName.trim() || user.displayName,
        studentId: studentId.trim(),
        classNum: classNum.trim()
      };

      await setDoc(doc(db, 'users', user.uid), updated, { merge: true });
      onUpdatedProfile(updated);
      setSavedSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1000);
    } catch (e) {
      console.error('Error saving user profile:', e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-slate-800 text-teal-400 border border-slate-700">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">학생 프로필 & 학번 설정</h3>
              <p className="text-[11px] text-slate-400">고등학교 2학년 화학 수업 포털</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3.5">
          {!user ? (
            <div className="text-center py-3 space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                보고서 제출, 갤러리 피드백 참여, 문제은행 오답노트 관리를 위해 Google 계정으로 로그인해 주세요.
              </p>
              <button
                onClick={() => {
                  onLogin();
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs transition-all"
              >
                Google 계정으로 계속하기
              </button>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-3">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2.5">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName}
                      className="w-9 h-9 rounded-full border border-slate-300 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-xs">
                      {user.displayName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <span className="font-bold text-xs text-slate-900 block">{user.displayName}</span>
                    <span className="text-[11px] text-slate-500">{user.email}</span>
                  </div>
                </div>
                <div>
                  {user.email === 'duna9804@gmail.com' || user.role === 'teacher' ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                      👑 최고 관리자 (교사)
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                      ✅ 정회원 (승인 완료)
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  이름 (수정 가능)
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    학급 (반)
                  </label>
                  <select
                    value={classNum}
                    onChange={e => setClassNum(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(c => (
                      <option key={c} value={`2학년 ${c}반`}>2학년 {c}반</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    학번 (5자리)
                  </label>
                  <input
                    type="text"
                    required
                    value={studentId}
                    onChange={e => setStudentId(e.target.value)}
                    placeholder="예: 20415"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              {savedSuccess && (
                <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  프로필 정보가 성공적으로 저장되었습니다!
                </div>
              )}

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50"
                >
                  닫기
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs"
                >
                  {isSaving ? '저장 중...' : '저장하기'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
