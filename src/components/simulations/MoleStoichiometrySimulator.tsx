import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCw, 
  Sparkles, 
  FlaskConical, 
  Scale, 
  Atom,
  Wind,
  Gauge,
  ChevronRight,
  Calculator,
  Beaker,
  TrendingUp,
  Activity
} from 'lucide-react';

// Substance definition for Mole & Atomic Mass conversion
interface Substance {
  id: string;
  name: string;
  formula: string;
  formulaWeight: number;
  type: 'element' | 'compound' | 'gas';
  color: string;
  particleColor: string;
  stateAtSTP: '기체' | '액체' | '고체';
  description: string;
}

const SUBSTANCES: Substance[] = [
  { id: 'C', name: '탄소 (원자량 기준 원소)', formula: '¹²C', formulaWeight: 12.0, type: 'element', color: '#475569', particleColor: '#64748b', stateAtSTP: '고체', description: '탄소-12(¹²C) 원자 1개의 질량을 12.000으로 정한 상대적 질량의 기준입니다.' },
  { id: 'H2', name: '수소 기체', formula: 'H₂', formulaWeight: 2.016, type: 'gas', color: '#0284c7', particleColor: '#38bdf8', stateAtSTP: '기체', description: '우주에서 가장 가볍고 풍부한 기체로, 0℃ 1기압 1몰의 부피는 22.4 L입니다.' },
  { id: 'He', name: '헬륨 기체', formula: 'He', formulaWeight: 4.003, type: 'gas', color: '#eab308', particleColor: '#fde047', stateAtSTP: '기체', description: '단원자 분자 비활성 기체로 공기(28.8 g/mol)보다 훨씬 가벼워 풍선이 떠오릅니다.' },
  { id: 'CH4', name: '메테인 기체', formula: 'CH₄', formulaWeight: 16.04, type: 'gas', color: '#10b981', particleColor: '#34d399', stateAtSTP: '기체', description: '도시가스(LNG)의 주성분으로 1몰당 탄소 1몰과 수소 4몰을 포함합니다.' },
  { id: 'NH3', name: '암모니아 기체', formula: 'NH₃', formulaWeight: 17.03, type: 'gas', color: '#6366f1', particleColor: '#818cf8', stateAtSTP: '기체', description: '자극성 냄새가 나는 기체로 물에 매우 잘 용해되며 질소 비료의 원료입니다.' },
  { id: 'H2O', name: '물', formula: 'H₂O', formulaWeight: 18.015, type: 'compound', color: '#06b6d4', particleColor: '#22d3ee', stateAtSTP: '액체', description: '생명 활동의 기본 용매이며 18g이 정확히 1몰(6.02×10²³개 분자)입니다.' },
  { id: 'N2', name: '질소 기체', formula: 'N₂', formulaWeight: 28.01, type: 'gas', color: '#3b82f6', particleColor: '#60a5fa', stateAtSTP: '기체', description: '공기 부피의 약 78%를 차지하는 3중 결합 무극성 분자입니다.' },
  { id: 'O2', name: '산소 기체', formula: 'O₂', formulaWeight: 32.00, type: 'gas', color: '#ef4444', particleColor: '#f87171', stateAtSTP: '기체', description: '호흡과 연소의 필수 기체로 공기 부피의 약 21%를 차지합니다.' },
  { id: 'CO2', name: '이산화 탄소 기체', formula: 'CO₂', formulaWeight: 44.01, type: 'gas', color: '#8b5cf6', particleColor: '#a78bfa', stateAtSTP: '기체', description: '온실 기체이자 탄산음료의 원료로 공기보다 무거워 바닥에 가라앉습니다.' },
  { id: 'NaCl', name: '염화 나트륨 (소금)', formula: 'NaCl', formulaWeight: 58.44, type: 'compound', color: '#14b8a6', particleColor: '#2dd4bf', stateAtSTP: '고체', description: '이온 결합 물질로 분자가 존재하지 않으므로 화학식량을 사용합니다.' },
  { id: 'CaCO3', name: '탄산 칼슘 (석회석)', formula: 'CaCO₃', formulaWeight: 100.09, type: 'compound', color: '#64748b', particleColor: '#94a3b8', stateAtSTP: '고체', description: '달걀 껍데기, 석회동굴의 주성분으로 묽은 염산과 반응하여 CO₂ 기체를 발생시킵니다.' },
  { id: 'C6H12O6', name: '포도당 (Glucose)', formula: 'C₆H₁₂O₆', formulaWeight: 180.16, type: 'compound', color: '#f59e0b', particleColor: '#fbbf24', stateAtSTP: '고체', description: '생물 에너지원이며 분자량이 180으로 1몰 질량은 180g입니다.' }
];

// Reaction definitions for Stoichiometry mode
interface ReactionPreset {
  id: string;
  name: string;
  equation: string;
  reactantA: { name: string; formula: string; coeff: number; mw: number; color: string };
  reactantB: { name: string; formula: string; coeff: number; mw: number; color: string };
  productC: { name: string; formula: string; coeff: number; mw: number; color: string };
  productD?: { name: string; formula: string; coeff: number; mw: number; color: string };
  defaultMolesA: number;
  defaultMolesB: number;
  description: string;
}

