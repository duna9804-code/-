import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Layers, 
  RotateCw, 
  Info, 
  CheckCircle2, 
  Atom, 
  Zap, 
  Activity 
} from 'lucide-react';

interface ElementOrbitalData {
  atomicNumber: number;
  symbol: string;
  name: string;
  electronConfig: string; // e.g. 1s² 2s² 2p⁴
  valenceElectrons: number;
  electrons: {
    '1s': number;
    '2s': number;
    '2px': number;
    '2py': number;
    '2pz': number;
    '3s': number;
    '3px': number;
    '3py': number;
    '3pz': number;
    '4s': number;
  };
  group: string;
  period: number;
}

const ELEMENTS_DATA: ElementOrbitalData[] = [
  { atomicNumber: 1, symbol: 'H', name: '수소 (Hydrogen)', electronConfig: '1s¹', valenceElectrons: 1, group: '1족', period: 1, electrons: { '1s': 1, '2s': 0, '2px': 0, '2py': 0, '2pz': 0, '3s': 0, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 2, symbol: 'He', name: '헬륨 (Helium)', electronConfig: '1s²', valenceElectrons: 2, group: '18족', period: 1, electrons: { '1s': 2, '2s': 0, '2px': 0, '2py': 0, '2pz': 0, '3s': 0, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 3, symbol: 'Li', name: '리튬 (Lithium)', electronConfig: '1s² 2s¹', valenceElectrons: 1, group: '1족', period: 2, electrons: { '1s': 2, '2s': 1, '2px': 0, '2py': 0, '2pz': 0, '3s': 0, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 4, symbol: 'Be', name: '베릴륨 (Beryllium)', electronConfig: '1s² 2s²', valenceElectrons: 2, group: '2족', period: 2, electrons: { '1s': 2, '2s': 2, '2px': 0, '2py': 0, '2pz': 0, '3s': 0, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 5, symbol: 'B', name: '붕소 (Boron)', electronConfig: '1s² 2s² 2p¹', valenceElectrons: 3, group: '13족', period: 2, electrons: { '1s': 2, '2s': 2, '2px': 1, '2py': 0, '2pz': 0, '3s': 0, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 6, symbol: 'C', name: '탄소 (Carbon)', electronConfig: '1s² 2s² 2p²', valenceElectrons: 4, group: '14족', period: 2, electrons: { '1s': 2, '2s': 2, '2px': 1, '2py': 1, '2pz': 0, '3s': 0, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 7, symbol: 'N', name: '질소 (Nitrogen)', electronConfig: '1s² 2s² 2p³', valenceElectrons: 5, group: '15족', period: 2, electrons: { '1s': 2, '2s': 2, '2px': 1, '2py': 1, '2pz': 1, '3s': 0, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 8, symbol: 'O', name: '산소 (Oxygen)', electronConfig: '1s² 2s² 2p⁴', valenceElectrons: 6, group: '16족', period: 2, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 1, '2pz': 1, '3s': 0, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 9, symbol: 'F', name: '플루오린 (Fluorine)', electronConfig: '1s² 2s² 2p⁵', valenceElectrons: 7, group: '17족', period: 2, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 1, '3s': 0, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 10, symbol: 'Ne', name: '네온 (Neon)', electronConfig: '1s² 2s² 2p⁶', valenceElectrons: 0, group: '18족', period: 2, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 0, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 11, symbol: 'Na', name: '나트륨 (Sodium)', electronConfig: '[Ne] 3s¹', valenceElectrons: 1, group: '1족', period: 3, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 1, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 12, symbol: 'Mg', name: '마그네슘 (Magnesium)', electronConfig: '[Ne] 3s²', valenceElectrons: 2, group: '2족', period: 3, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 2, '3px': 0, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 13, symbol: 'Al', name: '알루미늄 (Aluminum)', electronConfig: '[Ne] 3s² 3p¹', valenceElectrons: 3, group: '13족', period: 3, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 2, '3px': 1, '3py': 0, '3pz': 0, '4s': 0 } },
  { atomicNumber: 14, symbol: 'Si', name: '규소 (Silicon)', electronConfig: '[Ne] 3s² 3p²', valenceElectrons: 4, group: '14족', period: 3, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 2, '3px': 1, '3py': 1, '3pz': 0, '4s': 0 } },
  { atomicNumber: 15, symbol: 'P', name: '인 (Phosphorus)', electronConfig: '[Ne] 3s² 3p³', valenceElectrons: 5, group: '15족', period: 3, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 2, '3px': 1, '3py': 1, '3pz': 1, '4s': 0 } },
  { atomicNumber: 16, symbol: 'S', name: '황 (Sulfur)', electronConfig: '[Ne] 3s² 3p⁴', valenceElectrons: 6, group: '16족', period: 3, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 2, '3px': 2, '3py': 1, '3pz': 1, '4s': 0 } },
  { atomicNumber: 17, symbol: 'Cl', name: '염소 (Chlorine)', electronConfig: '[Ne] 3s² 3p⁵', valenceElectrons: 7, group: '17족', period: 3, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 2, '3px': 2, '3py': 2, '3pz': 1, '4s': 0 } },
  { atomicNumber: 18, symbol: 'Ar', name: '아르곤 (Argon)', electronConfig: '[Ne] 3s² 3p⁶', valenceElectrons: 0, group: '18족', period: 3, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 2, '3px': 2, '3py': 2, '3pz': 2, '4s': 0 } },
  { atomicNumber: 19, symbol: 'K', name: '칼륨 (Potassium)', electronConfig: '[Ar] 4s¹', valenceElectrons: 1, group: '1족', period: 4, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 2, '3px': 2, '3py': 2, '3pz': 2, '4s': 1 } },
  { atomicNumber: 20, symbol: 'Ca', name: '칼슘 (Calcium)', electronConfig: '[Ar] 4s²', valenceElectrons: 2, group: '2족', period: 4, electrons: { '1s': 2, '2s': 2, '2px': 2, '2py': 2, '2pz': 2, '3s': 2, '3px': 2, '3py': 2, '3pz': 2, '4s': 2 } }
];

