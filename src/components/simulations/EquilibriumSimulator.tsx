import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Thermometer, Gauge, Plus, ArrowRight, Info, Zap } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  type: 'N2' | 'H2' | 'NH3';
  color: string;
  radius: number;
}

export const EquilibriumSimulator: React.FC = () => {
  // Reaction: N2 + 3H2 <=> 2NH3 + 92 kJ (Exothermic, Delta H < 0)
  // Reaction 2: 2NO2 (Brown) <=> N2O4 (Colorless) + 57 kJ
  const [reactionType, setReactionType] = useState<'haber' | 'no2'>('haber');
  const [temperature, setTemperature] = useState<number>(300); // Kelvin (200K ~ 600K)
  const [volumePercent, setVolumePercent] = useState<number>(100); // 50% ~ 150%
  const [isRunning, setIsRunning] = useState<boolean>(true);

  // Equilibrium concentrations
  const [n2Count, setN2Count] = useState<number>(12);
  const [h2Count, setH2Count] = useState<number>(36);
  const [nh3Count, setNh3Count] = useState<number>(24);

  // Shift announcement
  const [lastAction, setLastAction] = useState<string>('동적 평형 상태 (정반응 속도 = 역반응 속도)');
  const [shiftDirection, setShiftDirection] = useState<'right' | 'left' | 'none'>('none');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  // Initialize particles
  const initParticles = () => {
    const particles: Particle[] = [];
    const width = 440 * (volumePercent / 100);
    const height = 260;

    // N2 (Blue, 2-atom size)
    for (let i = 0; i < n2Count; i++) {
      particles.push({
        x: Math.random() * (width - 40) + 20,
        y: Math.random() * (height - 40) + 20,
        vx: (Math.random() - 0.5) * 2 * (temperature / 300),
        vy: (Math.random() - 0.5) * 2 * (temperature / 300),
        type: 'N2',
        color: '#3b82f6',
        radius: 8
      });
    }

    // H2 (Green, small)
    for (let i = 0; i < h2Count; i++) {
      particles.push({
        x: Math.random() * (width - 40) + 20,
        y: Math.random() * (height - 40) + 20,
        vx: (Math.random() - 0.5) * 3 * (temperature / 300),
        vy: (Math.random() - 0.5) * 3 * (temperature / 300),
        type: 'H2',
        color: '#10b981',
        radius: 5
      });
    }

    // NH3 (Purple, large)
    for (let i = 0; i < nh3Count; i++) {
      particles.push({
        x: Math.random() * (width - 40) + 20,
        y: Math.random() * (height - 40) + 20,
        vx: (Math.random() - 0.5) * 2 * (temperature / 300),
        vy: (Math.random() - 0.5) * 2 * (temperature / 300),
        type: 'NH3',
        color: '#8b5cf6',
        radius: 11
      });
    }

    particlesRef.current = particles;
  };

  useEffect(() => {
    initParticles();
  }, [reactionType]);

  // Adjust Temperature effect (Le Chatelier)
  const handleTempChange = (newTemp: number) => {
    const prevTemp = temperature;
    setTemperature(newTemp);

    if (newTemp > prevTemp) {
      // Heating exothermic reaction shifts LEFT (absorb heat)
      setShiftDirection('left');
      setLastAction('🔥 온도 상승: 발열 반응이므로 열을 흡수하는 [역반응] 쪽으로 평형 이동!');
      setN2Count(prev => prev + 2);
      setH2Count(prev => prev + 6);
      setNh3Count(prev => Math.max(2, prev - 4));
    } else {
      // Cooling shifts RIGHT (release heat)
      setShiftDirection('right');
      setLastAction('❄️ 온도 하강: 열을 방출하는 [정반응] 쪽으로 평형 이동하여 NH₃ 수득률 증가!');
      setN2Count(prev => Math.max(2, prev - 2));
      setH2Count(prev => Math.max(6, prev - 6));
      setNh3Count(prev => prev + 4);
    }
  };

  // Adjust Volume/Pressure effect (Le Chatelier)
  const handleVolumeChange = (newVol: number) => {
    const prevVol = volumePercent;
    setVolumePercent(newVol);

    if (newVol < prevVol) {
      // Volume decrease = Pressure increase -> Shift to fewer moles of gas (Right: 4 mol -> 2 mol)
      setShiftDirection('right');
      setLastAction('📉 부피 감소(압력 증가): 기체 분자 수가 감소하는 [정반응] 쪽으로 평형 이동!');
      setN2Count(prev => Math.max(2, prev - 2));
      setH2Count(prev => Math.max(6, prev - 6));
      setNh3Count(prev => prev + 4);
    } else {
      // Volume increase = Pressure decrease -> Shift to more moles of gas (Left: 4 mol)
      setShiftDirection('left');
      setLastAction('📈 부피 증가(압력 감소): 기체 분자 수가 증가하는 [역반응] 쪽으로 평형 이동!');
      setN2Count(prev => prev + 2);
      setH2Count(prev => prev + 6);
      setNh3Count(prev => Math.max(2, prev - 4));
    }
  };

  // Add Reactant (N2)
  const addReactant = () => {
    setN2Count(prev => prev + 6);
    setShiftDirection('right');
    setLastAction('🧪 반응물(N₂) 투입: 증가한 농도를 줄이기 위해 [정반응] 쪽으로 평형 이동!');
    setTimeout(() => {
      setNh3Count(prev => prev + 4);
      setH2Count(prev => Math.max(4, prev - 6));
    }, 600);
  };

  // Remove Product (NH3 condensation)
  const removeProduct = () => {
    setNh3Count(prev => Math.max(2, prev - 10));
    setShiftDirection('right');
    setLastAction('💧 생성물(NH₃) 냉각 제거: 부족해진 생성물을 채우기 위해 [정반응] 촉진!');
    setTimeout(() => {
      setN2Count(prev => Math.max(2, prev - 2));
      setH2Count(prev => Math.max(4, prev - 6));
      setNh3Count(prev => prev + 4);
    }, 600);
  };

  // Particle Canvas Physics loop
  useEffect(() => {
    let animId: number;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const totalW = canvas.width;
      const totalH = canvas.height;
      const activeW = totalW * (volumePercent / 150);

      ctx.clearRect(0, 0, totalW, totalH);

      // Gas Container Background
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, activeW, totalH);

      // Empty space beyond piston
      if (activeW < totalW) {
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(activeW, 0, totalW - activeW, totalH);

        // Piston Head
        ctx.fillStyle = '#64748b';
        ctx.fillRect(activeW - 12, 0, 12, totalH);

        // Piston Rod
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(activeW, totalH / 2 - 15, totalW - activeW, 30);
      }

      // Gas temperature glow
      const tempAlpha = Math.min(0.25, (temperature - 200) / 1000);
      ctx.fillStyle = `rgba(239, 68, 68, ${tempAlpha})`;
      ctx.fillRect(0, 0, activeW, totalH);

      // Update & Draw particles
      const speedFactor = temperature / 300;
      const particles = particlesRef.current;

      particles.forEach((p) => {
        if (isRunning) {
          p.x += p.vx * speedFactor;
          p.y += p.vy * speedFactor;

          // Bounce off container walls
          if (p.x - p.radius < 0) {
            p.x = p.radius;
            p.vx *= -1;
          } else if (p.x + p.radius > activeW - (activeW < totalW ? 12 : 0)) {
            p.x = activeW - (activeW < totalW ? 12 : 0) - p.radius;
            p.vx *= -1;
          }

          if (p.y - p.radius < 0) {
            p.y = p.radius;
            p.vy *= -1;
          } else if (p.y + p.radius > totalH) {
            p.y = totalH - p.radius;
            p.vy *= -1;
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 8px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.type, p.x, p.y);
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isRunning, temperature, volumePercent]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      {/* Top Header */}
      <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-amber-50/70 via-orange-50/40 to-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-600 text-white">
              동적 평형 시뮬레이터
            </span>
            <span className="text-xs text-slate-500 font-mono">4단원 역동적인 화학 반응</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">
            화학 평형 & 르샤틀리에 원리 (Le Chatelier)
          </h2>
        </div>

        {/* Reaction Equation Pill */}
        <div className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-mono font-bold flex items-center gap-2 shadow-sm">
          <span className="text-blue-400">N₂(g)</span> + <span className="text-emerald-400">3H₂(g)</span>
          <span className="text-amber-400">⇌</span>
          <span className="text-purple-400">2NH₃(g)</span> + <span className="text-rose-400">92 kJ</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
        {/* Left: Interactive Particle Simulation Canvas */}
        <div className="lg:col-span-7 p-5 bg-slate-50 flex flex-col justify-between items-center relative">
          <div className="w-full flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-600" />
              밀폐 반응 용기 속 분자 충돌 시뮬레이션
            </span>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"/> N₂ ({n2Count})</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"/> H₂ ({h2Count})</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block"/> NH₃ ({nh3Count})</span>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            width={480}
            height={260}
            className="w-full h-[260px] rounded-xl border border-slate-700 shadow-inner"
          />

          {/* Real-time Le Chatelier Banner */}
          <div className={`w-full mt-3 p-3 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all ${
            shiftDirection === 'right'
              ? 'bg-purple-50 border-purple-200 text-purple-900'
              : shiftDirection === 'left'
                ? 'bg-blue-50 border-blue-200 text-blue-900'
                : 'bg-white border-slate-200 text-slate-700'
          }`}>
            <Info className="w-4 h-4 shrink-0 text-amber-600" />
            <span className="font-semibold">{lastAction}</span>
          </div>
        </div>

        {/* Right: Controls & Parameters */}
        <div className="lg:col-span-5 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
              평형 방해 요인 조작 (르샤틀리에 테스트)
            </span>

            {/* Temperature Slider */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-600 flex items-center gap-1 font-semibold">
                  <Thermometer className="w-3.5 h-3.5 text-rose-500" />
                  온도 (Temperature)
                </span>
                <span className="font-bold text-rose-600 font-mono">{temperature} K ({temperature - 273}℃)</span>
              </div>
              <input
                id="eq-temp-slider"
                type="range"
                min={200}
                max={600}
                step={25}
                value={temperature}
                onChange={e => handleTempChange(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>냉각 (200K)</span>
                <span>가열 (600K)</span>
              </div>
            </div>

            {/* Volume/Pressure Slider */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-600 flex items-center gap-1 font-semibold">
                  <Gauge className="w-3.5 h-3.5 text-blue-500" />
                  용기 부피 및 압력 (Volume / Pressure)
                </span>
                <span className="font-bold text-blue-600 font-mono">부피 {volumePercent}% (압력 {(150/volumePercent).toFixed(1)} atm)</span>
              </div>
              <input
                id="eq-vol-slider"
                type="range"
                min={60}
                max={150}
                step={10}
                value={volumePercent}
                onChange={e => handleVolumeChange(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>압축/고압 (60%)</span>
                <span>팽창/저압 (150%)</span>
              </div>
            </div>

            {/* Concentration perturbation buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                id="eq-add-n2-btn"
                onClick={addReactant}
                className="p-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                반응물 [N₂] 추가 투입
              </button>
              <button
                id="eq-remove-nh3-btn"
                onClick={removeProduct}
                className="p-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                생성물 [NH₃] 응축 분리
              </button>
            </div>
          </div>

          {/* Exam core card */}
          <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs text-slate-700">
            <span className="font-bold text-amber-900 block mb-1">💡 르샤틀리에의 원리 핵심 요약:</span>
            <ul className="space-y-0.5 list-disc list-inside text-slate-600">
              <li>온도 상승 → 흡열 방향(역반응)으로 이동</li>
              <li>압력 증가(부피 감소) → 기체 분자 수 감소 방향(정반응)으로 이동</li>
              <li>반응물 추가 → 반응물 소비 방향(정반응)으로 이동</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