const REACTIONS: ReactionPreset[] = [
  {
    id: 'h2_o2',
    name: '1. 수소와 산소의 물 합성 반응 (2H₂ + O₂ → 2H₂O)',
    equation: '2H₂(g) + O₂(g) → 2H₂O(g)',
    reactantA: { name: '수소 (H₂)', formula: 'H₂', coeff: 2, mw: 2.016, color: '#38bdf8' },
    reactantB: { name: '산소 (O₂)', formula: 'O₂', coeff: 1, mw: 32.00, color: '#f87171' },
    productC: { name: '수증기 (H₂O)', formula: 'H₂O', coeff: 2, mw: 18.016, color: '#2dd4bf' },
    defaultMolesA: 4,
    defaultMolesB: 3,
    description: '수소 기체 2몰과 산소 기체 1몰이 반응하여 수증기 2몰을 생성하는 대표적인 기체 반응입니다.'
  },
  {
    id: 'n2_h2',
    name: '2. 하버-보슈 암모니아 합성 반응 (N₂ + 3H₂ → 2NH₃)',
    equation: 'N₂(g) + 3H₂(g) → 2NH₃(g)',
    reactantA: { name: '질소 (N₂)', formula: 'N₂', coeff: 1, mw: 28.01, color: '#60a5fa' },
    reactantB: { name: '수소 (H₂)', formula: 'H₂', coeff: 3, mw: 2.016, color: '#38bdf8' },
    productC: { name: '암모니아 (NH₃)', formula: 'NH₃', coeff: 2, mw: 17.03, color: '#a78bfa' },
    defaultMolesA: 2,
    defaultMolesB: 5,
    description: '인류 식량 생산에 혁명을 일으킨 하버-보슈 공정으로, 계수비 1 : 3 : 2 양적 관계가 적용됩니다.'
  },
  {
    id: 'ch4_o2',
    name: '3. 메테인의 완전 연소 반응 (CH₄ + 2O₂ → CO₂ + 2H₂O)',
    equation: 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)',
    reactantA: { name: '메테인 (CH₄)', formula: 'CH₄', coeff: 1, mw: 16.04, color: '#34d399' },
    reactantB: { name: '산소 (O₂)', formula: 'O₂', coeff: 2, mw: 32.00, color: '#f87171' },
    productC: { name: '이산화 탄소 (CO₂)', formula: 'CO₂', coeff: 1, mw: 44.01, color: '#c084fc' },
    productD: { name: '수증기 (H₂O)', formula: 'H₂O', coeff: 2, mw: 18.016, color: '#2dd4bf' },
    defaultMolesA: 2,
    defaultMolesB: 3,
    description: '천연가스 연료인 메테인이 산소와 반응하여 이산화 탄소와 수증기를 생성합니다.'
  },
  {
    id: 'caco3_hcl',
    name: '4. 탄산칼슘과 묽은 염산 반응 (CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑)',
    equation: 'CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)↑',
    reactantA: { name: '탄산칼슘 (CaCO₃)', formula: 'CaCO₃', coeff: 1, mw: 100.09, color: '#94a3b8' },
    reactantB: { name: '염산 (HCl)', formula: 'HCl', coeff: 2, mw: 36.46, color: '#fb923c' },
    productC: { name: '이산화 탄소 (CO₂)', formula: 'CO₂', coeff: 1, mw: 44.01, color: '#c084fc' },
    defaultMolesA: 1,
    defaultMolesB: 3,
    description: '2022 개정 화학 핵심 필수 실험으로, CO₂ 기체 발생에 따른 질량 감소를 측정하여 양적 관계를 규명합니다.'
  }
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  type: string;
  label: string;
  radius: number;
  color: string;
}