export const OrbitalSpectrumSimulator: React.FC = () => {
  const [tab, setTab] = useState<'orbitals' | 'bohr'>('orbitals');
  const [selectedAtomicNum, setSelectedAtomicNum] = useState<number>(6); // Default Carbon (C)

  // Bohr Hydrogen Model State
  const [nInitial, setNInitial] = useState<number>(3);
  const [nFinal, setNFinal] = useState<number>(2);

  const currentElement = ELEMENTS_DATA.find(e => e.atomicNumber === selectedAtomicNum) || ELEMENTS_DATA[5];

  // Bohr Transition Calculations
  // E_n = -1312 / n^2 kJ/mol
  const eInitial = -1312 / (nInitial * nInitial);
  const eFinal = -1312 / (nFinal * nFinal);
  const deltaE = Math.abs(eInitial - eFinal);

  // Series determination
  const seriesName = nFinal === 1 
    ? '라이먼 계열 (Lyman Series, 자외선 UV)' 
    : nFinal === 2 
    ? '발머 계열 (Balmer Series, 가시광선 Visible)' 
    : '파셴 계열 (Paschen Series, 적외선 IR)';

  // Balmer series visible colors
  const getBalmerColor = (fromN: number) => {
    if (fromN === 3) return { name: '빨간색 (Red)', hex: '#ef4444', nm: '656 nm' };
    if (fromN === 4) return { name: '청록색 (Blue-Green)', hex: '#06b6d4', nm: '486 nm' };
    if (fromN === 5) return { name: '파란색 (Blue)', hex: '#3b82f6', nm: '434 nm' };
    if (fromN >= 6) return { name: '보라색 (Violet)', hex: '#8b5cf6', nm: '410 nm' };
    return { name: '가시광선 외', hex: '#64748b', nm: '-' };
  };

  const currentLight = nFinal === 2 ? getBalmerColor(nInitial) : { name: nFinal === 1 ? '자외선 (UV)' : '적외선 (IR)', hex: nFinal === 1 ? '#a855f7' : '#f97316', nm: '불가시광선' };

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden text-white space-y-4 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
              2단원. 원자의 세계 핵심 시뮬레이터
            </span>
            <span className="text-xs text-slate-400 font-mono">Quantum Numbers, Orbitals & Bohr Spectra</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
            ⚛️ 오비탈 전자 배치(1~20번) & 보어 수소 스펙트럼 전이 실험실
          </h2>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs">
          <button
            onClick={() => setTab('orbitals')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              tab === 'orbitals' ? 'bg-teal-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            오비탈 상자 전자 배치 (1~20번)
          </button>
          <button
            onClick={() => setTab('bohr')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              tab === 'bohr' ? 'bg-teal-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            보어 수소 원자 스펙트럼 (ΔE)
          </button>
        </div>
      </div>

      {tab === 'orbitals' ? (
        <div className="space-y-4">
          {/* Element Selector Bar */}
          <div className="space-y-1.5">
            <span className="text-xs text-slate-400 font-medium block">
              원자 번호 1번(H) ~ 20번(Ca) 선택:
            </span>
            <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1">
              {ELEMENTS_DATA.map((elem) => (
                <button
                  key={elem.atomicNumber}
                  onClick={() => setSelectedAtomicNum(elem.atomicNumber)}
                  className={`w-9 h-10 rounded-lg text-xs font-bold border transition-all flex flex-col items-center justify-center ${
                    selectedAtomicNum === elem.atomicNumber
                      ? 'bg-teal-500 text-slate-950 border-teal-400 shadow-md scale-105'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-teal-500 hover:text-white'
                  }`}
                >
                  <span className="text-[9px] font-mono leading-none">{elem.atomicNumber}</span>
                  <span className="text-xs leading-none mt-0.5">{elem.symbol}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Detailed Element Info & Orbital Boxes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left: Element Card */}
            <div className="lg:col-span-4 bg-slate-950/80 p-5 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-teal-400 font-mono font-bold">원자 번호 {currentElement.atomicNumber}번</span>
                  <h3 className="text-xl font-black text-white">{currentElement.name}</h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-300 flex items-center justify-center font-black text-xl">
                  {currentElement.symbol}
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">전자 배치 (바닥상태):</span>
                  <span className="font-bold text-teal-300 font-mono">{currentElement.electronConfig}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">원자가 전자 수:</span>
                  <span className="font-bold text-white font-mono">{currentElement.valenceElectrons}개</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">주기 / 족:</span>
                  <span className="font-bold text-slate-200">{currentElement.period}주기, {currentElement.group}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">홀전자(Unpaired e⁻) 수:</span>
                  <span className="font-bold text-amber-400 font-mono">
                    {Object.values(currentElement.electrons).filter(count => count === 1).length}개
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 space-y-1">
                <span className="font-bold text-teal-400 block">전자 배치 3대 원리:</span>
                <p>1. <strong>쌓음 원리:</strong> 1s → 2s → 2p → 3s → 3p → 4s 순 에너지 준위가 낮은 오비탈부터 채움</p>
                <p>2. <strong>파울리 배타 원리:</strong> 한 오비탈에 최대 2개 전자, 스핀 방향 반대(↑↓)</p>
                <p>3. <strong>훈트 규칙:</strong> 에너지 준위가 같은 p오비탈에는 홀전자가 많도록 배치</p>
              </div>
            </div>

            {/* Right: Orbital Energy Level Boxes */}
            <div className="lg:col-span-8 bg-slate-950/80 p-5 rounded-xl border border-slate-800 space-y-4">
              <span className="text-xs font-bold text-teal-400 flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> 오비탈 상자 모형 (바닥상태 전자 배치 스핀 가시화)
              </span>

              {/* Energy Levels */}
              <div className="space-y-3">
                {/* 4s Level */}
                <div className="flex items-center gap-3">
                  <span className="w-14 text-xs font-mono text-slate-400">4s (n=4)</span>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 border border-teal-500/40 flex items-center justify-center font-bold text-base font-mono">
                      {currentElement.electrons['4s'] === 2 && <span className="text-teal-400">↑↓</span>}
                      {currentElement.electrons['4s'] === 1 && <span className="text-amber-400">↑</span>}
                      {currentElement.electrons['4s'] === 0 && <span className="text-slate-700">-</span>}
                    </div>
                  </div>
                </div>

                {/* 3p Level */}
                <div className="flex items-center gap-3">
                  <span className="w-14 text-xs font-mono text-slate-400">3p (n=3)</span>
                  <div className="flex items-center gap-2">
                    {['3px', '3py', '3pz'].map((orb) => {
                      const count = (currentElement.electrons as any)[orb];
                      return (
                        <div key={orb} className="w-10 h-10 rounded-lg bg-slate-900 border border-teal-500/40 flex flex-col items-center justify-center">
                          <span className="font-bold text-base font-mono leading-none">
                            {count === 2 ? <span className="text-teal-400">↑↓</span> : count === 1 ? <span className="text-amber-400">↑</span> : <span className="text-slate-700">-</span>}
                          </span>
                          <span className="text-[8px] text-slate-500 font-mono mt-0.5">{orb}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3s Level */}
                <div className="flex items-center gap-3">
                  <span className="w-14 text-xs font-mono text-slate-400">3s (n=3)</span>
                  <div className="w-10 h-10 rounded-lg bg-slate-900 border border-teal-500/40 flex items-center justify-center font-bold text-base font-mono">
                    {currentElement.electrons['3s'] === 2 && <span className="text-teal-400">↑↓</span>}
                    {currentElement.electrons['3s'] === 1 && <span className="text-amber-400">↑</span>}
                    {currentElement.electrons['3s'] === 0 && <span className="text-slate-700">-</span>}
                  </div>
                </div>

                {/* 2p Level */}
                <div className="flex items-center gap-3">
                  <span className="w-14 text-xs font-mono text-slate-400">2p (n=2)</span>
                  <div className="flex items-center gap-2">
                    {['2px', '2py', '2pz'].map((orb) => {
                      const count = (currentElement.electrons as any)[orb];
                      return (
                        <div key={orb} className="w-10 h-10 rounded-lg bg-slate-900 border border-teal-500/40 flex flex-col items-center justify-center">
                          <span className="font-bold text-base font-mono leading-none">
                            {count === 2 ? <span className="text-teal-400">↑↓</span> : count === 1 ? <span className="text-amber-400">↑</span> : <span className="text-slate-700">-</span>}
                          </span>
                          <span className="text-[8px] text-slate-500 font-mono mt-0.5">{orb}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2s Level */}
                <div className="flex items-center gap-3">
                  <span className="w-14 text-xs font-mono text-slate-400">2s (n=2)</span>
                  <div className="w-10 h-10 rounded-lg bg-slate-900 border border-teal-500/40 flex items-center justify-center font-bold text-base font-mono">
                    {currentElement.electrons['2s'] === 2 && <span className="text-teal-400">↑↓</span>}
                    {currentElement.electrons['2s'] === 1 && <span className="text-amber-400">↑</span>}
                    {currentElement.electrons['2s'] === 0 && <span className="text-slate-700">-</span>}
                  </div>
                </div>

                {/* 1s Level */}
                <div className="flex items-center gap-3">
                  <span className="w-14 text-xs font-mono text-slate-400">1s (n=1)</span>
                  <div className="w-10 h-10 rounded-lg bg-slate-900 border border-teal-500/40 flex items-center justify-center font-bold text-base font-mono">
                    {currentElement.electrons['1s'] === 2 && <span className="text-teal-400">↑↓</span>}
                    {currentElement.electrons['1s'] === 1 && <span className="text-amber-400">↑</span>}
                    {currentElement.electrons['1s'] === 0 && <span className="text-slate-700">-</span>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Bohr Hydrogen Spectrum Transition Mode */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-4 bg-slate-950/70 p-5 rounded-xl border border-slate-800">
            <h3 className="text-sm font-bold text-teal-300 flex items-center gap-1.5">
              <Zap className="w-4 h-4" /> 주양자수(n) 전자 전이 선택
            </h3>

            {/* Slider for nInitial */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">출발 주양자수 (n₁ - 들뜬 상태)</span>
                <span className="font-mono text-teal-400 font-bold text-sm">n = {nInitial}</span>
              </div>
              <input
                type="range"
                min="2"
                max="6"
                step="1"
                value={nInitial}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setNInitial(val);
                  if (val <= nFinal) setNFinal(val - 1);
                }}
                className="w-full accent-teal-400"
              />
              <span className="text-[11px] text-slate-400">
                E_{nInitial} = -1312 / {nInitial}² = <strong>{eInitial.toFixed(1)} kJ/mol</strong>
              </span>
            </div>

            {/* Slider for nFinal */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">도착 주양자수 (n₂ - 전이 후 상태)</span>
                <span className="font-mono text-teal-400 font-bold text-sm">n = {nFinal}</span>
              </div>
              <input
                type="range"
                min="1"
                max={Math.max(1, nInitial - 1)}
                step="1"
                value={nFinal}
                onChange={(e) => setNFinal(parseInt(e.target.value))}
                className="w-full accent-teal-400"
              />
              <span className="text-[11px] text-slate-400">
                E_{nFinal} = -1312 / {nFinal}² = <strong>{eFinal.toFixed(1)} kJ/mol</strong>
              </span>
            </div>

            {/* Series description box */}
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1 text-xs">
              <span className="text-slate-400">전이 계열 (Series):</span>
              <div className="font-bold text-teal-300">{seriesName}</div>
              <p className="text-[11px] text-slate-400">
                {nFinal === 1 && 'n ≥ 2 → n = 1 전이: 에너지가 가장 큰 자외선(UV) 영역 방출'}
                {nFinal === 2 && 'n ≥ 3 → n = 2 전이: 우리 눈으로 관찰 가능한 가시광선 4개 선 스펙트럼'}
                {nFinal === 3 && 'n ≥ 4 → n = 3 전이: 에너지가 작은 적외선(IR) 영역 방출'}
              </p>
            </div>
          </div>

          {/* Transition Output & Spectrum Line Visualizer */}
          <div className="space-y-4 bg-slate-950/90 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-teal-300">
                🌈 방출 광자 에너지(ΔE) & 스펙트럼 색상
              </h3>

              {/* Energy Difference Metric */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-1">
                <span className="text-xs text-slate-400">방출 에너지 (ΔE = |E₁ - E₂|)</span>
                <div className="text-3xl sm:text-4xl font-black text-teal-400 font-mono">
                  {deltaE.toFixed(1)} <span className="text-base text-slate-400 font-normal">kJ/mol</span>
                </div>
                <div className="text-xs font-mono text-slate-300 mt-1">
                  전이: n = {nInitial} → n = {nFinal}
                </div>
              </div>

              {/* Light Color Bar */}
              <div className="p-3 rounded-xl border border-slate-800 space-y-2" style={{ backgroundColor: `${currentLight.hex}15` }}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">스펙트럼 색상:</span>
                  <span className="font-bold font-mono" style={{ color: currentLight.hex }}>
                    {currentLight.name} ({currentLight.nm})
                  </span>
                </div>
                <div className="w-full h-4 rounded-full shadow-inner" style={{ backgroundColor: currentLight.hex }} />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-indigo-950/40 border border-indigo-800/40 text-[11px] text-indigo-200">
              💡 <strong>진동수와 파장 관계:</strong> ΔE = h·ν = h·c / λ 이므로, <strong>방출 에너지가 클수록 빛의 진동수(ν)는 크고, 파장(λ)은 짧습니다!</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
