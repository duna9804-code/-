import React, { useState, useEffect, useRef } from 'react';
import { RotateCw, Sparkles, HelpCircle, Eye, EyeOff, Layers, Info, CheckCircle2 } from 'lucide-react';

interface MoleculePreset {
  name: string;
  formula: string;
  centerAtom: string;
  surroundAtom: string;
  bondingPairs: number;
  lonePairs: number;
  electronGeometry: string;
  molecularShape: string;
  bondAngle: string;
  isPolar: boolean;
  dipoleDirection: string;
  description: string;
  hybridization: string;
  color: string;
}

const PRESETS: MoleculePreset[] = [
  {
    name: '메테인 (Methane)',
    formula: 'CH₄',
    centerAtom: 'C',
    surroundAtom: 'H',
    bondingPairs: 4,
    lonePairs: 0,
    electronGeometry: '정사면체 (Tetrahedral)',
    molecularShape: '정사면체 (Tetrahedral)',
    bondAngle: '109.5°',
    isPolar: false,
    dipoleDirection: '대칭으로 상쇄 (μ = 0)',
    description: '4개의 공유 전자쌍이 3차원 공간에서 서로 가장 멀리 떨어져 109.5°의 정사면체를 이룹니다.',
    hybridization: 'sp³',
    color: '#3b82f6'
  },
  {
    name: '암모니아 (Ammonia)',
    formula: 'NH₃',
    centerAtom: 'N',
    surroundAtom: 'H',
    bondingPairs: 3,
    lonePairs: 1,
    electronGeometry: '사면체형',
    molecularShape: '삼각뿔 (Trigonal Pyramidal)',
    bondAngle: '107.0°',
    isPolar: true,
    dipoleDirection: '질소 원자 방향으로 강한 극성 (μ > 0)',
    description: '질소의 비공유 전자쌍 1개가 공유 전자쌍 3개를 강하게 밀어내어 결합각이 107°로 좁아집니다.',
    hybridization: 'sp³',
    color: '#8b5cf6'
  },
  {
    name: '물 (Water)',
    formula: 'H₂O',
    centerAtom: 'O',
    surroundAtom: 'H',
    bondingPairs: 2,
    lonePairs: 2,
    electronGeometry: '사면체형',
    molecularShape: '굽은형 (Bent)',
    bondAngle: '104.5°',
    isPolar: true,
    dipoleDirection: '산소 원자 방향 (μ = 1.85 D)',
    description: '비공유 전자쌍 2개의 강력한 반발력으로 인해 결합각이 104.5°까지 축소되며 강한 극성을 띱니다.',
    hybridization: 'sp³',
    color: '#06b6d4'
  },
  {
    name: '이산화 탄소 (Carbon Dioxide)',
    formula: 'CO₂',
    centerAtom: 'C',
    surroundAtom: 'O',
    bondingPairs: 2, // 2 groups of double bonds
    lonePairs: 0,
    electronGeometry: '선형 (Linear)',
    molecularShape: '선형 (Linear)',
    bondAngle: '180.0°',
    isPolar: false,
    dipoleDirection: '양쪽 산소 방향으로 상쇄 (μ = 0)',
    description: '탄소와 두 산소 원자 사이의 이중 결합 2개가 반대 방향으로 위치하여 180° 선형 구조를 형성합니다.',
    hybridization: 'sp',
    color: '#64748b'
  },
  {
    name: '삼불화 붕소 (Boron Trifluoride)',
    formula: 'BF₃',
    centerAtom: 'B',
    surroundAtom: 'F',
    bondingPairs: 3,
    lonePairs: 0,
    electronGeometry: '평면삼각형 (Trigonal Planar)',
    molecularShape: '평면삼각형 (Trigonal Planar)',
    bondAngle: '120.0°',
    isPolar: false,
    dipoleDirection: '3방향 대칭 상쇄 (μ = 0)',
    description: '중심 붕소 원자가 옥텟을 채우지 않는 결손 화합물로, 완벽한 120° 평면 삼각형을 이룹니다.',
    hybridization: 'sp²',
    color: '#10b981'
  },
  {
    name: '육불화 황 (Sulfur Hexafluoride)',
    formula: 'SF₆',
    centerAtom: 'S',
    surroundAtom: 'F',
    bondingPairs: 6,
    lonePairs: 0,
    electronGeometry: '정팔면체 (Octahedral)',
    molecularShape: '정팔면체 (Octahedral)',
    bondAngle: '90.0° / 180.0°',
    isPolar: false,
    dipoleDirection: '모든 방향 상쇄 (μ = 0)',
    description: '중심 황 원자가 확장 옥텟을 형성하여 6개의 F 원자와 완벽한 정팔면체 구조를 만듭니다.',
    hybridization: 'sp³d²',
    color: '#f59e0b'
  }
];

