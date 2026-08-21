import React, { useState, useEffect } from 'react';
import { Zap, Power, RotateCcw, Info, ArrowRight, Activity } from 'lucide-react';

export const GalvanicSimulator: React.FC = () => {
  const [isSwitchOn, setIsSwitchOn] = useState<boolean>(true);
  const [znConc, setZnConc] = useState<number>(1.0); // M (Zn2+)
  const [cuConc, setCuConc] = useState<number>(1.0); // M (Cu2+)
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  // Standard reduction potentials:
  // Zn2+ + 2e- -> Zn : E0 = -0.76 V
  // Cu2+ + 2e- -> Cu : E0 = +0.34 V
  // E0_cell = 0.34 - (-0.76) = 1.10 V

  // Nernst Equation: E_cell = E0_cell - (0.0592 / 2) * log10([Zn2+] / [Cu2+])
  const eStandard = 1.10;
  const nernstOffset = (0.0592 / 2) * Math.log10(znConc / cuConc);
  const eCell = isSwitchOn ? +(eStandard - nernstOffset).toFixed(3) : 0.00;

  // Mass changes over time
  const znMassLost = isSwitchOn ? +(elapsedSeconds * 0.12).toFixed(2) : 0;
  const cuMassGained = isSwitchOn ? +(elapsedSeconds * 0.12).toFixed(2) : 0;

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isSwitchOn) {
      interval = setInterval(() => {
        setElapsedSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isSwitchOn]);

  const handleReset = () => {
    setElapsedSeconds(0);
    setZnConc(1.0);
    setCuConc(1.0);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      {/* Top Header */}
      <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-blue-50/70 via-indigo-50/40 to-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-600 text-white">
              전기화학 시뮬레이터
            </span>
            <span className="text-xs text-slate-500 font-mono">4단원 역동적인 화학 반응</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">
            다니엘 전지 (갈바니 전지) & 산화-환원 전자 이동
          </h2>
        </div>

        {/* Voltmeter LCD Display */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 px-4 rounded-xl bg-slate-900 border border-slate-700 text-right shadow-inner">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">
              기전력 (Cell Potential)
            </span>
            <span className="text-2xl font-black font-mono text-amber-400">
              +{eCell.toFixed(2)} V
            </span>
          </div>
          <button
            id="galvanic-switch-btn"
            onClick={() => setIsSwitchOn(!isSwitchOn)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition-all ${
              isSwitchOn
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
            }`}
          >
            <Power className="w-4 h-4" />
            {isSwitchOn ? '회로 연결 중 (ON)' : '회로 차단됨 (OFF)'}
          </button>
        </div>
      </div>

      {/* Main Diagram Area */}
      <div className="p-6 bg-slate-900/5 flex flex-col items-center">
        {/* Cell Diagram SVG Canvas */}
        <div className="w-full max-w-[620px] bg-white rounded-2xl border border-slate-200 p-5 shadow-sm relative overflow-hidden">
          {/* Wire and Electron Flow */}
          <div className="w-full h-16 relative flex items-center justify-between px-16">
            {/* Horizontal Wire */}
            <div className="absolute top-6 left-24 right-24 h-1.5 bg-slate-400 rounded-full">
              {/* Animated Electrons if switch ON */}
              {isSwitchOn && (
                <div className="w-full h-full relative overflow-hidden">
                  <div className="w-3 h-3 bg-amber-400 rounded-full absolute -top-0.5 animate-ping opacity-75" />
                  <div className="flex justify-between w-full text-[10px] text-amber-500 font-bold -mt-4 animate-pulse">
                    <span>e⁻ →</span>
                    <span>e⁻ →</span>
                    <span>e⁻ →</span>
                  </div>
                </div>
              )}
            </div>

            {/* Voltmeter in middle */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-slate-900 text-amber-400 px-3 py-1 rounded-lg border border-slate-700 font-mono text-xs font-bold shadow z-10 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>{isSwitchOn ? `+${eCell.toFixed(2)} V` : '0.00 V'}</span>
            </div>
          </div>

          {/* Beakers and Electrodes */}
          <div className="grid grid-cols-2 gap-8 relative mt-2">
            {/* Salt Bridge (U-Tube) Over the Two Beakers */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-20 border-8 border-t-0 border-amber-300/80 rounded-b-3xl z-10 bg-transparent flex items-end justify-between px-2 pb-1 pointer-events-none">
              <span className="text-[9px] font-bold text-amber-800 bg-white/90 px-1 rounded shadow-sm">
                NO₃⁻ ←
              </span>
              <span className="text-[9px] font-bold text-amber-800 bg-white/90 px-1 rounded shadow-sm">
                → K⁺
              </span>
            </div>

            {/* Left Beaker: Zinc Anode (-) */}
            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-rose-700 mb-1 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                산화 전극 (Anode, -극)
              </span>

              <div className="w-44 h-48 border-2 border-slate-300 rounded-b-2xl bg-slate-50 relative flex flex-col justify-end p-2 overflow-hidden shadow-inner">
                {/* Zn Electrode */}
                <div className="w-10 h-36 bg-slate-400 border border-slate-600 rounded-t-sm absolute top-0 left-8 z-10 flex flex-col items-center justify-start pt-2 shadow">
                  <span className="text-xs font-bold text-white font-mono">Zn(s)</span>
                  {isSwitchOn && (
                    <span className="text-[8px] text-rose-200 mt-2 font-bold animate-pulse">
                      녹음 (-{znMassLost}g)
                    </span>
                  )}
                </div>

                {/* ZnSO4 Solution (Clear/Light Gray) */}
                <div className="w-full h-32 bg-slate-200/50 rounded-b-xl border-t border-slate-400 flex flex-col justify-end p-2 relative">
                  <span className="text-xs font-bold text-slate-700 font-mono">
                    1.0M ZnSO₄ 수용액
                  </span>
                  <div className="text-[10px] text-slate-500 font-mono flex gap-2">
                    <span>[Zn²⁺]</span>
                    <span>[SO₄²⁻]</span>
                  </div>
                </div>
              </div>

              {/* Anode Half-reaction */}
              <div className="mt-2 text-center text-xs font-mono bg-slate-100 p-1.5 rounded-lg border border-slate-200 w-full">
                <span className="font-bold text-rose-700">산화:</span> Zn(s) → Zn²⁺ + 2e⁻
              </div>
            </div>

            {/* Right Beaker: Copper Cathode (+) */}
            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-blue-700 mb-1 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                환원 전극 (Cathode, +극)
              </span>

              <div className="w-44 h-48 border-2 border-slate-300 rounded-b-2xl bg-slate-50 relative flex flex-col justify-end p-2 overflow-hidden shadow-inner">
                {/* Cu Electrode */}
                <div className="w-10 h-36 bg-amber-700 border border-amber-900 rounded-t-sm absolute top-0 right-8 z-10 flex flex-col items-center justify-start pt-2 shadow">
                  <span className="text-xs font-bold text-white font-mono">Cu(s)</span>
                  {isSwitchOn && (
                    <span className="text-[8px] text-amber-200 mt-2 font-bold animate-pulse">
                      석출 (+{cuMassGained}g)
                    </span>
                  )}
                </div>

                {/* CuSO4 Solution (Vivid Blue) */}
                <div className="w-full h-32 bg-blue-400/40 rounded-b-xl border-t border-blue-500 flex flex-col justify-end p-2 relative">
                  <span className="text-xs font-bold text-blue-900 font-mono">
                    1.0M CuSO₄ 수용액
                  </span>
                  <div className="text-[10px] text-blue-800 font-mono flex gap-2">
                    <span>[Cu²⁺]</span>
                    <span>[SO₄²⁻]</span>
                  </div>
                </div>
              </div>

              {/* Cathode Half-reaction */}
              <div className="mt-2 text-center text-xs font-mono bg-slate-100 p-1.5 rounded-lg border border-slate-200 w-full">
                <span className="font-bold text-blue-700">환원:</span> Cu²⁺ + 2e⁻ → Cu(s)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info & Nernst Equation */}
      <div className="p-5 border-t border-slate-100 bg-slate-50 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
          <span className="font-bold text-slate-900 flex items-center gap-1.5">
            <Info className="w-4 h-4 text-indigo-600" />
            전체 산화-환원 알짜 반응식
          </span>
          <p className="font-mono font-bold text-indigo-700 text-sm">
            Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)  (E° = +1.10 V)
          </p>
          <p className="text-slate-500">
            아연판 질량 감소(녹음), 구리판 질량 증가(석출), 푸른색 Cu²⁺ 용액 색 옅어짐.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
          <span className="font-bold text-slate-900 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-amber-600" />
            염다리 (Salt Bridge)의 역할
          </span>
          <p className="text-slate-600">
            두 비커의 전기적 중성을 유지하기 위해 음이온(NO₃⁻)은 아연 비커 쪽으로, 양이온(K⁺)은 구리 비커 쪽으로 이동합니다.
          </p>
        </div>
      </div>
    </div>
  );
};
