import React from 'react';
import { TabType, UserProfile } from '../types';
import { 
  Home, 
  FlaskConical, 
  FileEdit, 
  Users, 
  LogIn, 
  LogOut, 
  Atom,
  Award,
  Sparkles,
  HelpCircle,
  Newspaper,
  HeartHandshake
} from 'lucide-react';

interface SidebarProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  user: UserProfile | null;
  onLogin: () => void;
  onLogout: () => void;
  onOpenProfile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  user,
  onLogin,
  onLogout,
  onOpenProfile
}) => {
  const isTeacher = user?.email === 'duna9804@gmail.com' || user?.role === 'teacher';

  const navItems: { id: TabType; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: 'Home (대문)', icon: <Home className="w-4 h-4" /> },
    { id: 'resources', label: '뻔뻔한 자료실', icon: <FlaskConical className="w-4 h-4" />, badge: '시뮬' },
    { id: 'training', label: '트레이닝 센터', icon: <FileEdit className="w-4 h-4" />, badge: '기출/AI' },
    { id: 'qna', label: 'Q&A 질문 게시판', icon: <HelpCircle className="w-4 h-4" />, badge: 'AI답변' },
    { id: 'currentAffairs', label: '화학 시사 & 이슈', icon: <Newspaper className="w-4 h-4" />, badge: '세특' },
    { id: 'feedback', label: '수업 후기/바라는점', icon: <HeartHandshake className="w-4 h-4" />, badge: '소통' },
    { id: 'lab', label: '학생 연구소', icon: <Users className="w-4 h-4" />, badge: '보고서' },
    ...(isTeacher ? [{ id: 'admin' as TabType, label: '👑 교사 마스터 관리실', icon: <Sparkles className="w-4 h-4 text-amber-400" />, badge: '관리' }] : [])
  ];

  return (
    <aside className="w-60 bg-slate-900 text-white flex flex-col justify-between shrink-0 h-full border-r border-slate-800 select-none overflow-y-auto">
      <div>
        {/* Brand Header */}
        <div 
          onClick={() => onSelectTab('home')}
          className="p-4 border-b border-slate-800 flex items-center gap-3 cursor-pointer group hover:bg-slate-800/50 transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
            <Atom className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
              <span>뻔뻔한 화학교실</span>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                2학기
              </span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium">
              교사: <strong className="text-slate-200">장광익</strong>
            </p>
          </div>
        </div>

        {/* Navigation Section */}
        <div className="p-3">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider px-3 mb-2 block">
            수업 메뉴 & 학습 코너
          </span>
          <nav className="space-y-1 text-xs">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`sidebar-tab-${item.id}`}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-sm font-bold scale-101'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={isActive ? 'text-white shrink-0' : 'text-slate-400 shrink-0'}>
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                      isActive ? 'bg-teal-800/90 text-teal-100' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Semester Info Widget */}
        <div className="px-3 pt-1">
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-[11px] space-y-1">
            <div className="flex items-center justify-between text-teal-400 font-bold text-[10px] uppercase tracking-wider">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> 2학기 1주차 수업
              </span>
              <span className="text-emerald-400">개학</span>
            </div>
            <p className="text-slate-300 text-[10px] leading-tight">
              3단원 분자 구조 & VSEPR 3D 시뮬레이션 개시
            </p>
          </div>
        </div>
      </div>

      {/* Student Profile / Auth Card at Bottom */}
      <div className="p-3 border-t border-slate-800 bg-slate-900/90">
        {user ? (
          <div className="space-y-2">
            <div 
              onClick={onOpenProfile}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName}
                    className="w-7 h-7 rounded-full border border-slate-600 object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold">
                    {user.displayName.charAt(0)}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold text-white block truncate leading-tight">
                    {user.displayName}
                  </span>
                  <span className="text-[10px] text-teal-400 font-mono block truncate">
                    {user.studentId ? `${user.studentId} (${user.classNum || '학생'})` : '학번 미등록'}
                  </span>
                </div>
              </div>

              <div className="mt-2 pt-1.5 border-t border-slate-700 flex items-center justify-between text-[10px] text-slate-400">
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <Award className="w-3 h-3" /> 정상 출석
                </span>
                <span className="text-teal-300 font-mono">1,250P</span>
              </div>
            </div>

            <button
              id="sidebar-logout-btn"
              onClick={onLogout}
              className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/60 hover:text-rose-300 text-slate-400 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors border border-slate-700/60"
            >
              <LogOut className="w-3 h-3" />
              <span>로그아웃</span>
            </button>
          </div>
        ) : (
          <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 space-y-2">
            <div className="text-[11px] text-slate-300 leading-tight">
              <span className="text-teal-400 font-bold block mb-0.5">학생 로그인 필요</span>
              보고서 제출 및 문제은행 풀기
            </div>
            <button
              id="sidebar-login-btn"
              onClick={onLogin}
              className="w-full py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Google 로그인</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
