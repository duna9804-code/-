import React, { useState } from 'react';
import { 
  Atom, 
  FlaskConical, 
  Flame, 
  Scale, 
  Zap, 
  RotateCw, 
  Info,
  Droplets,
  Gauge
} from 'lucide-react';

interface QnaVisualWidgetProps {
  type?: 'vsepr' | 'titration' | 'equilibrium' | 'molarity' | 'redox';
  customTitle?: string;
  customDescription?: string;
}

export function QnaVisualWidget({ 
  type = 'vsepr', 
  customTitle, 
  customDescription 
}: QnaVisualWidgetProps) {
  const [activeTab, setActiveTab] = useState<'vsepr' | 'titration' | 'equilibrium' | 'molarity' | 'redox'>(type);

  // VSEPR State
  const [selectedMolecule, setSelectedMolecule] = useState<'CH4' | 'NH3' | 'H2O' | 'CO2' | 'BF3'>('NH3');
  const [rotationAngle, setRotationAngle] = useState<number>(20);

  // Titration State
  const [addedBaseVolume, setAddedBaseVolume] = useState<number>(25); // 0 to 50 mL
  const [selectedIndicator, setSelectedIndicator] = useState<'pp' | 'btb' | 'mo'>('pp');

  // Equilibrium State
  const [pressureLevel, setPressureLevel] = useState<number>(50); // 0 to 100
  const [tempLevel, setTempLevel] = useState<number>(30); // 0 to 100

  // Molarity State
  const [initialM, setInitialM] = useState<number>(1.0); // M
  const [initialV, setInitialV] = useState<number>(50); // mL
  const [addedWater, setAddedWater] = useState<number>(150); // mL

  // Redox State
  const [anodeMetal, setAnodeMetal] = useState<'Zn' | 'Fe'>('Zn');
  const [cathodeMetal, setCathodeMetal] = useState<'Cu' | 'Ag'>('Cu');

  // Molecule data for VSEPR
  const moleculeData: Record<string, {
    name: string;
    shape: string;
    sn: number;
    bonding: number;
    lone: number;
    angle: string;
    polarity: string;
    dipole: string;
  }> = {
    CH4: { name: '메테인 (CH₄)', shape: '정사면체 (Tetrahedral)', sn: 4, bonding: 4, lone: 0, angle: '109.5°', polarity: '무극성 분자 (μ = 0)', dipole: '대칭 상쇄' },
    NH3: { name: '암모니아 (NH₃)', shape: '삼각뿔형 (Trigonal Pyramidal)', sn: 4, bonding: 3, lone: 1, angle: '107.0°', polarity: '극성 분자 (μ > 0)', dipole: '비대칭 (N 방향)' },
    H2O: { name: '물 (H₂O)', shape: '굽은형 (Bent)', sn: 4, bonding: 2, lone: 2, angle: '104.5°', polarity: '강한 극성 분자 (μ >> 0)', dipole: '비대칭 (O 방향)' },
    CO2: { name: '이산화 탄소 (CO₂)', shape: '직선형 (Linear)', sn: 2, bonding: 2, lone: 0, angle: '180.0°', polarity: '무극성 분자 (μ = 0)', dipole: '대칭 상쇄' },
    BF3: { name: '삼플루오린화 붕소 (BF₃)', shape: '평면 삼각형 (Trigonal Planar)', sn: 3, bonding: 3, lone: 0, angle: '120.0°', polarity: '무극성 분자 (μ = 0)', dipole: '대칭 상쇄' }
  };

  // Titration calculations
  const totalVolume = 50 + addedBaseVolume;
  // 0.1M HCl 50mL (0.005 mol H+) vs 0.1M NaOH addedBaseVolume mL
  const molH = 0.005;
  const molOH = (0.1 * addedBaseVolume) / 1000;
  let calcPH = 7;
  if (molH > molOH) {
    const remH = (molH - molOH) / (totalVolume / 1000);
    calcPH = Math.max(1, Math.min(6.8, -Math.log10(remH)));
  } else if (molOH > molH) {
    const remOH = (molOH - molH) / (totalVolume / 1000);
    const pOH = -Math.log10(remOH);
    calcPH = Math.max(7.2, Math.min(13, 14 - pOH));
  } else {
    calcPH = 7.0;
  }

  // Indicator color
  let liquidColor = 'bg-rose-100/50';
  let indicatorName = '페놀프탈레인';
  if (selectedIndicator === 'pp') {
    indicatorName = '페놀프탈레인 (pH 8.2~10.0)';
    liquidColor = calcPH < 8.2 ? 'bg-slate-100/70 border-slate-300' : calcPH < 10.0 ? 'bg-pink-300/80 border-pink-400' : 'bg-rose-500/90 border-rose-600';
  } else if (selectedIndicator === 'btb') {
    indicatorName = 'BTB 용액 (pH 6.0~7.6)';
    liquidColor = calcPH < 6.0 ? 'bg-amber-300/80 border-amber-400' : calcPH <= 7.6 ? 'bg-emerald-400/80 border-emerald-500' : 'bg-blue-500/80 border-blue-600';
  } else {
    indicatorName = '메틸 오렌지 (pH 3.1~4.4)';
    liquidColor = calcPH < 3.1 ? 'bg-red-500/80 border-red-600' : calcPH <= 4.4 ? 'bg-orange-400/80 border-orange-500' : 'bg-yellow-300/80 border-yellow-400';
  }

  // Molarity calculation: M1*V1 = M2*V2 -> M2 = (M1*V1)/(V1+addedWater)
  const finalVolume = initialV + addedWater;
  const finalM = (initialM * initialV) / finalVolume;

  // Redox calculation
  const anodeE0 = anodeMetal === 'Zn' ? -0.76 : -0.44;
  const cathodeE0 = cathodeMetal === 'Cu' ? 0.34 : 0.80;
  const cellVoltage = cathodeE0 - anodeE0;

  return (
    <div className="bg-slate-900 text-white rounded-xl border border-slate-700/80 overflow-hidden shadow-xl">
      {/* Top Selector Bar */}
      <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400">인터랙티브 화학 시뮬레이터</span>
        </div>
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg text-xs">
          <button
            onClick={() => setActiveTab('vsepr')}
            className={`px-2.5 py-1 rounded font-medium transition-all ${activeTab === 'vsepr' ? 'bg-teal-500 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
          >
            VSEPR 입체구조
          </button>
          <button
            onClick={() => setActiveTab('titration')}
            className={`px-2.5 py-1 rounded font-medium transition-all ${activeTab === 'titration' ? 'bg-teal-500 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
          >
            중화적정 pH곡선
          </button>
          <button
            onClick={() => setActiveTab('equilibrium')}
            className={`px-2.5 py-1 rounded font-medium transition-all ${activeTab === 'equilibrium' ? 'bg-teal-500 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
          >
            르샤틀리에 평형
          </button>
          <button
            onClick={() => setActiveTab('molarity')}
            className={`px-2.5 py-1 rounded font-medium transition-all ${activeTab === 'molarity' ? 'bg-teal-500 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
          >
            몰농도 희석기
          </button>
          <button
            onClick={() => setActiveTab('redox')}
            className={`px-2.5 py-1 rounded font-medium transition-all ${activeTab === 'redox' ? 'bg-teal-500 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
          >
            화학전지 & 산화환원
          </button>
        </div>
      </div>

      {/* Main Simulation Viewport */}
      <div className="p-4 sm:p-5">
        {/* VSEPR VISUALIZER */}
        {activeTab === 'vsepr' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Atom className="w-5 h-5 text-teal-400" />
                  <span>VSEPR 분자 구조 & 결합각 반발 시뮬레이터</span>
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  비공유 전자쌍의 반발력과 결합각(109.5° → 107° → 104.5°) 변화를 3D로 비교하세요.
                </p>
              </div>
              {/* Molecule Selector */}
              <div className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-lg border border-slate-700">
                {(['CH4', 'NH3', 'H2O', 'CO2', 'BF3'] as const).map((mol) => (
                  <button
                    key={mol}
                    onClick={() => setSelectedMolecule(mol)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                      selectedMolecule === mol 
                        ? 'bg-teal-500 text-white shadow' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    {mol}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive 3D Canvas Mock & Repulsion Visualizer */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-7 bg-slate-950 rounded-xl p-4 border border-slate-800 relative h-64 flex flex-col items-center justify-center overflow-hidden">
                {/* 3D Grid BG */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* Central Molecular Visual Representation */}
                <div 
                  className="relative z-10 flex flex-col items-center justify-center transition-transform duration-500 ease-out"
                  style={{ transform: `rotate(${rotationAngle}deg)` }}
                >
                  {/* Central Atom */}
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-teal-600 to-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center shadow-lg shadow-teal-500/30 border-2 border-white/40">
                    {selectedMolecule === 'CH4' || selectedMolecule === 'CO2' ? 'C' : selectedMolecule === 'NH3' ? 'N' : selectedMolecule === 'H2O' ? 'O' : 'B'}
                  </div>

                  {/* Lone Pairs Visual Indicator */}
                  {moleculeData[selectedMolecule].lone > 0 && (
                    <div className="absolute -top-10 flex items-center gap-3">
                      {Array.from({ length: moleculeData[selectedMolecule].lone }).map((_, idx) => (
                        <div key={idx} className="flex flex-col items-center animate-pulse">
                          <div className="w-6 h-8 rounded-full border border-dashed border-amber-400/80 bg-amber-400/20 flex flex-col items-center justify-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shadow-sm" />
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shadow-sm" />
                          </div>
                          <span className="text-[9px] font-bold text-amber-300">비공유 쌍</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Outer Atoms */}
                  <div className="flex items-center justify-around w-48 mt-8">
                    {Array.from({ length: moleculeData[selectedMolecule].bonding }).map((_, idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <div className="w-0.5 h-6 bg-slate-400" />
                        <div className="w-8 h-8 rounded-full bg-slate-300 text-slate-900 font-bold text-xs flex items-center justify-center shadow">
                          {selectedMolecule === 'CO2' ? 'O' : selectedMolecule === 'BF3' ? 'F' : 'H'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Controls overlay */}
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-xs text-slate-400 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="font-semibold text-teal-300">입체수 (SN): {moleculeData[selectedMolecule].sn}</span>
                  <div className="flex items-center gap-2">
                    <span>회전 조작:</span>
                    <button 
                      onClick={() => setRotationAngle(r => r + 45)}
                      className="p-1 hover:text-white bg-slate-800 rounded border border-slate-700 flex items-center gap-1"
                    >
                      <RotateCw className="w-3 h-3" />
                      <span>45° 회전</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Data and Parameter Panel */}
              <div className="md:col-span-5 space-y-2.5 text-xs bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
                <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                  <span className="text-slate-400">분자명 및 화학식</span>
                  <span className="font-bold text-white text-sm">{moleculeData[selectedMolecule].name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">분자 기하 구조</span>
                  <span className="font-bold text-teal-400">{moleculeData[selectedMolecule].shape}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">공유 / 비공유 전자쌍</span>
                  <span className="font-semibold text-slate-200">
                    공유 {moleculeData[selectedMolecule].bonding}쌍 / 비공유 <strong className="text-amber-400">{moleculeData[selectedMolecule].lone}쌍</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between bg-teal-950/60 px-2.5 py-1.5 rounded-lg border border-teal-800/60">
                  <span className="text-teal-300 font-medium">측정 결합각</span>
                  <span className="font-black text-teal-300 text-sm">{moleculeData[selectedMolecule].angle}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">분자 극성 유무</span>
                  <span className="font-bold text-amber-300">{moleculeData[selectedMolecule].polarity}</span>
                </div>
                <p className="text-[11px] text-slate-400 bg-slate-900/80 p-2.5 rounded-lg border border-slate-700/80 leading-relaxed">
                  💡 <strong>VSEPR 반발력 규칙</strong>: 비공유 전자쌍은 1개 원자핵에만 붙어 있어 부피가 큽니다. 비공유 전자쌍이 많을수록 결합각이 좁아집니다 (CH₄ 109.5° → NH₃ 107° → H₂O 104.5°).
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TITRATION VISUALIZER */}
        {activeTab === 'titration' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-rose-400" />
                  <span>중화 적정 & 실시간 pH 변색 시뮬레이터</span>
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  0.1M HCl 50 mL에 0.1M NaOH를 적하하며 당량점(25℃ pH=7) 부근의 급격한 pH 점프를 관찰하세요.
                </p>
              </div>
              {/* Indicator Picker */}
              <div className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-lg border border-slate-700 text-xs">
                <button
                  onClick={() => setSelectedIndicator('pp')}
                  className={`px-2 py-1 rounded font-medium ${selectedIndicator === 'pp' ? 'bg-pink-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  페놀프탈레인
                </button>
                <button
                  onClick={() => setSelectedIndicator('btb')}
                  className={`px-2 py-1 rounded font-medium ${selectedIndicator === 'btb' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  BTB 용액
                </button>
                <button
                  onClick={() => setSelectedIndicator('mo')}
                  className={`px-2 py-1 rounded font-medium ${selectedIndicator === 'mo' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  메틸 오렌지
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Beaker / Flask Visualizer */}
              <div className="md:col-span-6 bg-slate-950 rounded-xl p-4 border border-slate-800 flex flex-col items-center justify-center relative h-64">
                {/* Buret Dropper Top */}
                <div className="flex flex-col items-center mb-2">
                  <div className="w-3 h-12 bg-slate-300 rounded-t border border-slate-400 flex items-end justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-300 animate-ping mb-1" />
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono mt-0.5">0.1M NaOH 적하 중 ({addedBaseVolume} mL)</span>
                </div>

                {/* Erlenmeyer Flask */}
                <div className="w-36 h-36 relative flex flex-col items-center justify-end">
                  {/* Flask Neck */}
                  <div className="w-8 h-8 border-x-2 border-t-2 border-slate-400 rounded-t" />
                  {/* Flask Body with liquid */}
                  <div className={`w-32 h-24 border-2 border-slate-400 rounded-b-2xl transition-all duration-300 flex items-center justify-center relative overflow-hidden shadow-inner ${liquidColor}`}>
                    <div className="absolute inset-x-0 bottom-0 top-6 bg-white/10" />
                    <div className="z-10 text-center text-slate-900 font-black">
                      <span className="text-xl">pH {calcPH.toFixed(2)}</span>
                      <p className="text-[10px] uppercase font-bold tracking-tight">
                        {calcPH < 7 ? '산성 (Acidic)' : calcPH === 7 ? '중성 (Neutral)' : '염기성 (Basic)'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-2 text-[10px] text-slate-400 font-mono">
                  지시약: {indicatorName}
                </div>
              </div>

              {/* Controls and Curve Info */}
              <div className="md:col-span-6 space-y-3 bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 text-xs">
                <div>
                  <div className="flex items-center justify-between font-semibold mb-1">
                    <span className="text-slate-300">NaOH 표준 용액 적하량 (0~50 mL)</span>
                    <span className="text-rose-400 font-bold text-sm">{addedBaseVolume} mL</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    step="0.5"
                    value={addedBaseVolume}
                    onChange={(e) => setAddedBaseVolume(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>0 mL (순수 산성)</span>
                    <span className="text-teal-400 font-bold">50 mL (완전 당량점)</span>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-400">초기 HCl 몰수:</span>
                    <span className="font-mono text-slate-200">0.0050 mol</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">적하된 NaOH 몰수:</span>
                    <span className="font-mono text-rose-300">{molOH.toFixed(4)} mol</span>
                  </div>
                  <div className="flex justify-between bg-slate-900/90 p-2 rounded border border-slate-700">
                    <span className="text-teal-300 font-bold">당량점 도달률:</span>
                    <span className="font-bold text-teal-400">{((addedBaseVolume / 50) * 100).toFixed(0)}%</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-900/80 p-2.5 rounded-lg border border-slate-700/80">
                  💡 <strong>적정 핵심</strong>: 당량점(50 mL) 부근에서는 극소량의 염기만 추가되어도 수소 이온 농도가 급감하여 pH가 수직 상승(pH jump)합니다.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* LE CHATELIER EQUILIBRIUM VISUALIZER */}
        {activeTab === 'equilibrium' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-400" />
                  <span>르샤틀리에 화학 평형 이동 & 기체 탱크 시뮬레이터</span>
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  반응식: 2NO₂(g, 적갈색) ⇄ N₂O₄(g, 무색) + 열 (발열 반응)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Gas Cylinder Viewport */}
              <div className="md:col-span-6 bg-slate-950 rounded-xl p-4 border border-slate-800 flex flex-col items-center justify-center relative h-64 overflow-hidden">
                {/* Cylinder Container */}
                <div className="w-48 h-48 border-2 border-slate-500 rounded-xl relative flex flex-col justify-end p-2 overflow-hidden bg-slate-900">
                  {/* Piston Header */}
                  <div 
                    className="absolute inset-x-0 bg-slate-400 h-4 border-b-2 border-slate-600 transition-all duration-300 shadow"
                    style={{ top: `${(100 - pressureLevel) * 0.4}%` }}
                  >
                    <div className="w-4 h-10 bg-slate-500 mx-auto -mt-10 border border-slate-400" />
                  </div>

                  {/* Gas color blend based on equilibrium */}
                  <div 
                    className="w-full h-full rounded transition-all duration-500 flex flex-col items-center justify-center text-center"
                    style={{
                      backgroundColor: `rgba(180, 83, 9, ${0.15 + (tempLevel * 0.007) - (pressureLevel * 0.004)})`
                    }}
                  >
                    <span className="text-xs font-bold text-amber-200">기체 평형 상태</span>
                    <span className="text-[10px] text-slate-300 font-mono mt-1">
                      [NO₂ 적갈색] vs [N₂O₄ 무색]
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-2 text-[10px] text-slate-400">
                  온도: {tempLevel}°C | 피스톤 압력: {pressureLevel} kPa
                </div>
              </div>

              {/* Sliders */}
              <div className="md:col-span-6 space-y-3 bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 text-xs">
                <div>
                  <div className="flex items-center justify-between font-semibold mb-1">
                    <span className="text-slate-300">피스톤 압력 조절 (부피 변화)</span>
                    <span className="text-amber-400 font-bold">{pressureLevel} kPa</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={pressureLevel}
                    onChange={(e) => setPressureLevel(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                  <span className="text-[10px] text-slate-400">압력 증가 시: 기체 몰수 감소 방향(정반응, N₂O₄ 생성)으로 평형 이동</span>
                </div>

                <div>
                  <div className="flex items-center justify-between font-semibold mb-1">
                    <span className="text-slate-300">반응기 온도 조절</span>
                    <span className="text-rose-400 font-bold">{tempLevel} °C</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="80"
                    value={tempLevel}
                    onChange={(e) => setTempLevel(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500"
                  />
                  <span className="text-[10px] text-slate-400">온도 상승 시: 흡열 방향(역반응, NO₂ 생성)으로 이동하여 색이 진해짐</span>
                </div>

                <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-700">
                  <span className="font-bold text-teal-400 block mb-1">현재 평형 이동 예측:</span>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {pressureLevel > 60 && tempLevel < 35 
                      ? '➡️ 정반응 우세: N₂O₄(무색) 분자가 많아져 기체 색이 옅어집니다.'
                      : tempLevel > 50 
                      ? '⬅️ 역반응 우세: 발열 반응이므로 온도를 올리면 흡열인 역반응이 진행되어 NO₂(적갈색)가 증가합니다.'
                      : '⚖️ 동적 평형 상태: 정반응 속도와 역반응 속도가 같은 상태를 유지합니다.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MOLARITY DILUTION CALCULATOR */}
        {activeTab === 'molarity' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-400" />
                <span>몰 농도(M) & 용액 희석(M₁V₁ = M₂V₂) 계산 시뮬레이터</span>
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                용질의 몰수가 보존되므로 물을 추가하면 용액의 부피가 커지는 만큼 몰 농도는 반비례하여 감소합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-2 text-xs">
                <span className="font-bold text-blue-400 block">1. 초기 원액 조건 (M₁, V₁)</span>
                <div>
                  <span className="text-slate-400">초기 농도 (M₁): <strong>{initialM.toFixed(1)} M</strong></span>
                  <input
                    type="range"
                    min="0.1"
                    max="3.0"
                    step="0.1"
                    value={initialM}
                    onChange={(e) => setInitialM(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500 mt-1"
                  />
                </div>
                <div>
                  <span className="text-slate-400">초기 부피 (V₁): <strong>{initialV} mL</strong></span>
                  <input
                    type="range"
                    min="10"
                    max="200"
                    step="10"
                    value={initialV}
                    onChange={(e) => setInitialV(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500 mt-1"
                  />
                </div>
                <div className="bg-slate-900 p-2 rounded font-mono text-slate-300 text-[11px]">
                  용질 몰수 (n) = {((initialM * initialV) / 1000).toFixed(4)} mol
                </div>
              </div>

              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-2 text-xs">
                <span className="font-bold text-teal-400 block">2. 증류수 첨가 (물 추가)</span>
                <div>
                  <span className="text-slate-400">추가한 물의 양: <strong>+{addedWater} mL</strong></span>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    step="10"
                    value={addedWater}
                    onChange={(e) => setAddedWater(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-500 mt-1"
                  />
                </div>
                <div className="bg-slate-900 p-2.5 rounded text-[11px] text-slate-300 space-y-1">
                  <div>전체 혼합 부피 (V₂): <strong>{finalVolume} mL ({ (finalVolume/1000).toFixed(3) } L)</strong></div>
                  <div>용질의 양(mol): <strong className="text-emerald-400">불변(보존)</strong></div>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-teal-800/80 flex flex-col justify-between text-xs">
                <div>
                  <span className="text-teal-400 font-bold block text-sm">3. 최종 희석 농도 (M₂)</span>
                  <div className="mt-3 text-center bg-teal-950/60 p-3 rounded-lg border border-teal-700/60">
                    <span className="text-3xl font-black text-white">{finalM.toFixed(3)}</span>
                    <span className="text-teal-300 font-bold ml-1">M (mol/L)</span>
                  </div>
                </div>
                <div className="text-[11px] text-slate-400 mt-3 font-mono bg-slate-900 p-2 rounded">
                  M₂ = ({initialM} × {initialV}) ÷ {finalVolume} = {finalM.toFixed(3)} M
                </div>
              </div>
            </div>
          </div>
        )}

        {/* REDOX AND GALVANIC CELL */}
        {activeTab === 'redox' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <span>화학 전지(다니엘 전지) & 산화·환원 기전력 시뮬레이터</span>
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                (-)극에서는 산화 반응(전자 방출), (+)극에서는 환원 반응(전자 수용)이 일어나며 기전력 E° = E°(+) - E°(-) 가 발생합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-2">
                <span className="font-bold text-rose-400">(-)극 산화 전극 (Anode)</span>
                <div className="flex gap-2">
                  {(['Zn', 'Fe'] as const).map((metal) => (
                    <button
                      key={metal}
                      onClick={() => setAnodeMetal(metal)}
                      className={`flex-1 py-1.5 rounded font-bold ${anodeMetal === metal ? 'bg-rose-600 text-white' : 'bg-slate-700 text-slate-300'}`}
                    >
                      {metal} 전극
                    </button>
                  ))}
                </div>
                <div className="bg-slate-900 p-2.5 rounded font-mono text-slate-300 text-[11px]">
                  {anodeMetal}(s) → {anodeMetal}²⁺(aq) + 2e⁻<br />
                  표준 전위 E° = {anodeE0} V
                </div>
              </div>

              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 space-y-2">
                <span className="font-bold text-blue-400">(+)극 환원 전극 (Cathode)</span>
                <div className="flex gap-2">
                  {(['Cu', 'Ag'] as const).map((metal) => (
                    <button
                      key={metal}
                      onClick={() => setCathodeMetal(metal)}
                      className={`flex-1 py-1.5 rounded font-bold ${cathodeMetal === metal ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300'}`}
                    >
                      {metal} 전극
                    </button>
                  ))}
                </div>
                <div className="bg-slate-900 p-2.5 rounded font-mono text-slate-300 text-[11px]">
                  {cathodeMetal === 'Cu' ? 'Cu²⁺(aq) + 2e⁻ → Cu(s)' : 'Ag⁺(aq) + e⁻ → Ag(s)'}<br />
                  표준 전위 E° = +{cathodeE0} V
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/80 flex flex-col justify-between">
                <div>
                  <span className="text-amber-400 font-bold text-sm">측정 전지 전압 (기전력 E_cell)</span>
                  <div className="mt-2 text-center bg-amber-950/60 p-3 rounded-lg border border-amber-600/60">
                    <span className="text-3xl font-black text-white">+{cellVoltage.toFixed(2)}</span>
                    <span className="text-amber-300 font-bold ml-1">V (볼트)</span>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 text-center mt-2">
                  염다리(KNO₃)를 통해 전하 균형이 유지됩니다.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
