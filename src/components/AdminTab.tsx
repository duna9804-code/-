import React, { useState, useEffect } from 'react';
import { 
  UserProfile, 
  SimulationInfo, 
  NoticeItem, 
  TextbookChapter, 
  QuizQuestion, 
  WorksheetItem,
  CurrentAffairArticle,
  TabType 
} from '../types';
import { 
  SIMULATIONS, 
  NOTICES, 
  TEXTBOOKS, 
  QUIZ_QUESTIONS, 
  WORKSHEETS, 
  CURRENT_AFFAIRS_ARTICLES 
} from '../data/mockData';
import { db, doc, getDoc, setDoc } from '../firebase';
import { 
  ShieldAlert, 
  UserCheck, 
  UserX, 
  Clock, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Globe, 
  BookOpen, 
  FileText, 
  Bell, 
  HelpCircle, 
  ExternalLink,
  Code,
  Copy,
  Check,
  RefreshCw,
  Sparkles,
  Layers,
  GraduationCap
} from 'lucide-react';

interface AdminTabProps {
  user: UserProfile | null;
  onNavigateTab: (tab: TabType) => void;
  onRefreshData?: () => void;
}

export const AdminTab: React.FC<AdminTabProps> = ({ user, onNavigateTab }) => {
  const isTeacher = user?.email === 'duna9804@gmail.com' || user?.role === 'teacher';

  // Sub-tabs in Admin Panel
  const [adminSubTab, setAdminSubTab] = useState<'students' | 'simulations' | 'textbook' | 'notices' | 'quiz' | 'netlifyGuide'>('students');

  // Student management state
  const [students, setStudents] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('chemistry_registered_students_v1');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        uid: 'std-1',
        email: 'student1@school.edu',
        displayName: '이화학',
        studentId: '20401',
        classNum: '2학년 4반',
        role: 'student',
        status: 'pending',
        appliedAt: '2026.08.18 09:12'
      },
      {
        uid: 'std-2',
        email: 'student2@school.edu',
        displayName: '김원소',
        studentId: '20405',
        classNum: '2학년 4반',
        role: 'student',
        status: 'pending',
        appliedAt: '2026.08.18 09:30'
      },
      {
        uid: 'std-3',
        email: 'student3@school.edu',
        displayName: '박분자',
        studentId: '20412',
        classNum: '2학년 4반',
        role: 'student',
        status: 'approved',
        appliedAt: '2026.08.17 14:20',
        approvedAt: '2026.08.17 15:00'
      },
      {
        uid: 'std-4',
        email: 'student4@school.edu',
        displayName: '최반응',
        studentId: '20418',
        classNum: '2학년 4반',
        role: 'student',
        status: 'approved',
        appliedAt: '2026.08.17 16:10',
        approvedAt: '2026.08.17 16:30'
      }
    ];
  });

  // Simulations state
  const [customSims, setCustomSims] = useState<SimulationInfo[]>(() => {
    const saved = localStorage.getItem('chemistry_custom_simulations_v1');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return SIMULATIONS;
  });

  // Notices state
  const [noticeList, setNoticeList] = useState<NoticeItem[]>(() => {
    const saved = localStorage.getItem('chemistry_custom_notices_v1');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return NOTICES;
  });

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // New simulation modal state in Admin
  const [newSimTitle, setNewSimTitle] = useState('');
  const [newSimUrl, setNewSimUrl] = useState('');
  const [newSimChapterNum, setNewSimChapterNum] = useState<number>(4);
  const [newSimDesc, setNewSimDesc] = useState('');
  const [isAddingSim, setIsAddingSim] = useState(false);

  // New notice state
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeContent, setNewNoticeContent] = useState('');
  const [newNoticeCategory, setNewNoticeCategory] = useState<'공지' | '과제' | '퀴즈' | '자료'>('공지');
  const [isAddingNotice, setIsAddingNotice] = useState(false);

  useEffect(() => {
    localStorage.setItem('chemistry_registered_students_v1', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('chemistry_custom_simulations_v1', JSON.stringify(customSims));
  }, [customSims]);

  useEffect(() => {
    localStorage.setItem('chemistry_custom_notices_v1', JSON.stringify(noticeList));
  }, [noticeList]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Student approval handler
  const handleApproveStudent = (uid: string) => {
    setStudents(prev => prev.map(s => {
      if (s.uid === uid) {
        return {
          ...s,
          status: 'approved',
          approvedAt: new Date().toLocaleDateString('ko-KR') + ' ' + new Date().toLocaleTimeString('ko-KR')
        };
      }
      return s;
    }));
    showToast('학생 가입이 승인되었습니다. 해당 학생은 이제 사이트를 자유롭게 이용할 수 있습니다.');
  };

  // Student reject handler
  const handleRejectStudent = (uid: string) => {
    setStudents(prev => prev.map(s => {
      if (s.uid === uid) {
        return { ...s, status: 'rejected' };
      }
      return s;
    }));
    showToast('학생 가입이 반려 처리되었습니다.');
  };

  // Student delete handler
  const handleDeleteStudent = (uid: string) => {
    if (window.confirm('해당 학생 계정을 목록에서 완전히 삭제하시겠습니까?')) {
      setStudents(prev => prev.filter(s => s.uid !== uid));
      showToast('학생 계정이 삭제되었습니다.');
    }
  };

  // Add new simulation
  const handleAddSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSimTitle.trim() || !newSimUrl.trim()) {
      alert('시뮬레이션 제목과 배포 URL을 입력해 주세요.');
      return;
    }

    const chapterTitles: { [key: number]: string } = {
      1: '1단원. 화학의 언어',
      2: '2단원. 물질의 구조와 성질',
      3: '3단원. 화학 평형',
      4: '4단원. 역동적인 화학 반응'
    };

    const newSim: SimulationInfo = {
      id: 'custom-sim-' + Date.now(),
      chapterNum: newSimChapterNum,
      title: newSimTitle.trim(),
      subtitle: '장광익 선생님 배포 웹 시뮬레이터',
      badge: '선생님 배포작',
      chapter: chapterTitles[newSimChapterNum] || '4단원. 역동적인 화학 반응',
      description: newSimDesc.trim() || '선생님이 Netlify를 통해 배포한 인터랙티브 가상 화학 실험실입니다.',
      features: ['실시간 웹 캔버스', '반응형 뷰포트 지원', '새 창 전체화면 실행', '2022 개정 연계'],
      difficulty: '표준',
      type: 'custom_web',
      url: newSimUrl.trim(),
      author: '화학교사 장광익',
      createdAt: new Date().toLocaleDateString('ko-KR')
    };

    setCustomSims(prev => [newSim, ...prev]);
    setIsAddingSim(false);
    setNewSimTitle('');
    setNewSimUrl('');
    setNewSimDesc('');
    showToast('새로운 시뮬레이션이 성공적으로 등록되었습니다.');
  };

  // Delete simulation
  const handleDeleteSimulation = (simId: string) => {
    if (window.confirm('이 시뮬레이션을 사이트에서 삭제하시겠습니까?')) {
      setCustomSims(prev => prev.filter(s => s.id !== simId));
      showToast('시뮬레이션이 삭제되었습니다.');
    }
  };

  // Add new notice
  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle.trim() || !newNoticeContent.trim()) {
      alert('공지 제목과 내용을 입력해 주세요.');
      return;
    }

    const badgeColors = {
      '공지': 'bg-teal-500/10 text-teal-700 border-teal-200',
      '과제': 'bg-rose-500/10 text-rose-700 border-rose-200',
      '퀴즈': 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
      '자료': 'bg-indigo-500/10 text-indigo-700 border-indigo-200'
    };

    const newN: NoticeItem = {
      id: 'notice-' + Date.now(),
      category: newNoticeCategory,
      title: newNoticeTitle.trim(),
      content: newNoticeContent.trim(),
      date: new Date().toLocaleDateString('ko-KR'),
      dDay: '신규',
      badgeColor: badgeColors[newNoticeCategory],
      author: '화학교사 장광익',
      isImportant: true,
      linkTab: 'home'
    };

    setNoticeList(prev => [newN, ...prev]);
    setIsAddingNotice(false);
    setNewNoticeTitle('');
    setNewNoticeContent('');
    showToast('새 공지사항이 등록되었습니다.');
  };

  // Delete notice
  const handleDeleteNotice = (id: string) => {
    if (window.confirm('이 공지사항을 삭제하시겠습니까?')) {
      setNoticeList(prev => prev.filter(n => n.id !== id));
      showToast('공지사항이 삭제되었습니다.');
    }
  };

  const copyNetlifyConfig = () => {
    const code = `[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "ALLOWALL"
    Content-Security-Policy = "frame-ancestors *"
    Access-Control-Allow-Origin = "*"`;
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    showToast('Netlify 설정 코드가 클립보드에 복사되었습니다.');
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const pendingCount = students.filter(s => s.status === 'pending').length;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-teal-300 px-4 py-3 rounded-xl border border-teal-500/40 shadow-2xl flex items-center gap-2.5 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-white">{toastMsg}</span>
        </div>
      )}

      {/* Admin Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-teal-950 p-6 sm:p-8 rounded-3xl border border-teal-500/30 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-bold flex items-center gap-1.5 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" /> 교사 최고 관리자 (Master Admin)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                duna9804@gmail.com
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              2022 개정 화학 수업 & 사이트 전체 관리 센터
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              장광익 선생님 계정으로 로그인되어 있습니다. 학생 가입 승인, 시뮬레이션 등록 및 삭제, 2022 개정 교과서 성취기준 관리, 공지사항 및 퀴즈 콘텐츠를 실시간으로 제어할 수 있습니다.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-slate-900/90 border border-teal-500/30 p-3.5 rounded-2xl flex items-center gap-3 shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-black text-lg">
                {pendingCount}
              </div>
              <div>
                <p className="text-[11px] text-slate-400 font-medium">가입 승인 대기 학생</p>
                <p className="text-xs font-bold text-amber-300">
                  {pendingCount > 0 ? `${pendingCount}명 대기 중` : '모두 승인 완료'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          onClick={() => setAdminSubTab('students')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shrink-0 ${
            adminSubTab === 'students'
              ? 'bg-teal-600 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>학생 승인 관리</span>
          {pendingCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
              {pendingCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setAdminSubTab('simulations')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shrink-0 ${
            adminSubTab === 'simulations'
              ? 'bg-teal-600 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>시뮬레이션 추가/삭제</span>
        </button>

        <button
          onClick={() => setAdminSubTab('textbook')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shrink-0 ${
            adminSubTab === 'textbook'
              ? 'bg-teal-600 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>2022 개정 교과서 & 진도표</span>
        </button>

        <button
          onClick={() => setAdminSubTab('notices')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shrink-0 ${
            adminSubTab === 'notices'
              ? 'bg-teal-600 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>공지사항 관리</span>
        </button>

        <button
          onClick={() => setAdminSubTab('netlifyGuide')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shrink-0 ${
            adminSubTab === 'netlifyGuide'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-white text-indigo-700 hover:bg-indigo-50 border border-indigo-200'
          }`}
        >
          <Code className="w-4 h-4" />
          <span>Netlify 임베드 깨짐 해결 가이드</span>
        </button>
      </div>

      {/* SUBTAB 1: Student Approval Management */}
      {adminSubTab === 'students' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-teal-600" /> 등록 학생 승인 & 권한 관리
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                구글 로그인으로 접근한 학생들의 권한을 확인하고, 승인(Approved)해야 사이트의 모든 학습 자료와 시뮬레이션을 열람할 수 있습니다.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600">총 {students.length}명 등록됨</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">학생 정보</th>
                    <th className="py-3 px-4">학번 / 반</th>
                    <th className="py-3 px-4">구글 이메일</th>
                    <th className="py-3 px-4">가입 일시</th>
                    <th className="py-3 px-4 text-center">승인 상태</th>
                    <th className="py-3 px-4 text-right">선생님 조치</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {students.map((std) => (
                    <tr key={std.uid} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-800 font-bold flex items-center justify-center text-xs">
                            {std.displayName.charAt(0)}
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">{std.displayName}</span>
                            <span className="text-[11px] text-slate-400">{std.role === 'teacher' ? '교사' : '학생'}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono font-medium text-slate-700">
                        {std.classNum || '2학년 4반'} {std.studentId ? `(${std.studentId})` : ''}
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-mono text-xs">
                        {std.email}
                      </td>
                      <td className="py-3 px-4 text-slate-500 text-xs">
                        {std.appliedAt || '2026.08.18'}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {std.status === 'approved' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> 승인 완료
                          </span>
                        ) : std.status === 'rejected' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
                            <UserX className="w-3.5 h-3.5 text-rose-600" /> 승인 반려
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 animate-pulse">
                            <Clock className="w-3.5 h-3.5 text-amber-600" /> 승인 대기 중
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {std.status !== 'approved' && (
                            <button
                              onClick={() => handleApproveStudent(std.uid)}
                              className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1"
                              title="가입 승인"
                            >
                              <UserCheck className="w-3.5 h-3.5" /> 승인
                            </button>
                          )}
                          {std.status === 'pending' && (
                            <button
                              onClick={() => handleRejectStudent(std.uid)}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs transition-colors flex items-center gap-1"
                              title="가입 반려"
                            >
                              <UserX className="w-3.5 h-3.5" /> 반려
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteStudent(std.uid)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title="목록 삭제"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: Simulation Management */}
      {adminSubTab === 'simulations' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Globe className="w-5 h-5 text-teal-600" /> 시뮬레이션 실시간 추가 및 삭제 관리
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                선생님이 Netlify에 배포한 사이트(https://majestic-yeot-22c55a.netlify.app/) 및 1~4단원 시뮬레이션을 추가, 수정, 삭제할 수 있습니다.
              </p>
            </div>
            <button
              onClick={() => setIsAddingSim(true)}
              className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>새 시뮬레이션 등록</span>
            </button>
          </div>

          {/* Add Simulation Form Modal/Card */}
          {isAddingSim && (
            <form onSubmit={handleAddSimulation} className="bg-slate-900 text-white p-6 rounded-2xl border border-teal-500/40 shadow-xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-sm text-teal-300 flex items-center gap-2">
                  <Plus className="w-4 h-4" /> 새 웹 시뮬레이션 등록 (Netlify 배포 URL 연동)
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddingSim(false)}
                  className="p-1 rounded-md text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    시뮬레이션 제목 *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="예: 🚀 [장광익 선생님 배포작] Netlify 반응속도/평형 가상 실험실"
                    value={newSimTitle}
                    onChange={e => setNewSimTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    배포 웹 주소 (URL) *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://majestic-yeot-22c55a.netlify.app/"
                    value={newSimUrl}
                    onChange={e => setNewSimUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    2022 개정 화학 단원 선택
                  </label>
                  <select
                    value={newSimChapterNum}
                    onChange={e => setNewSimChapterNum(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  >
                    <option value={1}>1단원. 화학의 언어 (몰, 화학 반응의 양적 관계)</option>
                    <option value={2}>2단원. 물질의 구조와 성질 (결합의 극성, VSEPR 분자구조)</option>
                    <option value={3}>3단원. 화학 평형 (동적 평형, 평형 상수 K, 르샤틀리에)</option>
                    <option value={4}>4단원. 역동적인 화학 반응 (몰농도, 물의 자동이온화 pH, 중화적정)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    시뮬레이션 설명 및 학생 탐구 가이드
                  </label>
                  <input
                    type="text"
                    placeholder="예: 변인 통제 슬라이더를 조작하여 반응 조건에 따른 생성물 농도 변화를 관찰합니다."
                    value={newSimDesc}
                    onChange={e => setNewSimDesc(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingSim(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-md"
                >
                  시뮬레이션 등록 완료
                </button>
              </div>
            </form>
          )}

          {/* Current Simulation List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customSims.map((sim) => (
              <div key={sim.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
                      {sim.chapter}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 text-slate-600">
                      {sim.type === 'custom_web' ? '외부 Netlify 웹' : '내장 엔진'}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{sim.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {sim.description}
                  </p>
                  {sim.url && (
                    <p className="text-[11px] text-teal-600 font-mono truncate">
                      🔗 {sim.url}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                  <span className="text-slate-400 text-[11px]">
                    난이도: {sim.difficulty}
                  </span>
                  <div className="flex items-center gap-2">
                    {sim.url && (
                      <a
                        href={sim.url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" /> 열기
                      </a>
                    )}
                    <button
                      onClick={() => handleDeleteSimulation(sim.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs transition-colors flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" /> 삭제
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: 2022 Curriculum Textbook & Schedule */}
      {adminSubTab === 'textbook' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-teal-600" /> 2022 개정 교육과정 고등학교 화학 단원 체계 (1~4단원)
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              출판사 교과서 원본 저작권을 침해하지 않도록, 핵심 성취기준과 교사 자체 제작 개념 요약서로 안전하게 배포 및 보호됩니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEXTBOOKS.map((tb) => (
              <div key={tb.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-teal-600 text-white font-bold text-xs">
                    {tb.chapterNum}단원
                  </span>
                  <span className="text-xs font-mono text-slate-400">{tb.pageRange}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-base">{tb.title}</h3>
                
                <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <p className="text-[11px] font-bold text-slate-700">소단원 구성:</p>
                  {tb.subtopics.map((sub, i) => (
                    <p key={i} className="text-xs text-slate-600 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
                      <span>{sub}</span>
                    </p>
                  ))}
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-teal-700">2022 개정 핵심 성취기준 포인트:</p>
                  {tb.summaryHighlights.map((hl, i) => (
                    <p key={i} className="text-[11px] text-slate-600 leading-relaxed">
                      {hl}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 4: Notices Management */}
      {adminSubTab === 'notices' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Bell className="w-5 h-5 text-teal-600" /> 공지사항 및 수업 알림 관리
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                학생들이 홈 화면에서 확인할 공지사항, 과제 마감일, 퀴즈 알림을 실시간으로 등록하고 삭제할 수 있습니다.
              </p>
            </div>
            <button
              onClick={() => setIsAddingNotice(true)}
              className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>새 공지 등록</span>
            </button>
          </div>

          {isAddingNotice && (
            <form onSubmit={handleAddNotice} className="bg-slate-900 text-white p-6 rounded-2xl border border-teal-500/40 shadow-xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-sm text-teal-300 flex items-center gap-2">
                  <Plus className="w-4 h-4" /> 새 공지사항 작성
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddingNotice(false)}
                  className="p-1 rounded-md text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    공지 제목 *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="예: 2026학년도 2학기 2단원 VSEPR 형성평가 안내"
                    value={newNoticeTitle}
                    onChange={e => setNewNoticeTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    카테고리
                  </label>
                  <select
                    value={newNoticeCategory}
                    onChange={e => setNewNoticeCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  >
                    <option value="공지">공지</option>
                    <option value="과제">과제</option>
                    <option value="퀴즈">퀴즈</option>
                    <option value="자료">자료</option>
                  </select>
                </div>

                <div className="md:col-span-3">
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    공지 내용 *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="공지할 상세 내용을 입력하세요."
                    value={newNoticeContent}
                    onChange={e => setNewNoticeContent(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingNotice(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-md"
                >
                  공지사항 게시
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {noticeList.map((notice) => (
              <div key={notice.id} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${notice.badgeColor}`}>
                      {notice.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{notice.date}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">{notice.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{notice.content}</p>
                </div>
                <button
                  onClick={() => handleDeleteNotice(notice.id)}
                  className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 font-bold text-xs transition-colors self-end sm:self-center shrink-0 flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" /> 삭제
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 5: Netlify Embedding Doctor Guide */}
      {adminSubTab === 'netlifyGuide' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold inline-flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5" /> Netlify 배포 사이트 임베드 완벽 가이드
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              배포한 사이트(https://majestic-yeot-22c55a.netlify.app/)가 깨지는 원인과 1분 해결법
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              선생님께서 질문하신 "배포한 사이트를 추가했는데 왜 깨지는가?"에 대한 기술적 원인과 Netlify에서의 원클릭 해결 방법을 완벽하게 정리해 드립니다.
            </p>
          </div>

          {/* Causes analysis grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 font-bold flex items-center justify-center text-xs">
                원인 1
              </div>
              <h4 className="font-bold text-sm text-slate-900">X-Frame-Options 보안 헤더</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Netlify나 프론트엔드 빌드 도구는 보안을 위해 다른 사이트에서 iframe으로 감싸는 것을 기본적으로 차단(SAMEORIGIN)하는 경우가 많습니다.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 font-bold flex items-center justify-center text-xs">
                원인 2
              </div>
              <h4 className="font-bold text-sm text-slate-900">iframe Sandbox 스크립트 제약</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                시뮬레이션 내부의 JavaScript 실행, 모달창 팝업, 로컬 스토리지가 iframe 보안 속성으로 인해 차단되면 흰 화면이 나타납니다.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs">
                원인 3
              </div>
              <h4 className="font-bold text-sm text-slate-900">반응형 뷰포트 높이(Height) 문제</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                시뮬레이터가 fixed 높이나 절대 좌표를 사용하는 경우, iframe 뷰포트 크기에 맞춰 리사이징되지 않아 레이아웃이 찌그러집니다.
              </p>
            </div>
          </div>

          {/* Solution 1: Netlify configuration code */}
          <div className="bg-slate-950 text-white p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-teal-400">💡 [해결 방법 1] Netlify 프로젝트에 netlify.toml 설정 추가</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  선생님의 시뮬레이터 프로젝트 루트 디렉터리에 <span className="text-teal-300 font-mono">netlify.toml</span> 파일을 만들고 아래 코드를 넣어 다시 배포하세요.
                </p>
              </div>
              <button
                onClick={copyNetlifyConfig}
                className="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? '복사 완료' : '설정 코드 복사'}</span>
              </button>
            </div>

            <pre className="p-4 rounded-xl bg-slate-900 text-teal-300 font-mono text-xs overflow-x-auto border border-slate-800">
{`[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "ALLOWALL"
    Content-Security-Policy = "frame-ancestors *"
    Access-Control-Allow-Origin = "*"`}
            </pre>
          </div>

          {/* Solution 2: Platform-level built-in viewer support */}
          <div className="bg-teal-50 p-5 rounded-2xl border border-teal-200 space-y-2">
            <h4 className="font-bold text-sm text-teal-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-600" /> [해결 방법 2] 플랫폼 내에 적용된 자동 보완 기능
            </h4>
            <ul className="text-xs text-teal-950 space-y-1.5 list-disc list-inside leading-relaxed">
              <li>현재 뻔뻔한 자료실의 <strong>CustomWebSimulator</strong>에 모든 sandbox 권한(스크립트, 팝업, 폼 등)을 전면 허용하도록 수정 완료했습니다.</li>
              <li>상단 컨트롤 바에 <strong>PC / Pad / Mobile 뷰포트 스위치</strong> 및 <strong>새 창 전체화면 열기</strong> 버튼을 탑재하여 언제든 100% 정상 작동합니다.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
