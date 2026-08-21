import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Droplets, CheckCircle, Info, Activity } from 'lucide-react';

interface TitrationPoint {
  vAdded: number; // mL
  pH: number;
}

export const TitrationSimulator: React.FC = () => {
  // Titration settings
  const [acidType, setAcidType] = useState<'strong' | 'weak'>('strong'); // Strong: HCl, Weak: CH3COOH
  const [acidConc, setAcidConc] = useState<number>(0.1); // M
  const [acidVol, setAcidVol] = useState<number>(20.0); // mL
  const [baseConc, setBaseConc] = useState<number>(0.1); // M (NaOH)
  const [indicator, setIndicator] = useState<'phenolphthalein' | 'btb' | 'methylOrange'>('phenolphthalein');

  // Simulation run state
  const [vAdded, setVAdded] = useState<number>(0); // mL NaOH added
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [dropRate, setDropRate] = useState<number>(1); // 1 = 0.5mL/s, 2 = 1.0mL/s, 4 = 2.0mL/s
  const [history, setHistory] = useState<TitrationPoint[]>([{ vAdded: 0, pH: 1.0 }]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Equivalence volume calculation: n1*M1*V1 = n2*M2*V2 -> V_eq = (M1*V1)/M2
  const vEquivalence = (acidConc * acidVol) / baseConc; // typically 20.0 mL

  // Calculate pH at given volume added
  const calculatePH = (v: number, type: 'strong' | 'weak', Ma: number, Va: number, Mb: number) => {
    const nAcidTotal = (Ma * Va) / 1000; // moles
    const nBaseAdded = (Mb * v) / 1000; // moles
    const totalVolL = (Va + v) / 1000;

    if (type === 'strong') {
      // Strong acid (HCl) + Strong base (NaOH)
      if (nBaseAdded < nAcidTotal) {
        const remainingH = nAcidTotal - nBaseAdded;
        const concH = remainingH / totalVolL;
        const pH = -Math.log10(Math.max(concH, 1e-7));
        return Math.min(6.8, Math.max(1.0, pH));
      } else if (Math.abs(nBaseAdded - nAcidTotal) < 1e-6) {
        return 7.0; // Equivalence point
      } else {
        const excessOH = nBaseAdded - nAcidTotal;
        const concOH = excessOH / totalVolL;
        const pOH = -Math.log10(Math.max(concOH, 1e-7));
        const pH = 14.0 - pOH;
        return Math.min(13.0, Math.max(7.2, pH));
      }
    } else {
      // Weak acid (CH3COOH, Ka = 1.8e-5) + Strong base (NaOH)
      const Ka = 1.8e-5;
      const pKa = 4.74;

      if (v <= 0.01) {
        // Pure weak acid solution: [H+] = sqrt(Ka * C)
        const concH = Math.sqrt(Ka * Ma);
        return -Math.log10(concH);
      } else if (nBaseAdded < nAcidTotal * 0.999) {
        // Buffer region: Henderson-Hasselbalch: pH = pKa + log([A-] / [HA])
        const molA = nBaseAdded;
        const molHA = nAcidTotal - nBaseAdded;
        const pH = pKa + Math.log10(molA / molHA);
        return Math.max(2.8, Math.min(8.0, pH));
      } else if (Math.abs(nBaseAdded - nAcidTotal) < 1e-6) {
        // Equivalence point of weak acid: Hydrolysis of acetate ion CH3COO- (basic, pH ~ 8.7)
        const concSalt = nAcidTotal / totalVolL;
        const Kb = 1e-14 / Ka;
        const concOH = Math.sqrt(Kb * concSalt);
        const pOH = -Math.log10(concOH);
        return 14.0 - pOH;
      } else {
        // Excess strong base dominates pH
        const excessOH = nBaseAdded - nAcidTotal;
        const concOH = excessOH / totalVolL;
        const pOH = -Math.log10(concOH);
        return Math.min(13.0, 14.0 - pOH);
      }
    }
  };

  const currentPH = calculatePH(vAdded, acidType, acidConc, acidVol, baseConc);

  // Auto-step titration
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && vAdded < 40.0) {
      interval = setInterval(() => {
        setVAdded(prev => {
          const next = Math.min(40.0, +(prev + 0.2 * dropRate).toFixed(2));
          const newPH = calculatePH(next, acidType, acidConc, acidVol, baseConc);
          setHistory(h => [...h, { vAdded: next, pH: newPH }]);
          if (next >= 40.0) setIsRunning(false);
          return next;
        });
      }, 100);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, dropRate, acidType, acidConc, acidVol, baseConc]);

  // Reset function
  const handleReset = () => {
    setIsRunning(false);
    setVAdded(0);
    const initialPH = calculatePH(0, acidType, acidConc, acidVol, baseConc);
    setHistory([{ vAdded: 0, pH: initialPH }]);
  };

  // Add 1 drop (0.2 mL)
  const addSingleDrop = () => {
    setVAdded(prev => {
      const next = Math.min(40.0, +(prev + 0.2).toFixed(2));
      const newPH = calculatePH(next, acidType, acidConc, acidVol, baseConc);
      setHistory(h => [...h, { vAdded: next, pH: newPH }]);
      return next;
    });
  };

  // Add 1.0 mL
  const addOneMl = () => {
    setVAdded(prev => {
      const next = Math.min(40.0, +(prev + 1.0).toFixed(2));
      const newPH = calculatePH(next, acidType, acidConc, acidVol, baseConc);
      setHistory(h => [...h, { vAdded: next, pH: newPH }]);
      return next;
    });
  };

  // Indicator Liquid Color calculation
  const getSolutionColor = (pH: number, ind: 'phenolphthalein' | 'btb' | 'methylOrange') => {
    if (ind === 'phenolphthalein') {
      // Colorless (< 8.2) -> Pink / Red (> 8.2 ~ 10.0)
      if (pH < 8.2) return 'rgba(235, 245, 255, 0.4)';
      const alpha = Math.min(0.85, (pH - 8.2) / 1.8);
      return `rgba(244, 63, 94, ${alpha})`;
    } else if (ind === 'btb') {
      // Yellow (pH < 6.0) -> Green (pH 6.0 ~ 7.6) -> Blue (pH > 7.6)
      if (pH < 6.0) return 'rgba(234, 179, 8, 0.7)';
      if (pH > 7.6) return 'rgba(37, 99, 235, 0.7)';
      return 'rgba(34, 197, 94, 0.7)';
    } else {
      // Methyl Orange: Red (pH < 3.1) -> Orange -> Yellow (pH > 4.4)
      if (pH < 3.1) return 'rgba(239, 68, 68, 0.75)';
      if (pH > 4.4) return 'rgba(250, 204, 21, 0.8)';
      return 'rgba(249, 115, 22, 0.75)';
    }
  };

  // Draw Titration pH Curve on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const padding = { left: 45, right: 25, top: 25, bottom: 40 };

    const graphW = w - padding.left - padding.right;
    const graphH = h - padding.top - padding.bottom;

    ctx.clearRect(0, 0, w, h);

    // Background grid
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(padding.left, padding.top, graphW, graphH);

    // Grid lines
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;

    // Y Axis lines (pH 0, 2, 4, 6, 7, 8, 10, 12, 14)
    for (let ph = 0; ph <= 14; ph += 2) {
      const y = padding.top + graphH - (ph / 14) * graphH;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(w - padding.right, y);
      ctx.stroke();

      ctx.fillStyle = ph === 7 ? '#059669' : '#64748b';
      ctx.font = ph === 7 ? 'bold 11px sans-serif' : '10px sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${ph}`, padding.left - 8, y);
    }

    // pH 7 neutral line highlight
    const y7 = padding.top + graphH - (7 / 14) * graphH;
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(padding.left, y7);
    ctx.lineTo(w - padding.right, y7);
    ctx.stroke();
    ctx.setLineDash([]);

    // X Axis lines (Volume NaOH 0, 10, 20, 30, 40 mL)
    for (let v = 0; v <= 40; v += 10) {
      const x = padding.left + (v / 40) * graphW;
      ctx.beginPath();
      ctx.moveTo(x, padding.top);
      ctx.lineTo(x, h - padding.bottom);
      ctx.stroke();

      ctx.fillStyle = v === vEquivalence ? '#2563eb' : '#64748b';
      ctx.font = v === vEquivalence ? 'bold 11px sans-serif' : '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(`${v}`, x, h - padding.bottom + 6);
    }

    // Equivalence line marker
    const xEq = padding.left + (vEquivalence / 40) * graphW;
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.35)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(xEq, padding.top);
    ctx.lineTo(xEq, h - padding.bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    // Indicator transition range band
    if (indicator === 'phenolphthalein') {
      const yLow = padding.top + graphH - (8.2 / 14) * graphH;
      const yHigh = padding.top + graphH - (10.0 / 14) * graphH;
      ctx.fillStyle = 'rgba(244, 63, 94, 0.08)';
      ctx.fillRect(padding.left, yHigh, graphW, yLow - yHigh);
    }

    // Theoretical curve (light gray dashed)
    ctx.beginPath();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    for (let stepV = 0; stepV <= 40; stepV += 0.5) {
      const ph = calculatePH(stepV, acidType, acidConc, acidVol, baseConc);
      const px = padding.left + (stepV / 40) * graphW;
      const py = padding.top + graphH - (ph / 14) * graphH;
      if (stepV === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Actual experimental data path (Blue curve)
    if (history.length > 0) {
      ctx.beginPath();
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      history.forEach((pt, idx) => {
        const px = padding.left + (pt.vAdded / 40) * graphW;
        const py = padding.top + graphH - (pt.pH / 14) * graphH;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Current point dot
      const lastPt = history[history.length - 1];
      const curX = padding.left + (lastPt.vAdded / 40) * graphW;
      const curY = padding.top + graphH - (lastPt.pH / 14) * graphH;

      ctx.beginPath();
      ctx.arc(curX, curY, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#dc2626';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Axis Labels
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('적하한 0.1M NaOH 부피 (mL)', padding.left + graphW / 2, h - 8);

    ctx.save();
    ctx.translate(14, padding.top + graphH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('용액의 pH', 0, 0);
    ctx.restore();
  }, [history, vEquivalence, acidType, acidConc, acidVol, baseConc, indicator]);

  const isAtEquivalence = Math.abs(vAdded - vEquivalence) <= 0.3;
  const isPastEquivalence = vAdded > vEquivalence + 0.3;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      {/* Top Bar */}
      <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-emerald-50/70 via-teal-50/40 to-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-600 text-white">
              중화 적정 시뮬레이터
            </span>
            <span className="text-xs text-slate-500 font-mono">4단원 역동적인 화학 반응</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">
            산-염기 중화 적정 & 실시간 pH 곡선
          </h2>
        </div>

        {/* Current pH Display Badge */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-xs text-slate-500 block">현재 플라스크 pH</span>
            <span className="text-2xl font-black font-mono text-emerald-600">{currentPH.toFixed(2)}</span>
          </div>
          <div className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${
            currentPH < 6.8 
              ? 'bg-rose-50 border-rose-200 text-rose-700' 
              : currentPH > 7.4 
                ? 'bg-blue-50 border-blue-200 text-blue-700' 
                : 'bg-emerald-50 border-emerald-200 text-emerald-700'
          }`}>
            {currentPH < 6.8 ? '산성 (Acidic)' : currentPH > 7.4 ? '염기성 (Basic)' : '중성 (Neutral)'}
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
        {/* Left: Apparatus Apparatus & Flask Visualizer */}
        <div className="lg:col-span-5 p-5 bg-slate-50 flex flex-col justify-between items-center relative">
          <span className="text-xs font-bold text-slate-700 self-start flex items-center gap-1.5">
            <Droplets className="w-4 h-4 text-emerald-600" />
            뷰렛 및 삼각 플라스크 적정 장치
          </span>

          {/* Graphical Apparatus */}
          <div className="w-full max-w-[280px] h-[320px] relative flex flex-col items-center justify-end my-2">
            {/* Burette Tube */}
            <div className="w-10 h-44 bg-slate-100 border-2 border-slate-400 rounded-t-md relative overflow-hidden flex flex-col justify-end shadow-inner">
              {/* NaOH liquid level */}
              <div
                className="w-full bg-blue-300/60 border-t border-blue-500 transition-all duration-200"
                style={{ height: `${Math.max(5, (1 - vAdded / 50) * 100)}%` }}
              />
              {/* Burette Tick Marks */}
              <div className="absolute inset-0 flex flex-col justify-between p-1 opacity-60 text-[8px] font-mono text-slate-600 select-none pointer-events-none">
                <span>- 0</span>
                <span>- 10</span>
                <span>- 20</span>
                <span>- 30</span>
                <span>- 40</span>
                <span>- 50</span>
              </div>
            </div>

            {/* Burette Stopcock Valve */}
            <div className="w-6 h-6 bg-slate-600 rounded-sm flex items-center justify-center -mt-1 z-10 shadow">
              <div className={`w-8 h-2 bg-amber-500 rounded-full transition-transform ${isRunning ? 'rotate-90' : ''}`} />
            </div>

            {/* Burette Tip with animated dropping droplet */}
            <div className="w-2 h-6 bg-slate-300 border-x border-slate-400 relative">
              {isRunning && (
                <div className="w-2.5 h-3.5 bg-blue-400 rounded-full absolute -bottom-3 left-1/2 -translate-x-1/2 animate-bounce opacity-80" />
              )}
            </div>

            {/* Erlenmeyer Flask */}
            <div className="w-40 h-32 relative mt-3 flex items-end justify-center">
              {/* Glass Outline SVG */}
              <svg viewBox="0 0 160 130" className="w-full h-full absolute inset-0 z-10 pointer-events-none">
                <path
                  d="M 68 0 L 92 0 L 92 25 L 145 115 A 10 10 0 0 1 136 128 L 24 128 A 10 10 0 0 1 15 115 L 68 25 Z"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Liquid inside flask */}
              <div
                className="w-32 rounded-b-xl transition-all duration-300 relative overflow-hidden mb-1.5 flex items-center justify-center shadow-inner"
                style={{
                  height: `${Math.min(75, 45 + (vAdded / 40) * 30)}px`,
                  backgroundColor: getSolutionColor(currentPH, indicator)
                }}
              >
                {/* Magnetic stir swirl animation */}
                <div className="w-8 h-1.5 bg-white/80 rounded-full animate-spin opacity-70 mb-2 shadow-sm" />
              </div>
            </div>
          </div>

          {/* Live Data Badge */}
          <div className="w-full grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <span className="text-slate-500 block">적하한 NaOH 부피</span>
              <span className="text-sm font-bold text-blue-700 font-mono">{vAdded.toFixed(1)} mL / 40.0 mL</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <span className="text-slate-500 block">당량점 (Equivalence)</span>
              <span className="text-sm font-bold text-emerald-700 font-mono">{vEquivalence.toFixed(1)} mL (V_eq)</span>
            </div>
          </div>

          {/* Equivalence Notification Alert */}
          {isAtEquivalence && (
            <div className="w-full mt-2 p-2.5 rounded-lg bg-emerald-100 border border-emerald-300 text-xs text-emerald-900 font-semibold flex items-center gap-1.5 animate-pulse">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              🎉 중화점(당량점)에 도달했습니다! (H⁺ 몰수 = OH⁻ 몰수)
            </div>
          )}

          {isPastEquivalence && (
            <div className="w-full mt-2 p-2 rounded-lg bg-blue-100 border border-blue-200 text-xs text-blue-800 text-center font-medium">
              💡 염기 과다 투입 상태입니다. (pH 급상승 완만화)
            </div>
          )}
        </div>

        {/* Right: Graph & Titration Controls */}
        <div className="lg:col-span-7 p-5 flex flex-col justify-between space-y-4">
          {/* Real-time pH Canvas Graph */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-blue-600" />
                실시간 pH 적정 곡선 (Titration Curve)
              </span>
              <span className="text-xs text-slate-400 font-mono">회색 점선: 이론 곡선</span>
            </div>

            <canvas
              ref={canvasRef}
              width={480}
              height={220}
              className="w-full h-[220px] bg-slate-50 rounded-xl border border-slate-200"
            />
          </div>

          {/* Action Control Buttons */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  id="titration-play-btn"
                  onClick={() => setIsRunning(!isRunning)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all ${
                    isRunning
                      ? 'bg-amber-600 hover:bg-amber-700 text-white'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isRunning ? '적하 일시정지' : '자동 적하 시작'}
                </button>

                <button
                  id="titration-drop-btn"
                  onClick={addSingleDrop}
                  disabled={isRunning || vAdded >= 40}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 disabled:opacity-50 transition-colors"
                >
                  +1방울 (0.2mL)
                </button>

                <button
                  id="titration-1ml-btn"
                  onClick={addOneMl}
                  disabled={isRunning || vAdded >= 40}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 disabled:opacity-50 transition-colors"
                >
                  +1.0 mL
                </button>
              </div>

              <button
                id="titration-reset-btn"
                onClick={handleReset}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                실험 초기화
              </button>
            </div>

            {/* Experiment Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-200 text-xs">
              <div>
                <label className="text-slate-500 block mb-1">시료 산 용액</label>
                <select
                  value={acidType}
                  onChange={e => {
                    setAcidType(e.target.value as 'strong' | 'weak');
                    handleReset();
                  }}
                  className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs font-medium"
                >
                  <option value="strong">0.1M 염산 (HCl - 강산)</option>
                  <option value="weak">0.1M 아세트산 (CH₃COOH - 약산)</option>
                </select>
              </div>

              <div>
                <label className="text-slate-500 block mb-1">지시약 (Indicator)</label>
                <select
                  value={indicator}
                  onChange={e => setIndicator(e.target.value as any)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs font-medium"
                >
                  <option value="phenolphthalein">페놀프탈레인 (무색 → 분홍)</option>
                  <option value="btb">BTB (노랑 → 초록 → 파랑)</option>
                  <option value="methylOrange">메틸오렌지 (붉은색 → 노랑)</option>
                </select>
              </div>

              <div>
                <label className="text-slate-500 block mb-1">적하 속도 (Speed)</label>
                <select
                  value={dropRate}
                  onChange={e => setDropRate(Number(e.target.value))}
                  className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs font-medium"
                >
                  <option value={1}>표준 (1x 속도)</option>
                  <option value={2}>빠르게 (2x 속도)</option>
                  <option value={4}>초고속 (4x 속도)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Formula calculation helper card */}
          <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 text-xs text-slate-700 flex items-start gap-2">
            <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-emerald-900 block mb-0.5">중화 반응 양적 관계 공식:</span>
              <code className="font-mono font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-emerald-200 inline-block mr-2">
                n₁ · M₁ · V₁ = n₂ · M₂ · V₂
              </code>
              <span>
                (1 × 0.1M × 20mL = 1 × 0.1M × <strong className="text-emerald-700">20mL</strong>)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
