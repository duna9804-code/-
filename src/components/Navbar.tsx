import React from 'react';
import { TabType, UserProfile } from '../types';
import { 
  LogIn, 
  Sparkles,
  Menu,
  X,
  Calendar,
  Home,
  FlaskConical,
  FileEdit,
  Users,
  HelpCircle,
  Newspaper,
  HeartHandshake
} from 'lucide-react';

interface NavbarProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  user: UserProfile | null;
  onLogin: () => void;
  onLogout: () => void;
  onOpenProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  user,
  onLogin,
  onOpenProfile
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const isTeacher = user?.email === 'duna9804@gmail.com' || user?.role === 'teacher';

  const navItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home (대문)', icon: <Home className="w-4 h-4" /> },
    { id: 'resources', label: '뻔뻔한 자료실', icon: <FlaskConical className="w-4 h-4" /> },
    { id: 'training', label: '트레이닝 센터', icon: <FileEdit className="w-4 h-4" /> },
    { id: 'qna', label: 'Q&A 질문 게시판', icon: <HelpCircle className="w-4 h-4" /> },
    { id: 'currentAffairs', label: '화학 시사 & 이슈', icon: <Newspaper className="w-4 h-4" /> },
    { id: 'feedback', label: '수업 후기/바라는점', icon: <HeartHandshake className="w-4 h-4" /> },
    { id: 'lab', label: '학생 연구소', icon: <Users className="w-4 h-4" /> },
    ...(isTeacher ? [{ id: 'admin' as TabType, label: '👑 교사 관리실', icon: <Sparkles className="w-4 h-4 text-amber-500" /> }] : [])
  ];

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 shrink-0 sticky top-0 z-30 shadow-xs">
      {/* Left: Mobile hamburger + Welcome & Lesson Goal Pill */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          title="메뉴"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div className="flex items-center gap-2.5 truncate">
          <h2 className="text-xs sm:text-sm font-bold text-slate-800 truncate flex items-center gap-2">
            {user ? (
              isTeacher ? (
                <span className="text-amber-700 font-extrabold flex items-center gap-1">
                  👑 장광익 선생님 (최고 관리자)
                </span>
              ) : (
                <span>{user.displayName} 학생, 2학기 화학 환영합니다! 👋</span>
              )
            ) : (
              '뻔뻔한 화학 스마트 러닝 허브 (화학교사 장광익)'
            )}
          </h2>
          <span className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full truncate">
            <Sparkles className="w-3 h-3 text-teal-600 shrink-0" />
            2학기 1주차 수업 목표: 전자쌍 반발(VSEPR) 이론과 분자의 기하 구조 & 결합각
          </span>
        </div>
      </div>

      {/* Right: Date & Profile Controls */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
          <Calendar className="w-3.5 h-3.5 text-teal-600" />
          <span className="font-semibold">2026학년도 2학기</span>
          <span className="text-slate-300">|</span>
          <span className="text-teal-700 font-black">1주차 (08.18 개학)</span>
        </div>

        {user ? (
          <button
            id="topbar-user-profile-btn"
            onClick={onOpenProfile}
            className="flex items-center gap-2 p-1 pl-2 pr-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
          >
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName}
                className="w-6 h-6 rounded-full border border-slate-300 object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] font-bold">
                {user.displayName.charAt(0)}
              </div>
            )}
            <span className="text-xs font-bold text-slate-700 hidden sm:inline">
              {user.studentId ? user.studentId : user.displayName}
            </span>
          </button>
        ) : (
          <button
            id="topbar-google-login-btn"
            onClick={onLogin}
            className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>로그인</span>
          </button>
        )}
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-14 left-0 right-0 bg-slate-900 text-white border-b border-slate-800 p-4 space-y-1.5 shadow-xl z-50 animate-fadeIn max-h-[85vh] overflow-y-auto">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
            메뉴 이동 (화학교사 장광익)
          </span>
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive ? 'bg-teal-600 text-white font-bold' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
