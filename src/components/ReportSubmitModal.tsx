import React, { useState } from 'react';
import { UserProfile, LabReport } from '../types';
import { db, collection, addDoc } from '../firebase';
import { X, UploadCloud, AlertCircle, FileText, Send } from 'lucide-react';

interface ReportSubmitModalProps {
  user: UserProfile | null;
  onClose: () => void;
  onSubmitted: () => void;
  onRequireLogin: () => void;
}

export const ReportSubmitModal: React.FC<ReportSubmitModalProps> = ({
  user,
  onClose,
  onSubmitted,
  onRequireLogin
}) => {
  const [title, setTitle] = useState('');
  const [chapter, setChapter] = useState('3단원. 화학 결합과 분자의 세계');
  const [topic, setTopic] = useState('VSEPR 전자쌍 반발 이론과 분자 구조 기하학');
  const [hypothesis, setHypothesis] = useState('');
  const [experimentProcess, setExperimentProcess] = useState('');
  const [results, setResults] = useState('');
  const [conclusion, setConclusion] = useState('');
  const [fileName, setFileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!user) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <div className="bg-white max-w-md w-full rounded-xl p-5 shadow-xl text-center space-y-3 border border-slate-200">
          <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">로그인이 필요합니다</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              보고서 제출 및 피드백 확인을 위해 학생 계정으로 로그인해 주세요.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
            >
              닫기
            </button>
            <button
              onClick={() => {
                onClose();
                onRequireLogin();
              }}
              className="flex-1 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs"
            >
              Google 로그인
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleFileSimulate = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !hypothesis.trim() || !conclusion.trim()) {
      setErrorMsg('제목, 가설, 결론은 필수 입력 항목입니다.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const newReport: Omit<LabReport, 'id'> = {
        userId: user.uid,
        userName: user.displayName,
        studentId: user.studentId || '학번 미지정',
        title: title.trim(),
        chapter,
        topic: topic.trim(),
        hypothesis: hypothesis.trim(),
        experimentProcess: experimentProcess.trim(),
        results: results.trim(),
        conclusion: conclusion.trim(),
        fileName: fileName || undefined,
        status: '제출완료',
        submittedAt: new Date().toISOString()
      };

      await addDoc(collection(db, 'reports'), newReport);
      onSubmitted();
      onClose();
    } catch (err: any) {
      console.error('Error submitting report:', err);
      setErrorMsg('보고서 제출 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-xl border border-slate-200 overflow-hidden my-6 animate-fadeIn">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-slate-800 text-teal-400 border border-slate-700">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">화학 실험/탐구 보고서 제출</h3>
              <p className="text-[11px] text-slate-400">
                작성자: {user.displayName} ({user.studentId || '학번 미등록'})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 max-h-[75vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errorMsg}
            </div>
          )}

          {/* Title */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              보고서 제목 <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="예: VSEPR 이론을 활용한 물과 암모니아의 결합각 차이 정량 분석"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Chapter & Topic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">해당 단원</label>
              <select
                value={chapter}
                onChange={e => setChapter(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-medium bg-white"
              >
                <option value="1단원. 화학의 첫걸음">1단원. 화학의 첫걸음</option>
                <option value="2단원. 원자의 세계">2단원. 원자의 세계</option>
                <option value="3단원. 화학 결합과 분자의 세계">3단원. 화학 결합과 분자의 세계</option>
                <option value="4단원. 역동적인 화학 반응">4단원. 역동적인 화학 반응</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">실험/탐구 주제</label>
              <input
                type="text"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="예: 중화 적정 곡선 도출 및 미지 시료 분석"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
            </div>
          </div>

          {/* Hypothesis */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              탐구 가설 (Hypothesis) <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={2}
              value={hypothesis}
              onChange={e => setHypothesis(e.target.value)}
              placeholder="탐구 전 설정한 과학적 가설을 서술하세요."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Experiment Process */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              실험 과정 및 시뮬레이션 조작 단계
            </label>
            <textarea
              rows={2}
              value={experimentProcess}
              onChange={e => setExperimentProcess(e.target.value)}
              placeholder="1. 0.1M HCl 20mL 준비 / 2. 페놀프탈레인 2~3방울 / 3. NaOH 적하"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none font-mono"
            />
          </div>

          {/* Results */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">실험 결과 및 데이터</label>
            <textarea
              rows={2}
              value={results}
              onChange={e => setResults(e.target.value)}
              placeholder="측정된 데이터, pH 곡선 변곡점 값, 색 변화 관찰 결과를 작성하세요."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Conclusion */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              탐구 결론 및 오차 분석 <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={2}
              value={conclusion}
              onChange={e => setConclusion(e.target.value)}
              placeholder="가설 검증 결과 및 배운 점, 오차의 원인을 서술하세요."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* File Attachment */}
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 border-dashed">
            <label className="text-[11px] font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
              <UploadCloud className="w-3.5 h-3.5 text-teal-600" />
              첨부파일 (PDF/보고서/실험 사진)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="file"
                id="report-file-upload"
                onChange={handleFileSimulate}
                className="text-xs text-slate-500 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
              />
              {fileName && (
                <span className="text-xs font-mono text-emerald-600 font-semibold truncate">
                  ✓ {fileName}
                </span>
              )}
            </div>
          </div>

          {/* Submit Actions */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
            >
              취소
            </button>
            <button
              id="report-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs disabled:opacity-50 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              {isSubmitting ? '제출 중...' : '보고서 최종 제출하기'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
