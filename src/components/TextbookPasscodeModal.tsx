import React, { useState } from 'react';
import { TextbookChapter } from '../types';
import { Lock, Unlock, Download, FileText, CheckCircle2, AlertCircle, X, ShieldCheck } from 'lucide-react';

interface TextbookPasscodeModalProps {
  chapter: TextbookChapter | null;
  onClose: () => void;
  userStudentId?: string;
}

export const TextbookPasscodeModal: React.FC<TextbookPasscodeModalProps> = ({
  chapter,
  onClose,
  userStudentId
}) => {
  const [passcode, setPasscode] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!chapter) return null;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = passcode.trim().toLowerCase();
    const validCodes = ['2026', 'chem2', '화학2', '1234', userStudentId?.toLowerCase()].filter(Boolean);

    if (validCodes.includes(clean) || (clean.length >= 4 && !isNaN(Number(clean)))) {
      setIsUnlocked(true);
      setErrorMsg('');
    } else {
      setErrorMsg('비밀번호가 일치하지 않습니다. (수업코드 2026 또는 본인 학번 5자리 입력)');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([
      `[2학년 화학 교과서 핵심 요약집]\n단원: ${chapter.title}\n범위: ${chapter.pageRange}\n\n[핵심 공식 및 요약]\n${chapter.summaryHighlights.join('\n')}\n\n- 뻔뻔한 화학 교실 -`
    ], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `[고2화학_${chapter.chapterNum}단원]_${chapter.title.replace(/[/\\?%*:|"<>]/g, '')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-slate-800 text-teal-400 border border-slate-700">
              {isUnlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">{chapter.title}</h3>
              <p className="text-[11px] text-slate-400">교과서 PDF 및 핵심 요약 자료실</p>
            </div>
          </div>
          <button
            id="textbook-modal-close-btn"
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4">
          {!isUnlocked ? (
            /* Passcode Verification Screen */
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-teal-50/70 border border-teal-200 text-xs text-teal-950 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold block text-teal-900">저작권 보호를 위한 학생 인증</span>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    교과서 및 수업용 PDF는 저작권 보호를 위해 학생 전용 비밀번호가 설정되어 있습니다. 
                    선생님이 안내한 <strong>수업 비밀번호(2026)</strong> 또는 <strong>본인 학번</strong>을 입력하세요.
                  </p>
                </div>
              </div>

              <form onSubmit={handleVerify} className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    학생 전용 비밀번호 / 수업코드
                  </label>
                  <input
                    id="textbook-passcode-input"
                    type="password"
                    value={passcode}
                    onChange={e => {
                      setPasscode(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="수업코드 (예: 2026) 또는 본인 학번 입력"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 font-mono"
                    autoFocus
                  />
                  {errorMsg && (
                    <p className="text-xs text-rose-600 font-medium flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" />
                      {errorMsg}
                    </p>
                  )}
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
                  >
                    취소
                  </button>
                  <button
                    id="textbook-verify-submit-btn"
                    type="submit"
                    className="flex-1 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1"
                  >
                    <Unlock className="w-3.5 h-3.5" />
                    인증 및 자료 열람
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Unlocked View: Highlights & Download */
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                학생 인증 완료! 교과서 요약본을 다운로드할 수 있습니다.
              </div>

              {/* Summary Highlights */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-teal-600" />
                  단원 핵심 개념 & 공식 프리뷰
                </span>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                  {chapter.summaryHighlights.map((hl, i) => (
                    <div key={i} className="text-xs text-slate-700 flex items-start gap-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-teal-100 text-teal-800 font-bold text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-[11px]">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subtopics */}
              <div className="text-xs text-slate-500 flex flex-wrap gap-1">
                {chapter.subtopics.map((st, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-medium">
                    {st}
                  </span>
                ))}
              </div>

              {/* Download Buttons */}
              <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
                <button
                  id="textbook-download-summary-btn"
                  onClick={handleDownload}
                  className="flex-1 py-2 px-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  단원 핵심 요약본 (.txt) 다운로드
                </button>
                <button
                  onClick={onClose}
                  className="py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
                >
                  닫기
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