export const VseprSimulator: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<MoleculePreset>(PRESETS[0]);
  const [bondingPairs, setBondingPairs] = useState<number>(4);
  const [lonePairs, setLonePairs] = useState<number>(0);
  const [showLonePairs, setShowLonePairs] = useState<boolean>(true);
  const [showDipole, setShowDipole] = useState<boolean>(true);
  const [showAngles, setShowAngles] = useState<boolean>(true);
  const [rotX, setRotX] = useState<number>(25);
  const [rotY, setRotY] = useState<number>(35);
  const [isAutoRotate, setIsAutoRotate] = useState<boolean>(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const lastMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Handle Preset change
  const applyPreset = (preset: MoleculePreset) => {
    setSelectedPreset(preset);
    setBondingPairs(preset.bondingPairs);
    setLonePairs(preset.lonePairs);
  };

  // Derive geometry based on bonding and lone pairs
  const stericNumber = bondingPairs + lonePairs;
  
  let currentShapeName = selectedPreset.molecularShape;
  let currentAngle = selectedPreset.bondAngle;
  let currentPolar = selectedPreset.isPolar;

  if (bondingPairs === 4 && lonePairs === 0) {
    currentShapeName = '정사면체 (Tetrahedral)';
    currentAngle = '109.5°';
    currentPolar = false;
  } else if (bondingPairs === 3 && lonePairs === 1) {
    currentShapeName = '삼각뿔 (Trigonal Pyramidal)';
    currentAngle = '107.0°';
    currentPolar = true;
  } else if (bondingPairs === 2 && lonePairs === 2) {
    currentShapeName = '굽은형 (Bent)';
    currentAngle = '104.5°';
    currentPolar = true;
  } else if (bondingPairs === 2 && lonePairs === 0) {
    currentShapeName = '선형 (Linear)';
    currentAngle = '180.0°';
    currentPolar = false;
  } else if (bondingPairs === 3 && lonePairs === 0) {
    currentShapeName = '평면삼각형 (Trigonal Planar)';
    currentAngle = '120.0°';
    currentPolar = false;
  } else if (bondingPairs === 2 && lonePairs === 1) {
    currentShapeName = '굽은형 (Bent)';
    currentAngle = '< 120° (~118°)';
    currentPolar = true;
  } else if (bondingPairs === 5 && lonePairs === 0) {
    currentShapeName = '삼각쌍뿔 (Trigonal Bipyramidal)';
    currentAngle = '90° / 120°';
    currentPolar = false;
  } else if (bondingPairs === 6 && lonePairs === 0) {
    currentShapeName = '정팔면체 (Octahedral)';
    currentAngle = '90° / 180°';
    currentPolar = false;
  }

  // Animation frame loop for 3D render
  useEffect(() => {
    let animId: number;

    const render = () => {
      if (isAutoRotate && !isDraggingRef.current) {
        setRotY(prev => (prev + 0.6) % 360);
      }

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Draw soft background grid / aura
      const grad = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, width * 0.5);
      grad.addColorStop(0, 'rgba(59, 130, 246, 0.08)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // 3D rotation math helper
      const radX = (rotX * Math.PI) / 180;
      const radY = (rotY * Math.PI) / 180;

      const project3D = (x: number, y: number, z: number, scale = 110) => {
        // Rotate around Y axis
        const x1 = x * Math.cos(radY) + z * Math.sin(radY);
        const y1 = y;
        const z1 = -x * Math.sin(radY) + z * Math.cos(radY);

        // Rotate around X axis
        const x2 = x1;
        const y2 = y1 * Math.cos(radX) - z1 * Math.sin(radX);
        const z2 = y1 * Math.sin(radX) + z1 * Math.cos(radX);

        // Perspective projection
        const fov = 400;
        const distance = fov + z2 * 0.8;
        const projScale = fov / distance;

        return {
          px: centerX + x2 * scale * projScale,
          py: centerY + y2 * scale * projScale,
          pz: z2,
          projScale
        };
      };

      // Determine 3D vectors for atoms & lone pairs based on steric number and counts
      type NodeItem = {
        type: 'atom' | 'lone';
        x: number;
        y: number;
        z: number;
        label: string;
        color: string;
      };

      const nodes: NodeItem[] = [];

      if (stericNumber === 2) {
        // Linear: 180°
        nodes.push({ type: 'atom', x: -1, y: 0, z: 0, label: selectedPreset.surroundAtom, color: '#10b981' });
        nodes.push({ type: 'atom', x: 1, y: 0, z: 0, label: selectedPreset.surroundAtom, color: '#10b981' });
      } else if (stericNumber === 3) {
        // Trigonal Planar: 120°
        const bCount = bondingPairs;
        const lCount = lonePairs;
        const angles = [90, 210, 330];
        let bLeft = bCount;
        angles.forEach((deg) => {
          const rad = (deg * Math.PI) / 180;
          const nx = Math.cos(rad);
          const ny = Math.sin(rad);
          if (bLeft > 0) {
            nodes.push({ type: 'atom', x: nx, y: ny, z: 0, label: selectedPreset.surroundAtom, color: '#10b981' });
            bLeft--;
          } else if (lCount > 0) {
            nodes.push({ type: 'lone', x: nx, y: ny, z: 0, label: '••', color: '#ec4899' });
          }
        });
      } else if (stericNumber === 4) {
        // Tetrahedral geometry: 109.5°
        // Standard tetrahedral vertices: (1,1,1), (-1,-1,1), (-1,1,-1), (1,-1,-1) normalized
        const tet = [
          { x: 0, y: -1, z: 0 },
          { x: Math.sqrt(8/9), y: 1/3, z: 0 },
          { x: -Math.sqrt(2/9), y: 1/3, z: Math.sqrt(2/3) },
          { x: -Math.sqrt(2/9), y: 1/3, z: -Math.sqrt(2/3) }
        ];

        let bLeft = bondingPairs;
        let lLeft = lonePairs;

        tet.forEach((pt, i) => {
          if (i === 0 && lLeft > 0) {
            nodes.push({ type: 'lone', x: pt.x, y: pt.y, z: pt.z, label: '••', color: '#ec4899' });
            lLeft--;
          } else if (i === 1 && lLeft > 0) {
            nodes.push({ type: 'lone', x: pt.x, y: pt.y, z: pt.z, label: '••', color: '#ec4899' });
            lLeft--;
          } else if (bLeft > 0) {
            nodes.push({ type: 'atom', x: pt.x, y: pt.y, z: pt.z, label: selectedPreset.surroundAtom, color: '#10b981' });
            bLeft--;
          } else {
            nodes.push({ type: 'lone', x: pt.x, y: pt.y, z: pt.z, label: '••', color: '#ec4899' });
          }
        });
      } else if (stericNumber === 5) {
        // Trigonal Bipyramidal
        nodes.push({ type: 'atom', x: 0, y: -1.2, z: 0, label: 'F', color: '#f59e0b' });
        nodes.push({ type: 'atom', x: 0, y: 1.2, z: 0, label: 'F', color: '#f59e0b' });
        nodes.push({ type: 'atom', x: 1, y: 0, z: 0, label: 'F', color: '#10b981' });
        nodes.push({ type: 'atom', x: -0.5, y: 0, z: 0.866, label: 'F', color: '#10b981' });
        nodes.push({ type: 'atom', x: -0.5, y: 0, z: -0.866, label: 'F', color: '#10b981' });
      } else if (stericNumber === 6) {
        // Octahedral
        nodes.push({ type: 'atom', x: 1, y: 0, z: 0, label: 'F', color: '#f59e0b' });
        nodes.push({ type: 'atom', x: -1, y: 0, z: 0, label: 'F', color: '#f59e0b' });
        nodes.push({ type: 'atom', x: 0, y: 1, z: 0, label: 'F', color: '#f59e0b' });
        nodes.push({ type: 'atom', x: 0, y: -1, z: 0, label: 'F', color: '#f59e0b' });
        nodes.push({ type: 'atom', x: 0, y: 0, z: 1, label: 'F', color: '#f59e0b' });
        nodes.push({ type: 'atom', x: 0, y: 0, z: -1, label: 'F', color: '#f59e0b' });
      }

      const centerProj = project3D(0, 0, 0);

      // Sort nodes by Z-depth for correct rendering order
      const projectedNodes = nodes.map(n => ({
        ...n,
        proj: project3D(n.x, n.y, n.z)
      })).sort((a, b) => a.proj.pz - b.proj.pz);

      // 1. Draw Bonds & Lone pair lobes
      projectedNodes.forEach(node => {
        if (node.type === 'atom') {
          // Draw chemical bond cylinder
          ctx.beginPath();
          ctx.moveTo(centerProj.px, centerProj.py);
          ctx.lineTo(node.proj.px, node.proj.py);
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 6 * node.proj.projScale;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Highlight
          ctx.beginPath();
          ctx.moveTo(centerProj.px, centerProj.py);
          ctx.lineTo(node.proj.px, node.proj.py);
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2 * node.proj.projScale;
          ctx.stroke();
        } else if (node.type === 'lone' && showLonePairs) {
          // Draw electron pair orbital balloon/cloud
          const midX = (centerProj.px + node.proj.px) / 2;
          const midY = (centerProj.py + node.proj.py) / 2;
          
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(
            midX, 
            midY, 
            28 * node.proj.projScale, 
            42 * node.proj.projScale, 
            Math.atan2(node.proj.py - centerProj.py, node.proj.px - centerProj.px) + Math.PI / 2, 
            0, 
            Math.PI * 2
          );
          ctx.fillStyle = 'rgba(236, 72, 153, 0.25)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(236, 72, 153, 0.6)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 4]);
          ctx.stroke();
          ctx.restore();
        }
      });

      // 2. Draw Dipole Moment Vector if polar
      if (showDipole && currentPolar) {
        ctx.save();
        ctx.beginPath();
        const dipoleEndX = centerProj.px;
        const dipoleEndY = centerProj.py - 90;
        ctx.moveTo(centerProj.px, centerProj.py + 40);
        ctx.lineTo(dipoleEndX, dipoleEndY);
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 3;
        ctx.setLineDash([6, 3]);
        ctx.stroke();

        // Arrow head
        ctx.beginPath();
        ctx.moveTo(dipoleEndX, dipoleEndY);
        ctx.lineTo(dipoleEndX - 8, dipoleEndY + 12);
        ctx.lineTo(dipoleEndX + 8, dipoleEndY + 12);
        ctx.closePath();
        ctx.fillStyle = '#dc2626';
        ctx.fill();

        // Plus cross for dipole positive tail
        ctx.beginPath();
        ctx.moveTo(centerProj.px - 6, centerProj.py + 30);
        ctx.lineTo(centerProj.px + 6, centerProj.py + 30);
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([]);
        ctx.stroke();

        ctx.fillStyle = '#dc2626';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('알짜 쌍극자 모멘트 μ > 0', dipoleEndX + 12, dipoleEndY + 4);
        ctx.restore();
      }

      // 3. Draw Central Atom
      const centerRadius = 26 * centerProj.projScale;
      const centerGrad = ctx.createRadialGradient(
        centerProj.px - centerRadius * 0.3,
        centerProj.py - centerRadius * 0.3,
        centerRadius * 0.1,
        centerProj.px,
        centerProj.py,
        centerRadius
      );
      centerGrad.addColorStop(0, '#60a5fa');
      centerGrad.addColorStop(1, selectedPreset.color);

      ctx.beginPath();
      ctx.arc(centerProj.px, centerProj.py, centerRadius, 0, Math.PI * 2);
      ctx.fillStyle = centerGrad;
      ctx.shadowColor = 'rgba(0,0,0,0.2)';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${Math.round(16 * centerProj.projScale)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(selectedPreset.centerAtom, centerProj.px, centerProj.py);

      // 4. Draw Surrounding Nodes (Atoms or Lone Pairs)
      projectedNodes.forEach(node => {
        if (node.type === 'atom') {
          const radius = 18 * node.proj.projScale;
          const atomGrad = ctx.createRadialGradient(
            node.proj.px - radius * 0.3,
            node.proj.py - radius * 0.3,
            radius * 0.1,
            node.proj.px,
            node.proj.py,
            radius
          );
          atomGrad.addColorStop(0, '#6ee7b7');
          atomGrad.addColorStop(1, node.color);

          ctx.beginPath();
          ctx.arc(node.proj.px, node.proj.py, radius, 0, Math.PI * 2);
          ctx.fillStyle = atomGrad;
          ctx.shadowColor = 'rgba(0,0,0,0.15)';
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;

          ctx.fillStyle = '#ffffff';
          ctx.font = `bold ${Math.round(13 * node.proj.projScale)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(node.label, node.proj.px, node.proj.py);
        } else if (node.type === 'lone' && showLonePairs) {
          // Lone pair electron dots
          ctx.fillStyle = '#db2777';
          ctx.font = `bold ${Math.round(16 * node.proj.projScale)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('••', node.proj.px, node.proj.py);
        }
      });

      // 5. Draw Angle Badge
      if (showAngles && projectedNodes.filter(n => n.type === 'atom').length >= 2) {
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.roundRect(centerX - 42, centerY + 65, 84, 26, 6);
        ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`결합각 ${currentAngle}`, centerX, centerY + 78);
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [selectedPreset, bondingPairs, lonePairs, showLonePairs, showDipole, showAngles, rotX, rotY, isAutoRotate, stericNumber, currentAngle, currentPolar]);

  // Mouse Drag to rotate 3D view
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    setIsAutoRotate(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastMousePosRef.current.x;
    const dy = e.clientY - lastMousePosRef.current.y;
    setRotY(prev => (prev + dx * 0.8) % 360);
    setRotX(prev => Math.max(-80, Math.min(80, prev - dy * 0.8)));
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      {/* Top Header */}
      <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-600 text-white">
              VSEPR 시뮬레이터
            </span>
            <span className="text-xs text-slate-500 font-mono">3단원 화학 결합과 분자의 세계</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">
            분자 3D 기하 구조 & 전자쌍 반발 원리
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="vsepr-autorotate-btn"
            onClick={() => setIsAutoRotate(!isAutoRotate)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-colors ${
              isAutoRotate ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-600'
            }`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${isAutoRotate ? 'animate-spin' : ''}`} />
            3D 자동 회전
          </button>
          <button
            id="vsepr-reset-btn"
            onClick={() => { setRotX(25); setRotY(35); }}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          >
            각도 초기화
          </button>
        </div>
      </div>

      {/* Preset Pills */}
      <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/70 flex items-center gap-2 overflow-x-auto">
        <span className="text-xs font-semibold text-slate-500 shrink-0">대표 분자 프리셋:</span>
        {PRESETS.map((p) => (
          <button
            key={p.formula}
            id={`preset-btn-${p.formula}`}
            onClick={() => applyPreset(p)}
            className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-all ${
              selectedPreset.formula === p.formula
                ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-200'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {p.formula} ({p.name.split(' ')[0]})
          </button>
        ))}
      </div>

      {/* Main Simulation Viewport & Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
        {/* Left: 3D Interactive Canvas */}
        <div className="lg:col-span-7 p-4 flex flex-col items-center justify-center bg-slate-900/5 relative min-h-[420px]">
          <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-200 text-xs shadow-sm">
            <span className="text-slate-500">마우스 드래그:</span> <span className="font-semibold text-slate-800">3D 각도 회전</span>
          </div>

          <canvas
            ref={canvasRef}
            width={520}
            height={380}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="w-full max-w-[520px] h-[380px] cursor-grab active:cursor-grabbing rounded-xl"
          />

          {/* Toggle Switches Overlay */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-white px-2.5 py-1 rounded-md border border-slate-200 cursor-pointer hover:bg-slate-50">
              <input
                type="checkbox"
                checked={showLonePairs}
                onChange={e => setShowLonePairs(e.target.checked)}
                className="rounded text-pink-600 focus:ring-pink-500"
              />
              <span className="text-pink-600 font-bold">••</span> 비공유 전자쌍 궤도
            </label>

            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-white px-2.5 py-1 rounded-md border border-slate-200 cursor-pointer hover:bg-slate-50">
              <input
                type="checkbox"
                checked={showDipole}
                onChange={e => setShowDipole(e.target.checked)}
                className="rounded text-rose-600 focus:ring-rose-500"
              />
              <span className="text-rose-600 font-bold">→</span> 쌍극자 모멘트 벡터
            </label>

            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-white px-2.5 py-1 rounded-md border border-slate-200 cursor-pointer hover:bg-slate-50">
              <input
                type="checkbox"
                checked={showAngles}
                onChange={e => setShowAngles(e.target.checked)}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="text-blue-600 font-bold">∠</span> 결합각 표시
            </label>
          </div>
        </div>

        {/* Right: Structural Analysis & Custom Sliders */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-white space-y-6">
          {/* Info Card */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">분자 기하 구조 분석</span>
                <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mt-0.5">
                  {selectedPreset.formula}
                  <span className="text-sm font-normal text-slate-500">({selectedPreset.name})</span>
                </h3>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                currentPolar ? 'bg-rose-100 text-rose-700 border border-rose-200' : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
              }`}>
                {currentPolar ? '극성 분자 (Polar)' : '무극성 분자 (Non-polar)'}
              </span>
            </div>

            {/* Geometry Spec Grid */}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-500 block">입체수 (SN)</span>
                <span className="font-bold text-slate-900 text-sm">{stericNumber} ({selectedPreset.hybridization})</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-500 block">결합각 (Bond Angle)</span>
                <span className="font-bold text-blue-600 text-sm">{currentAngle}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-500 block">전자쌍 기하 형태</span>
                <span className="font-semibold text-slate-800">{selectedPreset.electronGeometry}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-500 block">실제 분자 모양</span>
                <span className="font-bold text-indigo-700">{currentShapeName}</span>
              </div>
            </div>

            {/* Sliders for Custom Exploration */}
            <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-blue-600" />
                전자쌍 수 실시간 조작 (VSEPR 반발 테스트)
              </span>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600">공유 전자쌍 수 (Bonding Pairs):</span>
                  <span className="font-bold text-emerald-600">{bondingPairs} 쌍</span>
                </div>
                <input
                  id="vsepr-bonding-slider"
                  type="range"
                  min={2}
                  max={6}
                  value={bondingPairs}
                  onChange={e => setBondingPairs(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600">비공유 전자쌍 수 (Lone Pairs):</span>
                  <span className="font-bold text-pink-600">{lonePairs} 쌍</span>
                </div>
                <input
                  id="vsepr-lone-slider"
                  type="range"
                  min={0}
                  max={2}
                  value={lonePairs}
                  onChange={e => setLonePairs(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-pink-600"
                />
              </div>
            </div>

            {/* Explanation box */}
            <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 text-xs text-slate-700 leading-relaxed">
              <div className="font-bold text-blue-900 flex items-center gap-1 mb-1">
                <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                선생님의 핵심 개념 코칭
              </div>
              {selectedPreset.description}
            </div>
          </div>

          {/* Quick Exam Tip */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              반발력: 비공유-비공유 &gt; 비공유-공유 &gt; 공유-공유
            </span>
            <span className="font-mono text-slate-400">CH₄ &gt; NH₃ &gt; H₂O</span>
          </div>
        </div>
      </div>
    </div>
  );
};
