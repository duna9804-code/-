import React, { useState } from 'react';
import { 
  ExternalLink, 
  RotateCw, 
  Maximize2, 
  Minimize2, 
  Globe, 
  Smartphone, 
  Monitor, 
  Tablet, 
  Sparkles, 
  ShieldCheck, 
  AlertCircle,
  ZoomIn,
  ZoomOut,
  HelpCircle
} from 'lucide-react';
import { SimulationInfo } from '../../types';

interface CustomWebSimulatorProps {
  simulation: SimulationInfo;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const CustomWebSimulator: React.FC<CustomWebSimulatorProps> = ({
  simulation,
  onEdit,
  onDelete
}) => {
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isFullScreen, setIsFullScreen] = useState<boolean>(false);
  const [zoomScale, setZoomScale] = useState<number>(100);
  const [showHelpGuide, setShowHelpGuide] = useState<boolean>(false);

  const handleRefresh = () => {
    setIsLoading(true);
    setIframeKey(prev => prev + 1);
  };

  const handleOpenExternal = () => {
    if (simulation.url) {
      window.open(simulation.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className={`bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden transition-all ${
      isFullScreen ? 'fixed inset-4 z-50 flex flex-col bg-slate-950/95 backdrop-blur-md shadow-2xl ring-2 ring-teal-400' : ''
    }`}>
      {/* Simulator Control Header */}
      <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-white">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-slate-950 shadow-md shrink-0">
            <Globe className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                {simulation.badge || '선생님 배포 시뮬레이션'}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                {simulation.chapter}
              </span>
              {simulation.author && (
                <span className="text-[11px] text-teal-400 font-medium">
                  제작/배포: {simulation.author}
                </span>
              )}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white truncate mt-0.5">
              {simulation.title}
            </h2>
          </div>
        </div>

        {/* Viewport & Action Controls */}
        <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
          {/* Responsive viewport selector */}
          <div className="hidden sm:flex items-center bg-slate-800/80 rounded-lg p-0.5 border border-slate-700">
            <button
              onClick={() => setViewMode('desktop')}
              className={`p-1.5 rounded-md text-xs transition-colors flex items-center gap-1 ${
                viewMode === 'desktop' ? 'bg-teal-500 text-slate-950 font-bold shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
              title="데스크톱 전체화면 비율"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="text-[10px]">PC</span>
            </button>
            <button
              onClick={() => setViewMode('tablet')}
              className={`p-1.5 rounded-md text-xs transition-colors flex items-center gap-1 ${
                viewMode === 'tablet' ? 'bg-teal-500 text-slate-950 font-bold shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
              title="태블릿 비율 (768px)"
            >
              <Tablet className="w-3.5 h-3.5" />
              <span className="text-[10px]">Pad</span>
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`p-1.5 rounded-md text-xs transition-colors flex items-center gap-1 ${
                viewMode === 'mobile' ? 'bg-teal-500 text-slate-950 font-bold shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
              title="스마트폰 비율 (420px)"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="text-[10px]">Mobile</span>
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="hidden md:flex items-center bg-slate-800/80 rounded-lg p-0.5 border border-slate-700 text-xs">
            <button
              onClick={() => setZoomScale(prev => Math.max(75, prev - 10))}
              className="p-1.5 text-slate-400 hover:text-white"
              title="화면 축소"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 text-[10px] font-mono text-teal-300 font-bold">{zoomScale}%</span>
            <button
              onClick={() => setZoomScale(prev => Math.min(125, prev + 10))}
              className="p-1.5 text-slate-400 hover:text-white"
              title="화면 확대"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Help Guide button */}
          <button
            onClick={() => setShowHelpGuide(!showHelpGuide)}
            className="p-2 rounded-lg bg-indigo-900/60 hover:bg-indigo-800 text-indigo-300 border border-indigo-700/60 transition-colors text-xs flex items-center gap-1"
            title="Netlify 깨짐 방지 팁"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-[11px]">배포 팁</span>
          </button>

          {/* Reload button */}
          <button
            onClick={handleRefresh}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors text-xs flex items-center gap-1"
            title="시뮬레이터 다시 불러오기"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span className="hidden md:inline text-[11px]">새로고침</span>
          </button>

          {/* Fullscreen toggle */}
          <button
            onClick={() => setIsFullScreen(!isFullScreen)}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors text-xs flex items-center gap-1"
            title={isFullScreen ? '창 축소' : '화면 가득 채우기'}
          >
            {isFullScreen ? <Minimize2 className="w-3.5 h-3.5 text-teal-400" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden md:inline text-[11px]">{isFullScreen ? '축소' : '확대'}</span>
          </button>

          {/* Direct External Link */}
          {simulation.url && (
            <button
              onClick={handleOpenExternal}
              className="px-3 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition-all shrink-0"
            >
              <span>Netlify 새 창 열기</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Help Guide Banner */}
      {showHelpGuide && (
        <div className="bg-indigo-950 border-b border-indigo-800 p-4 text-xs text-indigo-200 space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-teal-400" /> Netlify 배포 사이트 임베드 설정 안내
            </span>
            <button onClick={() => setShowHelpGuide(false)} className="text-slate-400 hover:text-white">
              닫기
            </button>
          </div>
          <p className="leading-relaxed">
            Netlify 배포 사이트가 다른 도메인 내부에서 깨지지 않으려면 Netlify 프로젝트의 <code className="bg-slate-900 px-1.5 py-0.5 rounded text-teal-300">netlify.toml</code> 파일에 <code className="bg-slate-900 px-1.5 py-0.5 rounded text-teal-300">X-Frame-Options = "ALLOWALL"</code> 및 <code className="bg-slate-900 px-1.5 py-0.5 rounded text-teal-300">Content-Security-Policy = "frame-ancestors *"</code> 설정을 추가하면 100% 깔끔하게 임베드됩니다.
          </p>
        </div>
      )}

      {/* Embedded iFrame Body Container */}
      <div className={`relative bg-slate-950 flex items-center justify-center p-2 sm:p-4 overflow-hidden w-full ${
        isFullScreen ? 'flex-1 h-full min-h-[900px]' : 'min-h-[900px] h-[920px] sm:h-[960px]'
      }`}>
        {isLoading && (
          <div className="absolute inset-0 z-10 bg-slate-950/90 flex flex-col items-center justify-center gap-3 text-white">
            <div className="w-10 h-10 border-3 border-teal-500 border-t-transparent rounded-full animate-spin" />
            <div className="text-center space-y-1">
              <p className="text-sm font-bold text-teal-300">배포된 시뮬레이션 서버 연결 중...</p>
              <p className="text-xs text-slate-400 font-mono">{simulation.url}</p>
            </div>
          </div>
        )}

        <div 
          style={{ transform: `scale(${zoomScale / 100})`, transformOrigin: 'top center' }}
          className={`h-full min-h-[900px] transition-all duration-300 rounded-xl overflow-hidden border border-slate-800 shadow-2xl bg-white w-full ${
            viewMode === 'desktop' ? 'w-full max-w-full' : viewMode === 'tablet' ? 'w-[768px] max-w-full' : 'w-[420px] max-w-full'
          }`}
        >
          {simulation.url ? (
            <iframe
              key={iframeKey}
              src={simulation.url}
              title={simulation.title}
              width="100%"
              style={{ minHeight: '900px', height: '100%', width: '100%' }}
              onLoad={() => setIsLoading(false)}
              className="w-full h-full min-h-[900px] border-0 bg-white block"
              allow="autoplay; fullscreen"
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms allow-modals"
            />
          ) : (
            <div className="h-full min-h-[900px] flex flex-col items-center justify-center p-6 text-slate-500 space-y-2">
              <AlertCircle className="w-8 h-8 text-amber-500" />
              <p className="text-sm font-semibold">시뮬레이션 배포 URL이 지정되지 않았습니다.</p>
            </div>
          )}
        </div>
      </div>

      {/* Simulator Description & Guide Footer */}
      <div className="p-4 bg-slate-950 border-t border-slate-800 text-xs text-slate-300 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-teal-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> 시뮬레이션 특징 및 탐구 가이드
              </span>
              <span className="text-[10px] text-slate-500">|</span>
              <span className="text-[10px] text-slate-400 font-mono">난이도: {simulation.difficulty}</span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              {simulation.description}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onEdit && (
              <button
                onClick={onEdit}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700 transition-colors"
              >
                정보 수정
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                className="px-2.5 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/80 text-red-300 text-xs border border-red-800/60 transition-colors"
              >
                시뮬레이션 삭제
              </button>
            )}
          </div>
        </div>

        {/* Feature Tags */}
        {simulation.features && simulation.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {simulation.features.map((feat, i) => (
              <span key={i} className="px-2.5 py-0.5 rounded-md bg-slate-800/80 text-teal-300 text-[11px] border border-slate-700 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-teal-400" />
                {feat}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

