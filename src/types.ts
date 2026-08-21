export type TabType = 'home' | 'resources' | 'training' | 'qna' | 'currentAffairs' | 'feedback' | 'lab' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  studentId?: string; // e.g. "20415" (2학년 4반 15번)
  classNum?: string; // "2학년 4반"
  role?: 'student' | 'teacher';
  status?: 'approved' | 'pending' | 'rejected'; // 학생 승인 상태
  appliedAt?: string;
  approvedAt?: string;
  createdAt?: string;
}

export interface WeeklySchedule {
  week: number;
  dateRange: string;
  chapter: string;
  topic: string;
  learningObjectives: string[];
  keyKeywords: string[];
  simulationId?: string;
  worksheetId?: string;
  isCurrentWeek?: boolean;
}

export interface NoticeItem {
  id: string;
  category: '공지' | '과제' | '퀴즈' | '자료';
  title: string;
  content: string;
  date: string;
  dDay?: string;
  badgeColor: string;
  author: string;
  isImportant?: boolean;
  linkTab?: TabType;
  linkAction?: string;
}

export interface TextbookChapter {
  id: string;
  chapterNum: number;
  title: string;
  subtopics: string[];
  pageRange: string;
  fileSize: string;
  previewUrl: string;
  summaryHighlights: string[];
  downloadUrl?: string;
}

export interface SimulationInfo {
  id: string;
  chapterNum: number;
  title: string;
  subtitle: string;
  badge: string;
  chapter: string;
  description: string;
  features: string[];
  difficulty: '기초' | '표준' | '심화';
  type?: 'builtin' | 'custom_web';
  url?: string;
  author?: string;
  createdAt?: string;
  achievementStandard?: string;
  standards?: string[];
}

export interface WorksheetItem {
  id: string;
  chapterNum: number;
  chapterTitle: string;
  title: string;
  description: string;
  difficulty: '기본' | '실력' | '심화(수능)';
  pages: number;
  fileType: 'PDF' | 'HWP' | 'DOCX';
  downloadCount: number;
  keyFormulas: string[];
  previewUrl?: string;
}

export interface PastExamItem {
  id: string;
  year: string;
  title: string;
  chapter: string;
  questionCount: number;
  difficulty: '기본' | '실전' | '킬러정복';
  downloadUrl?: string;
  fileType: 'PDF' | 'HWP';
  fileSize: string;
  description: string;
  keyConcepts: string[];
  isTeacherUploadSlot?: boolean;
}

export interface QuizQuestion {
  id: string;
  chapterNum: number;
  chapterTitle: string;
  questionNumber: number;
  category: '내신빈출' | '수능기출' | '개념확인' | '킬러정복';
  questionText: string;
  subContext?: string;
  diagramUrl?: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  explanation: string;
  keyConcept: string;
  hint: string;
  googleFormUrl?: string;
}

export interface QnaPost {
  id: string;
  userId: string;
  userName: string;
  studentId?: string;
  classNum?: string;
  title: string;
  question: string;
  chapter: string;
  tags: string[];
  createdAt: string;
  aiAnswer?: string;
  aiVisualType?: 'vsepr' | 'titration' | 'equilibrium' | 'molarity' | 'redox';
  aiVisualContext?: {
    formula?: string;
    title?: string;
    description?: string;
  };
  teacherAnswer?: string;
  teacherAnsweredAt?: string;
  likes: number;
  likedUsers?: string[];
}

export interface AcademicPaper {
  title: string;
  journal: string;
  year: number;
  authors: string;
  doi?: string;
  url: string;
  summary: string;
  seukTeukPoint: string;
}

export interface CurrentAffairArticle {
  id: string;
  chapterNum: 1 | 2 | 3 | 4;
  chapterName: string;
  category: '에너지/배터리' | '친환경/탄소중립' | '신소재/나노' | '바이오/의약' | '노벨화학상' | '반도체/전자재료';
  title: string;
  summary: string;
  detailedContent: string;
  curriculumLink: string;
  explorationTip: string;
  date: string;
  tags: string[];
  source: string;
  likes: number;
  accentColor: string;
  relatedIssueIds?: string[];
  academicPapers: AcademicPaper[];
}

export interface ClassFeedbackItem {
  id: string;
  userId: string;
  userName: string;
  studentId?: string;
  classNum?: string;
  category: '수업후기' | '실험희망' | '수업건의' | '교재/문제';
  content: string;
  likes: number;
  likedUsers?: string[];
  createdAt: string;
  teacherNote?: string;
  isAddressed?: boolean;
}

export interface LabReport {
  id?: string;
  userId: string;
  userName: string;
  studentId: string;
  title: string;
  chapter: string;
  topic: string;
  hypothesis: string;
  experimentProcess: string;
  results: string;
  conclusion: string;
  fileUrl?: string;
  fileName?: string;
  status: '제출완료' | '검토중' | '우수피드백' | '재검토요청';
  teacherFeedback?: string;
  submittedAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  author: string;
  studentId: string;
  gradeClass: string;
  chapter: string;
  category: '탐구보고서' | '인포그래픽' | '3D분자모형' | '창의실험';
  summary: string;
  keyFindings: string[];
  fullReportText?: string;
  likes: number;
  likedUsers: string[];
  badge?: string;
  accentColor: string;
  date: string;
}

export interface GalleryComment {
  id: string;
  galleryId: string;
  userId: string;
  userName: string;
  studentId?: string;
  content: string;
  createdAt: string;
}

export interface ChemistryFormula {
  name: string;
  formula: string;
  description: string;
  unit: string;
}

