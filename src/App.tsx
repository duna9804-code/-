import React, { useState, useEffect } from 'react';
import { TabType, UserProfile, TextbookChapter, GalleryItem, QuizQuestion } from './types';
import { TEXTBOOKS } from './data/mockData';
import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  db,
  doc,
  getDoc,
  setDoc
} from './firebase';

import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { HomeTab } from './components/HomeTab';
import { ResourcesTab } from './components/ResourcesTab';
import { TrainingTab } from './components/TrainingTab';
import { QnaTab } from './components/QnaTab';
import { CurrentAffairsTab } from './components/CurrentAffairsTab';
import { FeedbackTab } from './components/FeedbackTab';
import { LabTab } from './components/LabTab';
import { AdminTab } from './components/AdminTab';
import { Footer } from './components/Footer';

import { TextbookPasscodeModal } from './components/TextbookPasscodeModal';
import { ReportSubmitModal } from './components/ReportSubmitModal';
import { GalleryDetailModal } from './components/GalleryDetailModal';
import { QuizRunnerModal } from './components/QuizRunnerModal';
import { AuthModal } from './components/AuthModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [user, setUser] = useState<UserProfile | null>(null);
  const mainScrollRef = React.useRef<HTMLElement>(null);

  // Modals state
  const [selectedTextbookChapter, setSelectedTextbookChapter] = useState<TextbookChapter | null>(null);
  const [isReportSubmitOpen, setIsReportSubmitOpen] = useState<boolean>(false);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [quizQuestionsToRun, setQuizQuestionsToRun] = useState<QuizQuestion[] | null>(null);
  const [quizDurationMinutes, setQuizDurationMinutes] = useState<number>(10);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  // Current affairs navigation target state
  const [targetArticleId, setTargetArticleId] = useState<string | undefined>(undefined);
  const [targetChapterNum, setTargetChapterNum] = useState<number | 'all' | undefined>(undefined);

  const handleNavigateTab = (tab: TabType, options?: { articleId?: string; chapterNum?: number | 'all' }) => {
    if (options?.articleId) {
      setTargetArticleId(options.articleId);
    }
    if (options?.chapterNum !== undefined) {
      setTargetChapterNum(options.chapterNum);
    }
    setCurrentTab(tab);
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Firebase Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const userDocSnap = await getDoc(userDocRef);

          if (userDocSnap.exists()) {
            const data = userDocSnap.data() as UserProfile;
            const isTeacher = firebaseUser.email === 'duna9804@gmail.com' || data.role === 'teacher';
            setUser({
              ...data,
              role: isTeacher ? 'teacher' : (data.role || 'student'),
              status: isTeacher ? 'approved' : (data.status || 'approved')
            });
          } else {
            const isTeacher = firebaseUser.email === 'duna9804@gmail.com';
            const newUser: UserProfile = {
              uid: firebaseUser.uid,
              email: firebaseUser.email || '',
              displayName: firebaseUser.displayName || (isTeacher ? '장광익 선생님' : '화학 학생'),
              photoURL: firebaseUser.photoURL || undefined,
              studentId: isTeacher ? 'TEACHER' : '20401',
              classNum: isTeacher ? '화학 교사실' : '2학년 4반',
              role: isTeacher ? 'teacher' : 'student',
              status: 'approved',
              createdAt: new Date().toISOString()
            };
            await setDoc(userDocRef, newUser);
            setUser(newUser);
          }
        } catch (e) {
          console.error('Error fetching user profile:', e);
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || '화학 학생',
            photoURL: firebaseUser.photoURL || undefined,
            studentId: '20401',
            classNum: '2학년 4반',
            role: 'student'
          });
        }
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Google 학생 로그인이 완료되었습니다.');
    } catch (e: any) {
      console.warn('Popup login notice:', e);
      // Fallback guest login profile if popups are blocked in sandbox
      const guestUser: UserProfile = {
        uid: 'student-guest-' + Math.floor(Math.random() * 1000),
        email: 'student@school.edu',
        displayName: '2학년 김화학',
        studentId: '20412',
        classNum: '2학년 4반',
        role: 'student'
      };
      setUser(guestUser);
      showToast('학생 모드로 접속되었습니다.');
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn(e);
    }
    setUser(null);
    showToast('로그아웃되었습니다.');
  };

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => {
      setFeedbackToast(null);
    }, 3000);
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans text-slate-800 antialiased overflow-hidden selection:bg-teal-600 selection:text-white">
      {/* Toast alert */}
      {feedbackToast && (
        <div className="fixed top-16 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl border border-slate-700 text-xs font-semibold animate-fadeIn flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
          <span>{feedbackToast}</span>
        </div>
      )}

      {/* High Density Desktop Sidebar */}
      <div className="hidden md:flex flex-col h-full">
        <Sidebar
          currentTab={currentTab}
          onSelectTab={handleNavigateTab}
          user={user}
          onLogin={handleLogin}
          onLogout={handleLogout}
          onOpenProfile={() => setIsAuthModalOpen(true)}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Navbar */}
        <Navbar
          currentTab={currentTab}
          onSelectTab={handleNavigateTab}
          user={user}
          onLogin={handleLogin}
          onLogout={handleLogout}
          onOpenProfile={() => setIsAuthModalOpen(true)}
        />

        {/* Main scrollable view */}
        <main ref={mainScrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          <div className="max-w-7xl mx-auto w-full">
            {currentTab === 'home' && (
              <HomeTab
                onNavigateTab={handleNavigateTab}
                user={user}
                onOpenPasscodeModal={() => setSelectedTextbookChapter(TEXTBOOKS[2])}
              />
            )}

            {currentTab === 'resources' && (
              <ResourcesTab
                onOpenTextbookModal={(chapter) => setSelectedTextbookChapter(chapter)}
                user={user}
                onNavigateTab={handleNavigateTab}
              />
            )}

            {currentTab === 'training' && (
              <TrainingTab
                onStartQuiz={(questions, durationMinutes) => {
                  setQuizQuestionsToRun(questions);
                  setQuizDurationMinutes(durationMinutes !== undefined ? durationMinutes : 10);
                }}
                user={user}
              />
            )}

            {currentTab === 'qna' && (
              <QnaTab
                currentUserId={user?.uid || 'student-guest'}
                currentUserName={user?.displayName || '2학년 학생'}
              />
            )}

            {currentTab === 'currentAffairs' && (
              <CurrentAffairsTab
                currentUserId={user?.uid || 'student-guest'}
                user={user}
                initialArticleId={targetArticleId}
                initialChapterNum={targetChapterNum}
                onNavigateTab={handleNavigateTab}
              />
            )}

            {currentTab === 'feedback' && (
              <FeedbackTab
                currentUserId={user?.uid || 'student-guest'}
                currentUserName={user?.displayName || '화학열공이'}
              />
            )}

            {currentTab === 'lab' && (
              <LabTab
                user={user}
                onOpenSubmitModal={() => setIsReportSubmitOpen(true)}
                onOpenGalleryDetail={(item) => setSelectedGalleryItem(item)}
                onRequireLogin={handleLogin}
              />
            )}

            {currentTab === 'admin' && (
              <AdminTab
                user={user}
                onNavigateTab={handleNavigateTab}
              />
            )}
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Modals Container */}
      {selectedTextbookChapter && (
        <TextbookPasscodeModal
          chapter={selectedTextbookChapter}
          onClose={() => setSelectedTextbookChapter(null)}
          userStudentId={user?.studentId}
        />
      )}

      {isReportSubmitOpen && (
        <ReportSubmitModal
          user={user}
          onClose={() => setIsReportSubmitOpen(false)}
          onSubmitted={() => showToast('🎉 탐구 보고서가 성공적으로 제출되었습니다!')}
          onRequireLogin={handleLogin}
        />
      )}

      {selectedGalleryItem && (
        <GalleryDetailModal
          item={selectedGalleryItem}
          onClose={() => setSelectedGalleryItem(null)}
          user={user}
          onRequireLogin={handleLogin}
        />
      )}

      {quizQuestionsToRun && (
        <QuizRunnerModal
          questions={quizQuestionsToRun}
          onClose={() => setQuizQuestionsToRun(null)}
          user={user}
          durationMinutes={quizDurationMinutes}
        />
      )}

      {isAuthModalOpen && (
        <AuthModal
          user={user}
          onClose={() => setIsAuthModalOpen(false)}
          onLogin={handleLogin}
          onUpdatedProfile={(updated) => {
            setUser(updated);
            showToast('프로필이 업데이트되었습니다.');
          }}
        />
      )}
    </div>
  );
}