export const MoleStoichiometrySimulator: React.FC = () => {
  // 4 Main Interactive Modes
  const [activeTab, setActiveTab] = useState<'converter' | 'gasSTP' | 'reaction' | 'molarity'>('converter');

  // -------------------------------------------------------------
  // TAB 1: Mole Converter State
  // -------------------------------------------------------------
  const [selectedSubstanceId, setSelectedSubstanceId] = useState<string>('H2O');
  const [moleValue, setMoleValue] = useState<number>(1.0);

  const currentSubstance = SUBSTANCES.find(s => s.id === selectedSubstanceId) || SUBSTANCES[5];
  const NA = 6.022e23; // Avogadro's number

  const calculatedMass = moleValue * currentSubstance.formulaWeight;
  const calculatedParticles = moleValue * NA;
  const calculatedVolume = currentSubstance.stateAtSTP === '기체' ? moleValue * 22.4 : null;

  // -------------------------------------------------------------
  // TAB 2: Gas STP & Avogadro's Law State
  // -------------------------------------------------------------
  const [gasTypeA, setGasTypeA] = useState<string>('He');
  const [gasTypeB, setGasTypeB] = useState<string>('CO2');
  const [gasMolesA, setGasMolesA] = useState<number>(1.0);
  const [gasMolesB, setGasMolesB] = useState<number>(1.0);

  const substanceA = SUBSTANCES.find(s => s.id === gasTypeA) || SUBSTANCES[2];
  const substanceB = SUBSTANCES.find(s => s.id === gasTypeB) || SUBSTANCES[8];

  const gasDensityA = substanceA.formulaWeight / 22.4; // g/L
  const gasDensityB = substanceB.formulaWeight / 22.4; // g/L

  // -------------------------------------------------------------
  // TAB 3: Reaction Stoichiometry & ICE Table State
  // -------------------------------------------------------------
  const [selectedReactionId, setSelectedReactionId] = useState<string>('h2_o2');
  const currentReaction = REACTIONS.find(r => r.id === selectedReactionId) || REACTIONS[0];

  const [molesA, setMolesA] = useState<number>(currentReaction.defaultMolesA);
  const [molesB, setMolesB] = useState<number>(currentReaction.defaultMolesB);
  const [isPlayingReaction, setIsPlayingReaction] = useState<boolean>(false);
  const [reactionProgress, setReactionProgress] = useState<number>(0); // 0% to 100%

  // Stoichiometry Math
  const maxPossibleA = molesA / currentReaction.reactantA.coeff;
  const maxPossibleB = molesB / currentReaction.reactantB.coeff;
  const maxReactionExtent = Math.min(maxPossibleA, maxPossibleB);

  const currentExtent = maxReactionExtent * (reactionProgress / 100);

  const reactedA = currentExtent * currentReaction.reactantA.coeff;
  const reactedB = currentExtent * currentReaction.reactantB.coeff;
  const formedC = currentExtent * currentReaction.productC.coeff;

  const remainingA = Math.max(0, molesA - reactedA);
  const remainingB = Math.max(0, molesB - reactedB);

  const limitingReagent = maxPossibleA < maxPossibleB 
    ? `${currentReaction.reactantA.name} (한계 반응물)`
    : maxPossibleA > maxPossibleB 
    ? `${currentReaction.reactantB.name} (한계 반응물)`
    : '과부족 없음 (동일 당량 완전 반응)';

  // Canvas for Reaction simulation
  const reactionCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const reactionParticlesRef = useRef<Particle[]>([]);

  // Update particles on input changes
  useEffect(() => {
    const newParticles: Particle[] = [];
    const scale = 5;
    const countA = Math.round(remainingA * scale);
    const countB = Math.round(remainingB * scale);
    const countC = Math.round(formedC * scale);

    for (let i = 0; i < countA; i++) {
      newParticles.push({
        x: Math.random() * 420 + 40,
        y: Math.random() * 200 + 40,
        vx: (Math.random() - 0.5) * 2.5,
        vy: (Math.random() - 0.5) * 2.5,
        type: currentReaction.reactantA.formula,
        label: currentReaction.reactantA.formula,
        radius: 7,
        color: currentReaction.reactantA.color
      });
    }

    for (let i = 0; i < countB; i++) {
      newParticles.push({
        x: Math.random() * 420 + 40,
        y: Math.random() * 200 + 40,
        vx: (Math.random() - 0.5) * 2.0,
        vy: (Math.random() - 0.5) * 2.0,
        type: currentReaction.reactantB.formula,
        label: currentReaction.reactantB.formula,
        radius: 9,
        color: currentReaction.reactantB.color
      });
    }

    for (let i = 0; i < countC; i++) {
      newParticles.push({
        x: Math.random() * 420 + 40,
        y: Math.random() * 200 + 40,
        vx: (Math.random() - 0.5) * 1.8,
        vy: (Math.random() - 0.5) * 1.8,
        type: currentReaction.productC.formula,
        label: currentReaction.productC.formula,
        radius: 10,
        color: currentReaction.productC.color
      });
    }

    reactionParticlesRef.current = newParticles;
  }, [molesA, molesB, reactionProgress, selectedReactionId, remainingA, remainingB, formedC, currentReaction]);

  // Reaction Animation Loop
  useEffect(() => {
    let animationFrameId: number;

    const render = () => {
      const canvas = reactionCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw container boundary
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

      // Draw subtle grid
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.2)';
      ctx.lineWidth = 1;
      for (let x = 30; x < canvas.width - 20; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 10);
        ctx.lineTo(x, canvas.height - 10);
        ctx.stroke();
      }

      // Update & Draw particles
      reactionParticlesRef.current.forEach((p) => {
        if (isPlayingReaction) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x - p.radius < 15 || p.x + p.radius > canvas.width - 15) p.vx *= -1;
          if (p.y - p.radius < 15 || p.y + p.radius > canvas.height - 15) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Molecule text label
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.label, p.x, p.y);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlayingReaction]);

  // Handle reaction progression timer
  useEffect(() => {
    let timer: any;
    if (isPlayingReaction && reactionProgress < 100) {
      timer = setInterval(() => {
        setReactionProgress(prev => {
          if (prev >= 100) {
            setIsPlayingReaction(false);
            return 100;
          }
          return prev + 2;
        });
      }, 70);
    }
    return () => clearInterval(timer);
  }, [isPlayingReaction, reactionProgress]);

  // -------------------------------------------------------------
  // TAB 4: Molarity & Standard Solution State
  // -------------------------------------------------------------
  const [soluteType, setSoluteType] = useState<'NaCl' | 'NaOH' | 'C6H12O6' | 'CuSO4' | 'KMnO4'>('NaCl');
  const [targetMolarity, setTargetMolarity] = useState<number>(0.1); // M (mol/L)
  const [flaskVolume, setFlaskVolume] = useState<number>(500); // mL
  const [currentStep, setCurrentStep] = useState<number>(1);

  const soluteOptions = {
    NaCl: { name: '염화 나트륨 (NaCl)', mw: 58.44 },
    NaOH: { name: '수산화 나트륨 (NaOH)', mw: 40.00 },
    C6H12O6: { name: '포도당 (C₆H₁₂O₆)', mw: 180.16 },
    CuSO4: { name: '황산 구리(II) (CuSO₄)', mw: 159.61 },
    KMnO4: { name: '과망가니즈산 칼륨 (KMnO₄)', mw: 158.03 }
  };

  const activeSolute = soluteOptions[soluteType];
  const requiredMoles = targetMolarity * (flaskVolume / 1000);
  const requiredMass = requiredMoles * activeSolute.mw;

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden text-white space-y-5 p-4 sm:p-6 lg:p-7 animate-fadeIn">
      {/* Simulation Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center gap-1.5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" /> 1단원. 화학의 언어 핵심 내장 시뮬레이터
            </span>
            <span className="text-xs text-slate-400 font-mono">
              2022 개정 교육과정 완벽 반영 • 자체 캔버스 엔진
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2 mt-1">
            ⚖️ 원자량과 몰(Mole) & 화학 반응의 양적 관계 디지털 가상 실험실
          </h2>
          <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
            아보가드로수(N_A = 6.02 × 10²³), 기체 1몰 부피 22.4 L, 화학 반응식 ICE 표 및 0.1 M 표준 용액 제조를 웹페이지 내부에서 직접 조작합니다.
          </p>
        </div>

        {/* 4-Tab Navigation Buttons */}
        <div className="flex items-center bg-slate-950 p-1 rounded-2xl border border-slate-800 text-xs overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveTab('converter')}
            className={`px-3 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'converter' ? 'bg-teal-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>1. 몰 & 아보가드로수</span>
          </button>

          <button
            onClick={() => setActiveTab('gasSTP')}
            className={`px-3 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'gasSTP' ? 'bg-teal-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Wind className="w-4 h-4" />
            <span>2. 기체 22.4L 아보가드로</span>
          </button>

          <button
            onClick={() => setActiveTab('reaction')}
            className={`px-3 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'reaction' ? 'bg-teal-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>3. 양적 관계 (ICE 표)</span>
          </button>

          <button
            onClick={() => setActiveTab('molarity')}
            className={`px-3 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'molarity' ? 'bg-teal-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Beaker className="w-4 h-4" />
            <span>4. 몰농도 & 표준용액</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: 원자량, 분자량 & 아보가드로수 삼각 피라미드 변환기 */}
      {/* ========================================================================= */}
      {activeTab === 'converter' && (
        <div className="space-y-6">
          {/* Substance Selection Carousel */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Atom className="w-4 h-4 text-teal-400" /> 물질 선택 (상대적 원자량 / 화학식량)
              </label>
              <span className="text-xs font-mono text-teal-400">
                선택 물질 화학식량: <strong>{currentSubstance.formulaWeight} g/mol</strong>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {SUBSTANCES.map((sub) => {
                const isSel = sub.id === selectedSubstanceId;
                return (
                  <button
                    key={sub.id}
                    onClick={() => setSelectedSubstanceId(sub.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all relative overflow-hidden ${
                      isSel 
                        ? 'bg-teal-950 border-teal-400 shadow-md ring-1 ring-teal-400' 
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-white">{sub.formula}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                        {sub.stateAtSTP}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">{sub.name}</p>
                    <p className="text-[10px] font-mono text-teal-400 font-bold mt-1">
                      M = {sub.formulaWeight}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core Interactive Triangle Converter */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Input Controller */}
            <div className="lg:col-span-5 bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" /> 양(Amount) 조절 슬라이더
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-bold">물질의 양 (n)</span>
                    <span className="font-mono text-teal-400 text-base font-black">{moleValue.toFixed(2)} mol</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="10"
                    step="0.05"
                    value={moleValue}
                    onChange={(e) => setMoleValue(parseFloat(e.target.value))}
                    className="w-full accent-teal-400"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>0.1 mol</span>
                    <span>1.0 mol (기준)</span>
                    <span>5.0 mol</span>
                    <span>10.0 mol</span>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400 font-medium">자주 출제되는 빠른 값 설정:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[0.25, 0.5, 1.0, 2.0, 3.0, 5.0].map(v => (
                      <button
                        key={v}
                        onClick={() => setMoleValue(v)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-colors ${
                          moleValue === v ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {v} mol
                      </button>
                    ))}
                  </div>
                </div>

                {/* Substance Explanation Card */}
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-[11px] font-bold text-teal-400">💡 물질 정보 & 성취기준 포인트</span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentSubstance.description}
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-teal-950/40 border border-teal-800/40 text-xs text-teal-200">
                📌 <strong>아보가드로수(N_A):</strong> ¹²C 원자 12.0g 속에 들어있는 탄소 원자 수로, 정확히 6.022 × 10²³개입니다.
              </div>
            </div>

            {/* Right: 4-Way Multi-Dimensional Conversion Dashboard */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* 1. Mole Display Card */}
              <div className="bg-gradient-to-br from-slate-950 to-slate-900 p-5 rounded-2xl border border-teal-500/30 flex flex-col justify-between shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                    <Scale className="w-4 h-4" /> 1. 물질의 양 (몰, mol)
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-teal-500/20 text-teal-300">
                    n
                  </span>
                </div>
                <div className="my-3">
                  <div className="text-3xl font-black text-teal-400 font-mono tracking-tight">
                    {moleValue.toFixed(3)} <span className="text-base text-slate-400 font-normal">mol</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    원자/분자 묶음 단위 (1 mol = 6.02 × 10²³개)
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 font-mono">
                  기본 공식: n = w / M = N / N_A
                </div>
              </div>

              {/* 2. Mass Display Card */}
              <div className="bg-gradient-to-br from-slate-950 to-slate-900 p-5 rounded-2xl border border-sky-500/30 flex flex-col justify-between shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                    <Gauge className="w-4 h-4" /> 2. 물질의 질량 (g)
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-sky-500/20 text-sky-300">
                    w = n × M
                  </span>
                </div>
                <div className="my-3">
                  <div className="text-3xl font-black text-sky-400 font-mono tracking-tight">
                    {calculatedMass.toFixed(2)} <span className="text-base text-slate-400 font-normal">g</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    몰질량({currentSubstance.formulaWeight} g/mol) × {moleValue.toFixed(2)} mol
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 font-mono">
                  원자 1개 질량: {(currentSubstance.formulaWeight / NA).toExponential(3)} g
                </div>
              </div>

              {/* 3. Particle Count Display Card */}
              <div className="bg-gradient-to-br from-slate-950 to-slate-900 p-5 rounded-2xl border border-amber-500/30 flex flex-col justify-between shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Atom className="w-4 h-4" /> 3. 총 입자 수 (분자/원자 개)
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 text-amber-300">
                    N = n × N_A
                  </span>
                </div>
                <div className="my-3">
                  <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono tracking-tight">
                    {(moleValue * 6.022).toFixed(3)} <span className="text-base text-slate-300 font-normal">× 10²³ 개</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    정확한 개수: {calculatedParticles.toExponential(3)} 개
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 font-mono">
                  연필 1다스(12자루) ⇄ 원자 1몰(6.02 × 10²³개)
                </div>
              </div>

              {/* 4. Gas Volume Display Card */}
              <div className="bg-gradient-to-br from-slate-950 to-slate-900 p-5 rounded-2xl border border-emerald-500/30 flex flex-col justify-between shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <Wind className="w-4 h-4" /> 4. 기체 부피 (0℃, 1기압)
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300">
                    V = n × 22.4 L
                  </span>
                </div>
                <div className="my-3">
                  {calculatedVolume !== null ? (
                    <>
                      <div className="text-3xl font-black text-emerald-400 font-mono tracking-tight">
                        {calculatedVolume.toFixed(2)} <span className="text-base text-slate-400 font-normal">L</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        기체 1몰당 부피(22.4 L) × {moleValue.toFixed(2)} mol
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="text-2xl font-black text-slate-500 font-mono">
                        기체 아님 ({currentSubstance.stateAtSTP})
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        22.4 L 법칙은 0℃, 1기압 기체 상태에서만 적용됩니다.
                      </p>
                    </>
                  )}
                </div>
                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 font-mono">
                  아보가드로 법칙: V ∝ n (동온 동압)
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: 0℃ 1기압 기체 1몰 22.4L 아보가드로 법칙 물리 실린더 */}
      {/* ========================================================================= */}
      {activeTab === 'gasSTP' && (
        <div className="space-y-6">
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Wind className="w-5 h-5 text-teal-400" /> 아보가드로 법칙 (Avogadro&apos;s Law) & 기체 밀도 비교 실험
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>&quot;모든 기체는 같은 온도와 같은 압력에서 같은 부피 속에 같은 수의 분자를 포함한다.&quot;</strong> (0℃, 1기압에서 모든 기체 1몰의 부피는 기체의 종류에 관계없이 <strong>22.4 L</strong>로 동일합니다!)
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Cylinder Chamber A */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-sky-500/30 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-sky-400 flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-sky-400" /> 실린더 A: {substanceA.name} ({substanceA.formula})
                </span>
                <span className="text-xs font-mono text-slate-400">분자량: {substanceA.formulaWeight}</span>
              </div>

              {/* Gas Selector */}
              <div className="flex gap-2">
                {SUBSTANCES.filter(s => s.stateAtSTP === '기체').map(g => (
                  <button
                    key={g.id}
                    onClick={() => setGasTypeA(g.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                      gasTypeA === g.id ? 'bg-sky-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {g.formula}
                  </button>
                ))}
              </div>

              {/* Slider for Moles */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">기체 몰수 (n_A)</span>
                  <span className="font-mono text-sky-400 font-bold">{gasMolesA.toFixed(1)} mol</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="4.0"
                  step="0.5"
                  value={gasMolesA}
                  onChange={(e) => setGasMolesA(parseFloat(e.target.value))}
                  className="w-full accent-sky-400"
                />
              </div>

              {/* Visual Cylinder Graphic */}
              <div className="relative h-48 bg-slate-900 rounded-xl border border-slate-800 overflow-hidden flex flex-col justify-end p-3">
                <div 
                  style={{ height: `${Math.min(100, (gasMolesA / 4.0) * 100)}%` }}
                  className="w-full bg-sky-500/20 border-t-4 border-sky-400 rounded-b-lg transition-all duration-300 relative flex items-center justify-center"
                >
                  <div className="text-center">
                    <p className="text-2xl font-black text-sky-300 font-mono">
                      {(gasMolesA * 22.4).toFixed(1)} L
                    </p>
                    <p className="text-[11px] text-slate-400">
                      분자 수: {(gasMolesA * 6.02).toFixed(2)} × 10²³ 개
                    </p>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">기체 질량</span>
                  <span className="text-sky-300 font-bold">{(gasMolesA * substanceA.formulaWeight).toFixed(2)} g</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">0℃ 1기압 밀도 (d = M/22.4)</span>
                  <span className="text-sky-300 font-bold">{gasDensityA.toFixed(3)} g/L</span>
                </div>
              </div>
            </div>

            {/* Cylinder Chamber B */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-purple-500/30 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-purple-400 flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-purple-400" /> 실린더 B: {substanceB.name} ({substanceB.formula})
                </span>
                <span className="text-xs font-mono text-slate-400">분자량: {substanceB.formulaWeight}</span>
              </div>

              {/* Gas Selector */}
              <div className="flex gap-2">
                {SUBSTANCES.filter(s => s.stateAtSTP === '기체').map(g => (
                  <button
                    key={g.id}
                    onClick={() => setGasTypeB(g.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                      gasTypeB === g.id ? 'bg-purple-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {g.formula}
                  </button>
                ))}
              </div>

              {/* Slider for Moles */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">기체 몰수 (n_B)</span>
                  <span className="font-mono text-purple-400 font-bold">{gasMolesB.toFixed(1)} mol</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="4.0"
                  step="0.5"
                  value={gasMolesB}
                  onChange={(e) => setGasMolesB(parseFloat(e.target.value))}
                  className="w-full accent-purple-400"
                />
              </div>

              {/* Visual Cylinder Graphic */}
              <div className="relative h-48 bg-slate-900 rounded-xl border border-slate-800 overflow-hidden flex flex-col justify-end p-3">
                <div 
                  style={{ height: `${Math.min(100, (gasMolesB / 4.0) * 100)}%` }}
                  className="w-full bg-purple-500/20 border-t-4 border-purple-400 rounded-b-lg transition-all duration-300 relative flex items-center justify-center"
                >
                  <div className="text-center">
                    <p className="text-2xl font-black text-purple-300 font-mono">
                      {(gasMolesB * 22.4).toFixed(1)} L
                    </p>
                    <p className="text-[11px] text-slate-400">
                      분자 수: {(gasMolesB * 6.02).toFixed(2)} × 10²³ 개
                    </p>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">기체 질량</span>
                  <span className="text-purple-300 font-bold">{(gasMolesB * substanceB.formulaWeight).toFixed(2)} g</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">0℃ 1기압 밀도 (d = M/22.4)</span>
                  <span className="text-purple-300 font-bold">{gasDensityB.toFixed(3)} g/L</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: 화학 반응의 양적 관계 & ICE 표 실시간 입자 충돌 시뮬레이터 */}
      {/* ========================================================================= */}
      {activeTab === 'reaction' && (
        <div className="space-y-5">
          {/* Reaction Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-teal-400" /> 반응식 프리셋 선택
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {REACTIONS.map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    setSelectedReactionId(r.id);
                    setMolesA(r.defaultMolesA);
                    setMolesB(r.defaultMolesB);
                    setReactionProgress(0);
                    setIsPlayingReaction(false);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedReactionId === r.id
                      ? 'bg-teal-950 border-teal-400 shadow-md text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <p className="font-bold text-xs text-teal-300 font-mono">{r.equation}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{r.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Reaction Controls & Canvas */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: currentReaction.reactantA.color }} />
                    <span className="text-slate-300 font-mono">{currentReaction.reactantA.formula}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: currentReaction.reactantB.color }} />
                    <span className="text-slate-300 font-mono">{currentReaction.reactantB.formula}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: currentReaction.productC.color }} />
                    <span className="text-slate-300 font-mono">{currentReaction.productC.formula}</span>
                  </span>
                </div>
                <span className="font-mono text-teal-400 font-bold">
                  반응 진행률: {reactionProgress.toFixed(0)}%
                </span>
              </div>

              {/* Canvas Container */}
              <div className="relative bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex justify-center shadow-inner">
                <canvas
                  ref={reactionCanvasRef}
                  width={500}
                  height={240}
                  className="w-full max-w-[500px] h-[240px] block"
                />
              </div>

              {/* Sliders for Reactants */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-bold">{currentReaction.reactantA.name} 초기 몰수</span>
                    <span className="font-mono text-teal-400 font-bold">{molesA} mol</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.5"
                    disabled={isPlayingReaction || reactionProgress > 0}
                    value={molesA}
                    onChange={(e) => setMolesA(parseFloat(e.target.value))}
                    className="w-full accent-teal-400"
                  />
                  <span className="text-[11px] text-slate-500 block font-mono">
                    초기 질량: {(molesA * currentReaction.reactantA.mw).toFixed(1)} g
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-bold">{currentReaction.reactantB.name} 초기 몰수</span>
                    <span className="font-mono text-teal-400 font-bold">{molesB} mol</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.5"
                    disabled={isPlayingReaction || reactionProgress > 0}
                    value={molesB}
                    onChange={(e) => setMolesB(parseFloat(e.target.value))}
                    className="w-full accent-teal-400"
                  />
                  <span className="text-[11px] text-slate-500 block font-mono">
                    초기 질량: {(molesB * currentReaction.reactantB.mw).toFixed(1)} g
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlayingReaction(!isPlayingReaction)}
                  className={`flex-1 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md ${
                    isPlayingReaction
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                      : 'bg-teal-500 hover:bg-teal-400 text-slate-950'
                  }`}
                >
                  {isPlayingReaction ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlayingReaction ? '반응 일시정지' : reactionProgress >= 100 ? '반응 완료 (다시 시작)' : '화학 반응 시작하기 ▶'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsPlayingReaction(false);
                    setReactionProgress(0);
                  }}
                  className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold flex items-center gap-1.5"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>초기화</span>
                </button>
              </div>
            </div>

            {/* Stoichiometry ICE Table & Real-time Analysis */}
            <div className="lg:col-span-5 space-y-4 bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-teal-400 flex items-center gap-1.5">
                    <Scale className="w-4 h-4" /> 반응 전-반응-반응 후 (ICE 표)
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    계수비 {currentReaction.reactantA.coeff} : {currentReaction.reactantB.coeff} : {currentReaction.productC.coeff}
                  </span>
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-xl border border-slate-800 text-xs">
                  <table className="w-full text-left font-mono">
                    <thead className="bg-slate-900 text-slate-300">
                      <tr>
                        <th className="p-2.5 font-semibold">구분</th>
                        <th className="p-2.5 text-sky-400 font-semibold">{currentReaction.reactantA.coeff}{currentReaction.reactantA.formula}</th>
                        <th className="p-2.5 text-red-400 font-semibold">+ {currentReaction.reactantB.coeff}{currentReaction.reactantB.formula}</th>
                        <th className="p-2.5 text-teal-400 font-semibold">→ {currentReaction.productC.coeff}{currentReaction.productC.formula}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-200">
                      <tr className="bg-slate-950">
                        <td className="p-2.5 font-bold text-slate-400">초기(I)</td>
                        <td className="p-2.5 text-sky-300">{molesA.toFixed(1)} mol</td>
                        <td className="p-2.5 text-red-300">{molesB.toFixed(1)} mol</td>
                        <td className="p-2.5 text-slate-500">0.0 mol</td>
                      </tr>
                      <tr className="bg-slate-900/60">
                        <td className="p-2.5 font-bold text-amber-400">변화(C)</td>
                        <td className="p-2.5 text-amber-300">-{reactedA.toFixed(1)} mol</td>
                        <td className="p-2.5 text-amber-300">-{reactedB.toFixed(1)} mol</td>
                        <td className="p-2.5 text-emerald-400">+{formedC.toFixed(1)} mol</td>
                      </tr>
                      <tr className="bg-teal-950/30 font-bold">
                        <td className="p-2.5 text-teal-300">반응후(E)</td>
                        <td className="p-2.5 text-sky-300">{remainingA.toFixed(1)} mol</td>
                        <td className="p-2.5 text-red-300">{remainingB.toFixed(1)} mol</td>
                        <td className="p-2.5 text-teal-300">{formedC.toFixed(1)} mol</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Analysis Box */}
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">한계 반응물 (Limiting Reagent):</span>
                    <span className="font-bold text-amber-400">{limitingReagent}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">생성된 {currentReaction.productC.name} 질량:</span>
                    <span className="font-bold text-teal-300 font-mono">{(formedC * currentReaction.productC.mw).toFixed(1)} g</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">반응 전후 총 질량 보존:</span>
                    <span className="font-bold text-white font-mono">
                      {(molesA * currentReaction.reactantA.mw + molesB * currentReaction.reactantB.mw).toFixed(1)} g = {(remainingA * currentReaction.reactantA.mw + remainingB * currentReaction.reactantB.mw + formedC * currentReaction.productC.mw).toFixed(1)} g
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-teal-950/40 border border-teal-800/40 text-[11px] text-teal-200">
                💡 <strong>계수비의 의미:</strong> 화학 반응식의 계수비는 <strong>반응하는 몰수비 = 분자수비 = 기체 부피비</strong>와 정확히 일치합니다. (질량비는 계수에 분자량을 곱해 계산!)
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: 몰농도(M) & 0.1 M 표준 용액 제조 4단계 인터랙티브 */}
      {/* ========================================================================= */}
      {activeTab === 'molarity' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Solution Parameter Controls */}
            <div className="lg:col-span-5 bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-teal-300 flex items-center gap-2">
                <FlaskConical className="w-4 h-4" /> 제조할 표준 용액 목표 설정
              </h3>

              {/* Solute Selection */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-300 font-medium">용질 물질 선택</label>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(soluteOptions) as (keyof typeof soluteOptions)[]).map((key) => {
                    const opt = soluteOptions[key];
                    const isSel = soluteType === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setSoluteType(key)}
                        className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                          isSel
                            ? 'bg-teal-950 border-teal-400 text-teal-300 font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <div>{opt.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">화학식량: {opt.mw} g/mol</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Target Molarity Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-bold">목표 몰농도 (M)</span>
                  <span className="font-mono text-teal-400 text-base font-black">{targetMolarity.toFixed(2)} M (mol/L)</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="1.0"
                  step="0.05"
                  value={targetMolarity}
                  onChange={(e) => setTargetMolarity(parseFloat(e.target.value))}
                  className="w-full accent-teal-400"
                />
              </div>

              {/* Flask Volume Selection */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-300 font-medium">부피 플라스크 규격 (V)</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[100, 250, 500, 1000].map((vol) => (
                    <button
                      key={vol}
                      onClick={() => setFlaskVolume(vol)}
                      className={`py-2 rounded-xl text-xs font-mono font-bold border transition-colors ${
                        flaskVolume === vol
                          ? 'bg-teal-500 text-slate-950 border-teal-400 shadow-sm'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {vol} mL
                    </button>
                  ))}
                </div>
              </div>

              {/* Auto Calculated Requirement Card */}
              <div className="p-4 rounded-xl bg-slate-900 border border-teal-500/30 space-y-1">
                <span className="text-[11px] text-slate-400 block">필요한 용질 질량 계산:</span>
                <div className="text-xl font-black text-teal-300 font-mono">
                  {requiredMass.toFixed(3)} g
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
                  = {targetMolarity} M × {(flaskVolume / 1000).toFixed(2)} L × {activeSolute.mw} g/mol
                </p>
              </div>
            </div>

            {/* Right Column: 4-Step Interactive Volumetric Flask Guide */}
            <div className="lg:col-span-7 bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white flex items-center gap-2">
                    <Beaker className="w-4 h-4 text-teal-400" /> 표준 용액 제조 4단계 실험 과정
                  </span>
                  <span className="text-xs font-mono text-teal-400">
                    현재 단계: {currentStep} / 4단계
                  </span>
                </div>

                {/* Step Selector Pills */}
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { step: 1, title: '1. 저울 칭량' },
                    { step: 2, title: '2. 비커 용해' },
                    { step: 3, title: '3. 플라스크 주입' },
                    { step: 4, title: '4. 눈금선 혼합' }
                  ].map((s) => (
                    <button
                      key={s.step}
                      onClick={() => setCurrentStep(s.step)}
                      className={`p-2 rounded-xl text-xs font-bold border transition-all text-center ${
                        currentStep === s.step
                          ? 'bg-teal-500 text-slate-950 border-teal-400 shadow-md'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {s.title}
                    </button>
                  ))}
                </div>

                {/* Step Content Visualizer */}
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 min-h-[160px] flex flex-col justify-center">
                  {currentStep === 1 && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-teal-300 flex items-center gap-2">
                        ⚖️ [1단계] 전자저울로 용질 정확히 칭량하기
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        유산지를 전자저울에 올리고 영점(Tare)을 맞춘 후, 약숟가락으로 <strong>{activeSolute.name} {requiredMass.toFixed(3)}g</strong>을 정밀하게 측정합니다.
                      </p>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-teal-300 flex items-center gap-2">
                        🧪 [2단계] 비커에서 소량의 증류수로 용해하기
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        칭량한 용질을 비커에 넣고 증류수 약 50~100 mL를 부은 뒤 유리 막대로 저어 완전히 녹입니다. (부피 플라스크에 고체를 직접 넣지 않습니다!)
                      </p>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-teal-300 flex items-center gap-2">
                        ⚗️ [3단계] 깔때기로 부피 플라스크에 넣고 씻기병으로 헹구기
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        비커의 용액을 깔때기를 이용해 <strong>{flaskVolume} mL 부피 플라스크</strong>에 붓고, 비커와 깔때기에 묻은 잔여 용질을 씻기병으로 2~3회 헹구어 모두 넣습니다.
                      </p>
                    </div>
                  )}

                  {currentStep === 4 && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-teal-300 flex items-center gap-2">
                        🌟 [4단계] 표시선(메니스커스)까지 증류수 채우고 균일 혼합하기
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        증류수를 표시선 바로 아래까지 채운 뒤 스포이트로 눈금선(메니스커스 아랫부분)에 정확히 맞춥니다. 마개를 닫고 위아래로 뒤집어 <strong>{targetMolarity} M 표준 용액</strong>을 완성합니다!
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Step Navigation Controls */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <button
                  disabled={currentStep <= 1}
                  onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 disabled:opacity-30"
                >
                  ◀ 이전 단계
                </button>
                <button
                  disabled={currentStep >= 4}
                  onClick={() => setCurrentStep(prev => Math.min(4, prev + 1))}
                  className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-md disabled:opacity-30 flex items-center gap-1"
                >
                  <span>다음 단계</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
