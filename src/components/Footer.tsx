import React from 'react';
import { Atom } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="h-10 bg-slate-50 border-t border-slate-200 px-4 sm:px-6 flex items-center justify-between text-[11px] text-slate-500 font-medium shrink-0">
      <div className="flex items-center gap-2">
        <Atom className="w-3.5 h-3.5 text-teal-600" />
        <span>© 2026 뻔뻔한 화학 교실. 고등학교 2학년 화학 스마트 러닝 허브</span>
      </div>
      <div className="hidden sm:flex items-center gap-3 text-slate-400">
        <span>담당: 화학교사 장광익</span>
      </div>
    </footer>
  );
};
