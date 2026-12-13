import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  PenTool,
  Sparkles,
  Sliders,
  Download,
  Code2,
  Copy,
  Check,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Layers,
  Plus,
  Trash2,
  Grid,
  Eye,
  EyeOff,
  Repeat,
  Zap,
  Maximize2,
} from 'lucide-react';

// ============================================================================
// 1. CONSTANTS, PALETTES, BACKDROP THEMES & INITIAL VECTOR COMPOSITIONS
// ============================================================================

const GRADIENT_PALETTES = [
  {
    id: 'cyber-indigo',
    name: 'Cyber Indigo & Cyan',
    colors: ['#6366F1', '#38BDF8', '#34D399'],
    spark: '#7DD3FC',
  },
  {
    id: 'emerald-pulse',
    name: 'Electric Emerald Pulse',
    colors: ['#10B981', '#22D3EE', '#A7F3D0'],
    spark: '#6EE7B7',
  },
  {
    id: 'solar-amber',
    name: 'Solar Amber & Rose',
    colors: ['#F59E0B', '#F43F5E', '#C084FC'],
    spark: '#FDE047',
  },
  {
    id: 'mono-laser',
    name: 'Monochrome Laser White',
    colors: ['#FAFAFA', '#94A3B8', '#38BDF8'],
    spark: '#FFFFFF',
  },
  {
    id: 'cobalt-ink',
    name: 'Editorial Cobalt Ink',
    colors: ['#1D4ED8', '#0F172A', '#0284C7'],
    spark: '#38BDF8',
  },
];

const BACKDROP_THEMES = [
  {
    id: 'obsidian',
    name: 'Obsidian Vector Studio',
    shortName: 'Obsidian',
    isDark: true,
    appBg: 'bg-[#07090F]',
    panelBg: 'bg-[#0D1019]',
    panelAlt: 'bg-[#141926]',
    artboardBg: '#090C14',
    gridMinor: 'rgba(148, 163, 184, 0.055)',
    gridMajor: 'rgba(148, 163, 184, 0.14)',
    crosshair: 'rgba(99, 102, 241, 0.35)',
    border: 'border-white/[0.08]',
    borderStrong: 'border-white/[0.16]',
    text: 'text-slate-100',
    textMuted: 'text-slate-400',
    textSubtle: 'text-slate-500',
  },
  {
    id: 'figma-light',
    name: 'Figma Precision Light',
    shortName: 'Figma Light',
    isDark: false,
    appBg: 'bg-[#F1F5F9]',
    panelBg: 'bg-white',
    panelAlt: 'bg-[#F8FAFC]',
    artboardBg: '#FFFFFF',
    gridMinor: 'rgba(15, 23, 42, 0.05)',
    gridMajor: 'rgba(15, 23, 42, 0.13)',
    crosshair: 'rgba(37, 99, 235, 0.32)',
    border: 'border-slate-200',
    borderStrong: 'border-slate-300',
    text: 'text-slate-900',
    textMuted: 'text-slate-600',
    textSubtle: 'text-slate-400',
  },
  {
    id: 'blueprint',
    name: 'Midnight Blueprint',
    shortName: 'Blueprint',
    isDark: true,
    appBg: 'bg-[#051024]',
    panelBg: 'bg-[#081733]',
    panelAlt: 'bg-[#0D2147]',
    artboardBg: '#06132B',
    gridMinor: 'rgba(56, 189, 248, 0.075)',
    gridMajor: 'rgba(56, 189, 248, 0.2)',
    crosshair: 'rgba(56, 189, 248, 0.45)',
    border: 'border-sky-400/15',
    borderStrong: 'border-sky-400/30',
    text: 'text-sky-50',
    textMuted: 'text-sky-200/75',
    textSubtle: 'text-sky-300/45',
  },
];

// Multi-layered 6-path geometric AI crest (viewBox 0 0 600 420)
const EMBLEM_LAYERS = [
  {
    id: 'outer-shield',
    name: 'Outer Shield',
    d: 'M 300 48 L 432 124 L 432 276 L 300 352 L 168 276 L 168 124 Z',
    fallbackLength: 912,
    fillOpacity: 0.05,
  },
  {
    id: 'neural-core',
    name: 'Neural Core',
    d: 'M 300 108 L 378 200 L 300 292 L 222 200 Z',
    fallbackLength: 484,
    fillOpacity: 0.1,
  },
  {
    id: 'orbital-ring',
    name: 'Orbital Ring',
    d: 'M 134 200 C 134 148, 466 148, 466 200 C 466 252, 134 252, 134 200 Z',
    fallbackLength: 710,
    fillOpacity: 0,
  },
  {
    id: 'quantum-nodes',
    name: 'Quantum Nodes',
    d: 'M 300 148 A 52 52 0 1 1 299.9 148 M 300 182 A 18 18 0 1 0 300.1 182',
    fallbackLength: 440,
    fillOpacity: 0.08,
  },
  {
    id: 'accent-rays',
    name: 'Accent Rays',
    d: 'M 300 48 L 300 108 M 432 124 L 378 200 M 432 276 L 378 200 M 300 352 L 300 292 M 168 276 L 222 200 M 168 124 L 222 200',
    fallbackLength: 520,
    fillOpacity: 0,
  },
  {
    id: 'base-frame',
    name: 'Base Frame',
    d: 'M 110 382 L 210 382 M 245 382 L 355 382 M 390 382 L 490 382 M 110 38 L 146 38 L 146 74 M 490 38 L 454 38 L 454 74',
    fallbackLength: 464,
    fillOpacity: 0,
  },
];

// Initial Cubic-Bezier Sculptor Anchor Nodes
const INITIAL_BEZIER_NODES = [
  {
    id: 'n1',
    x: 130,
    y: 250,
    hInX: 100,
    hInY: 310,
    hOutX: 165,
    hOutY: 130,
  },
  {
    id: 'n2',
    x: 300,
    y: 120,
    hInX: 230,
    hInY: 120,
    hOutX: 370,
    hOutY: 120,
  },
  {
    id: 'n3',
    x: 470,
    y: 250,
    hInX: 435,
    hInY: 130,
    hOutX: 500,
    hOutY: 310,
  },
  {
    id: 'n4',
    x: 300,
    y: 320,
    hInX: 380,
    hInY: 320,
    hOutX: 220,
    hOutY: 320,
  },
];

const DEFAULT_STUDIO_CONFIG = {
  mode: 'emblem', // 'emblem' | 'bezier' | 'morph' | 'ribbon'
  paletteId: 'cyber-indigo',
  backdropId: 'obsidian',
  strokeWidth: 3.5,
  linecap: 'round', // 'round' | 'square'
  glowBloom: 68,
  speed: 1.0,
  staggerMs: 140,
  lobes: 6,
  turbulence: 45,
  snapToGrid: true,
  showGrid: true,
  soundEnabled: true,
};

// ============================================================================
// 2. NATIVE WEB AUDIO CAD PRECISION SYNTHESIZER
// ============================================================================

function useCadAudio(enabled) {
  const ctxRef = useRef(null);

  const playTick = useCallback(
    (type = 'snap') => {
      if (!enabled || typeof window === 'undefined') return;
      try {
        if (!ctxRef.current) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) ctxRef.current = new AudioCtx();
        }
        const ctx = ctxRef.current;
        if (!ctx) return;
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        if (type === 'snap') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(1180, now);
          osc.frequency.exponentialRampToValueAtTime(420, now + 0.022);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
        } else if (type === 'scrub') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(720, now);
          osc.frequency.exponentialRampToValueAtTime(520, now + 0.016);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
        } else if (type === 'export') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(587.33, now);
          osc.frequency.setValueAtTime(880, now + 0.065);
          osc.frequency.setValueAtTime(1174.66, now + 0.13);
          gain.gain.setValueAtTime(0.075, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(540, now);
          osc.frequency.exponentialRampToValueAtTime(840, now + 0.04);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        }

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      } catch {
        // Ignore browser autoplay restrictions until user interaction
      }
    },
    [enabled]
  );

  return { playTick };
}

// ============================================================================
// 3. GEOMETRY HELPERS (SAFE SVG LENGTHS, BEZIER BUILDER, FOURIER MORPH, RIBBON)
// ============================================================================

function buildClosedBezierPath(nodes) {
  if (!nodes || nodes.length < 2) return '';
  const parts = [`M ${Math.round(nodes[0].x)} ${Math.round(nodes[0].y)}`];
  for (let i = 0; i < nodes.length; i++) {
    const curr = nodes[i];
    const next = nodes[(i + 1) % nodes.length];
    parts.push(
      `C ${Math.round(curr.hOutX)} ${Math.round(curr.hOutY)}, ${Math.round(
        next.hInX
      )} ${Math.round(next.hInY)}, ${Math.round(next.x)} ${Math.round(next.y)}`
    );
  }
  parts.push('Z');
  return parts.join(' ');
}

function buildPolarMorphPath(cx, cy, baseRadius, lobes, turbulence, phase, morphFactor) {
  const samples = 120;
  const pts = [];
  const turbScale = (turbulence / 100) * 34;

  for (let i = 0; i < samples; i++) {
    const theta = (i / samples) * Math.PI * 2;
    // Shape A: Symmetric harmonic star/flower
    const waveA =
      Math.cos(lobes * theta + phase) * turbScale * 0.72 +
      Math.sin((lobes + 2) * theta - phase * 0.8) * (turbScale * 0.28);
    // Shape B: Phase-shifted organic super-ellipse wave
    const waveB =
      Math.sin(Math.max(3, lobes - 1) * theta - phase * 1.2) * turbScale * 0.82 +
      Math.cos((lobes * 2) * theta + phase) * (turbScale * 0.25);

    const r = baseRadius + waveA * (1 - morphFactor) + waveB * morphFactor;
    const x = cx + Math.cos(theta) * r;
    const y = cy + Math.sin(theta) * r;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  pts.push('Z');
  return pts.join(' ');
}

function buildCalligraphyRibbonPath(phase, amplitudeScale, verticalOffset = 0, freqShift = 0) {
  const startX = 76;
  const endX = 524;
  const steps = 64;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = startX + u * (endX - startX);
    const envelope = Math.sin(u * Math.PI); // Smooth tapered ends
    const y =
      210 +
      verticalOffset +
      envelope *
        amplitudeScale *
        (Math.sin(u * (5.2 + freqShift) + phase) * 0.68 +
          Math.cos(u * 9.5 - phase * 1.35) * 0.32);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

// Smooth cubic ease-in-out
function easeInOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

// ============================================================================
// 4. EXPORT <ANIMATEDVECTOR /> JSX & STANDALONE SVG MODAL
// ============================================================================

function ExportVectorModal({
  isOpen,
  onClose,
  config,
  palette,
  activeLayers,
  bezierNodes,
  playTick,
}) {
  const [tab, setTab] = useState('jsx'); // 'jsx' | 'svg'
  const [copied, setCopied] = useState(false);

  const exportPaths = useMemo(() => {
    if (config.mode === 'bezier') {
      return [
        {
          id: 'sculpted-bezier',
          name: 'Sculpted Bezier Curve',
          d: buildClosedBezierPath(bezierNodes),
          length: 920,
        },
      ];
    }
    if (config.mode === 'morph') {
      return [
        {
          id: 'harmonic-morph',
          name: 'Harmonic Liquid Shape',
          d: buildPolarMorphPath(300, 210, 126, config.lobes, config.turbulence, 0.4, 0.5),
          length: 880,
        },
      ];
    }
    if (config.mode === 'ribbon') {
      return [
        {
          id: 'ribbon-primary',
          name: 'Calligraphy Primary',
          d: buildCalligraphyRibbonPath(0.6, 86, 0, 0),
          length: 690,
        },
        {
          id: 'ribbon-echo',
          name: 'Calligraphy Echo',
          d: buildCalligraphyRibbonPath(1.2, 62, 14, 0.6),
          length: 640,
        },
      ];
    }
    return activeLayers.map((l) => ({
      id: l.id,
      name: l.name,
      d: l.d,
      length: l.fallbackLength,
    }));
  }, [config.mode, config.lobes, config.turbulence, activeLayers, bezierNodes]);

  const standaloneSvgCode = useMemo(() => {
    const stdDev = ((config.glowBloom / 100) * 7.5).toFixed(1);
    const durationSec = (2.4 / config.speed).toFixed(2);
    const staggerSec = (config.staggerMs / 1000).toFixed(2);

    const styleRules = exportPaths
      .map(
        (p, idx) => `    .vf-path-${idx} {
      stroke-dasharray: ${p.length};
      stroke-dashoffset: ${p.length};
      animation: vf-draw ${durationSec}s cubic-bezier(0.22, 1, 0.36, 1) ${(
          idx * Number(staggerSec)
        ).toFixed(2)}s infinite alternate;
    }`
      )
      .join('\n');

    const pathNodes = exportPaths
      .map(
        (p, idx) =>
          `  <!-- ${p.name} -->\n  <path class="vf-path-${idx}" d="${p.d}" fill="none" stroke="url(#vf-grad)" stroke-width="${config.strokeWidth}" stroke-linecap="${config.linecap}" stroke-linejoin="round" />`
      )
      .join('\n');

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420" width="600" height="420">
  <defs>
    <linearGradient id="vf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.colors[0]}" />
      <stop offset="50%" stop-color="${palette.colors[1]}" />
      <stop offset="100%" stop-color="${palette.colors[2]}" />
    </linearGradient>
    <filter id="vf-glow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="${stdDev}" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
  <style>
${styleRules}
    @keyframes vf-draw {
      0% { stroke-dashoffset: var(--len, 900); opacity: 0.35; }
      75%, 100% { stroke-dashoffset: 0; opacity: 1; }
    }
  </style>
  <g filter="url(#vf-glow)">
${pathNodes}
  </g>
</svg>`;
  }, [exportPaths, palette, config]);

  const reactJsxCode = useMemo(() => {
    const stdDev = ((config.glowBloom / 100) * 7.5).toFixed(1);
    const durationSec = (2.4 / config.speed).toFixed(2);
    const staggerSec = (config.staggerMs / 1000).toFixed(2);

    const layersArrayStr = exportPaths
      .map(
        (p, idx) =>
          `    { id: '${p.id}', d: '${p.d}', length: ${p.length}, delay: ${(
            idx * Number(staggerSec)
          ).toFixed(2)} },`
      )
      .join('\n');

    return `import React from 'react';

// Generated by VectorForge Studio — Self-Contained <AnimatedVector /> Component
export function AnimatedVector({ className = 'w-full max-w-xl h-auto' }) {
  const layers = [
${layersArrayStr}
  ];

  return (
    <div className={className}>
      <style>{\`
        @keyframes vectorForgeStroke {
          0% { stroke-dashoffset: var(--dash-len); opacity: 0.3; }
          70%, 100% { stroke-dashoffset: 0; opacity: 1; }
        }
      \`}</style>
      <svg viewBox="0 0 600 420" className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="vf-brand-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="${palette.colors[0]}" />
            <stop offset="50%" stopColor="${palette.colors[1]}" />
            <stop offset="100%" stopColor="${palette.colors[2]}" />
          </linearGradient>
          <filter id="vf-neon-bloom" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="${stdDev}" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#vf-neon-bloom)">
          {layers.map((layer) => (
            <path
              key={layer.id}
              d={layer.d}
              fill="none"
              stroke="url(#vf-brand-grad)"
              strokeWidth={${config.strokeWidth}}
              strokeLinecap="${config.linecap}"
              strokeLinejoin="round"
              style={{
                '--dash-len': layer.length,
                strokeDasharray: layer.length,
                strokeDashoffset: layer.length,
                animation: \`vectorForgeStroke ${durationSec}s cubic-bezier(0.22, 1, 0.36, 1) \${layer.delay}s infinite alternate\`,
              }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}`;
  }, [exportPaths, palette, config]);

  if (!isOpen) return null;

  const activeCode = tab === 'jsx' ? reactJsxCode : standaloneSvgCode;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      playTick('export');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = activeCode;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-3xl rounded-2xl border border-white/15 bg-[#0D111A] text-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                backgroundColor: palette.colors[0] + '24',
                color: palette.colors[1],
              }}
            >
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold">Export Production Vector Code</h2>
              <p className="text-xs text-slate-400">
                Zero-dependency SVG & React JSX • {palette.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Copy Tabs */}
            <div className="flex p-1 rounded-lg bg-white/[0.05] border border-white/10">
              <button
                onClick={() => {
                  setTab('jsx');
                  setCopied(false);
                }}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                  tab === 'jsx'
                    ? 'bg-indigo-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                React &lt;AnimatedVector /&gt; JSX
              </button>
              <button
                onClick={() => {
                  setTab('svg');
                  setCopied(false);
                }}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                  tab === 'svg'
                    ? 'bg-indigo-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Standalone SVG + CSS Keyframes
              </button>
            </div>

            <button
              onClick={handleCopy}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                copied
                  ? 'bg-emerald-500 text-white'
                  : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>

            <button
              onClick={onClose}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-white/15 text-slate-300 hover:bg-white/10 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

        {/* Code Viewer */}
        <div className="p-4 overflow-auto flex-1 bg-[#07090F]">
          <pre className="text-xs font-mono leading-relaxed text-slate-200 whitespace-pre overflow-x-auto">
            <code>{activeCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. MAIN VECTORFORGE STUDIO APPLICATION
// ============================================================================

export default function App() {
  // Persisted Studio Configuration
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('vectorforge_studio_v1');
      if (saved) return { ...DEFAULT_STUDIO_CONFIG, ...JSON.parse(saved) };
    } catch {
      // Ignore storage restrictions
    }
    return DEFAULT_STUDIO_CONFIG;
  });

  useEffect(() => {
    try {
      localStorage.setItem('vectorforge_studio_v1', JSON.stringify(config));
    } catch {
      // Ignore storage restrictions
    }
  }, [config]);

  // Playback & Timeline Choreography State (0.00s to 3.00s)
  const [isPlaying, setIsPlaying] = useState(true);
  const [loopMode, setLoopMode] = useState('loop'); // 'loop' | 'pingpong' | 'once'
  const [timelineSec, setTimelineSec] = useState(0);
  const directionRef = useRef(1);

  // Layer Visibility & Solo Highlight State
  const [layerVisibility, setLayerVisibility] = useState(() =>
    EMBLEM_LAYERS.reduce((acc, l) => ({ ...acc, [l.id]: true }), {})
  );
  const [soloLayerId, setSoloLayerId] = useState(null);

  // Measured SVG Path Lengths (populated safely via try/catch)
  const pathRefs = useRef({});
  const [measuredLengths, setMeasuredLengths] = useState(() =>
    EMBLEM_LAYERS.reduce((acc, l) => ({ ...acc, [l.id]: l.fallbackLength }), {})
  );

  // Cubic-Bezier Sculptor State
  const [bezierNodes, setBezierNodes] = useState(INITIAL_BEZIER_NODES);
  const [selectedNodeId, setSelectedNodeId] = useState('n2');
  const [draggingTarget, setDraggingTarget] = useState(null); // { nodeId, handle: 'anchor' | 'in' | 'out' }
  const svgRef = useRef(null);
  const [cursorCoords, setCursorCoords] = useState({ x: 300, y: 210 });
  const lastSnapRef = useRef('');

  // Export Modal State
  const [exportOpen, setExportOpen] = useState(false);

  const palette =
    GRADIENT_PALETTES.find((p) => p.id === config.paletteId) || GRADIENT_PALETTES[0];
  const backdrop =
    BACKDROP_THEMES.find((b) => b.id === config.backdropId) || BACKDROP_THEMES[0];
  const { playTick } = useCadAudio(config.soundEnabled);

  // Measure actual SVG path lengths safely inside try/catch
  useEffect(() => {
    const nextLengths = {};
    EMBLEM_LAYERS.forEach((layer) => {
      const el = pathRefs.current[layer.id];
      if (el && typeof el.getTotalLength === 'function') {
        try {
          const len = el.getTotalLength();
          nextLengths[layer.id] = Number.isFinite(len) && len > 0 ? len : layer.fallbackLength;
        } catch {
          nextLengths[layer.id] = layer.fallbackLength;
        }
      } else {
        nextLengths[layer.id] = layer.fallbackLength;
      }
    });
    setMeasuredLengths(nextLengths);
  }, [config.mode]);

  // 60fps Choreography Timeline Loop (0.00s -> 3.00s)
  useEffect(() => {
    if (!isPlaying) return;
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      setTimelineSec((prev) => {
        const delta = dt * config.speed * directionRef.current;
        let next = prev + delta;

        if (loopMode === 'loop') {
          if (next >= 3.0) next = next % 3.0;
          if (next < 0) next = 0;
        } else if (loopMode === 'pingpong') {
          if (next >= 3.0) {
            next = 3.0;
            directionRef.current = -1;
          } else if (next <= 0) {
            next = 0;
            directionRef.current = 1;
          }
        } else if (loopMode === 'once') {
          if (next >= 3.0) {
            next = 3.0;
            setIsPlaying(false);
          }
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, config.speed, loopMode]);

  // Convert Client Pointer Event to SVG ViewBox Coordinates (600 x 420)
  const getSvgCoords = useCallback((clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return { x: 300, y: 210 };
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: 300, y: 210 };
    const x = ((clientX - rect.left) / rect.width) * 600;
    const y = ((clientY - rect.top) / rect.height) * 420;
    return {
      x: Math.max(16, Math.min(584, x)),
      y: Math.max(16, Math.min(404, y)),
    };
  }, []);

  // Pointer Move & Up Handlers for Bezier Sculptor Dragging
  const handleArtboardPointerMove = (e) => {
    const raw = getSvgCoords(e.clientX, e.clientY);
    setCursorCoords({ x: Math.round(raw.x), y: Math.round(raw.y) });

    if (!draggingTarget || config.mode !== 'bezier') return;

    const snap = config.snapToGrid;
    const nx = snap ? Math.round(raw.x / 20) * 20 : Math.round(raw.x);
    const ny = snap ? Math.round(raw.y / 20) * 20 : Math.round(raw.y);

    if (snap) {
      const snapKey = `${nx},${ny}`;
      if (snapKey !== lastSnapRef.current) {
        lastSnapRef.current = snapKey;
        playTick('snap');
      }
    }

    setBezierNodes((prev) =>
      prev.map((node) => {
        if (node.id !== draggingTarget.nodeId) return node;
        if (draggingTarget.handle === 'anchor') {
          const dx = nx - node.x;
          const dy = ny - node.y;
          return {
            ...node,
            x: nx,
            y: ny,
            hInX: node.hInX + dx,
            hInY: node.hInY + dy,
            hOutX: node.hOutX + dx,
            hOutY: node.hOutY + dy,
          };
        }
        if (draggingTarget.handle === 'in') {
          return { ...node, hInX: nx, hInY: ny };
        }
        return { ...node, hOutX: nx, hOutY: ny };
      })
    );
  };

  const handleArtboardPointerUp = () => {
    if (draggingTarget) {
      setDraggingTarget(null);
    }
  };

  // Add / Delete Bezier Anchor Actions
  const handleAddAnchor = () => {
    setBezierNodes((prev) => {
      const idx = prev.findIndex((n) => n.id === selectedNodeId);
      const insertAfter = idx >= 0 ? idx : prev.length - 1;
      const a = prev[insertAfter];
      const b = prev[(insertAfter + 1) % prev.length];
      const mx = Math.round((a.x + b.x) / 2);
      const my = Math.round((a.y + b.y) / 2);
      const newNode = {
        id: `n-${Date.now()}`,
        x: mx,
        y: my,
        hInX: mx - 35,
        hInY: my,
        hOutX: mx + 35,
        hOutY: my,
      };
      const copy = [...prev];
      copy.splice(insertAfter + 1, 0, newNode);
      setSelectedNodeId(newNode.id);
      return copy;
    });
    playTick('snap');
  };

  const handleDeleteAnchor = () => {
    if (bezierNodes.length <= 3) return;
    setBezierNodes((prev) => {
      const filtered = prev.filter((n) => n.id !== selectedNodeId);
      if (filtered.length > 0) setSelectedNodeId(filtered[0].id);
      return filtered;
    });
    playTick('snap');
  };

  // Compute Emblem Layer Progress & Spark Particle Coordinates safely
  const emblemRenderData = useMemo(() => {
    const staggerSec = config.staggerMs / 1000;
    const drawWindow = 1.65;

    return EMBLEM_LAYERS.map((layer, idx) => {
      const startSec = idx * staggerSec;
      const rawProgress = (timelineSec - startSec) / drawWindow;
      const progress = easeInOutCubic(rawProgress);
      const totalLen = measuredLengths[layer.id] || layer.fallbackLength;
      const dashOffset = totalLen * (1 - progress);

      let sparkPoint = null;
      if (progress > 0.01 && progress < 0.995) {
        const el = pathRefs.current[layer.id];
        if (el && typeof el.getPointAtLength === 'function') {
          try {
            const pt = el.getPointAtLength(totalLen * progress);
            if (pt && Number.isFinite(pt.x) && Number.isFinite(pt.y)) {
              sparkPoint = { x: pt.x, y: pt.y };
            }
          } catch {
            sparkPoint = null;
          }
        }
      }

      return {
        ...layer,
        startSec,
        endSec: Math.min(3.0, startSec + drawWindow),
        progress,
        totalLen,
        dashOffset,
        sparkPoint,
      };
    });
  }, [timelineSec, config.staggerMs, measuredLengths]);

  // Bezier Path String & Morph / Ribbon Paths
  const sculptedBezierD = useMemo(() => buildClosedBezierPath(bezierNodes), [bezierNodes]);

  const morphPathD = useMemo(() => {
    const phase = (timelineSec / 3.0) * Math.PI * 2;
    const morphFactor = 0.5 - 0.5 * Math.cos(phase);
    return buildPolarMorphPath(300, 210, 128, config.lobes, config.turbulence, phase, morphFactor);
  }, [timelineSec, config.lobes, config.turbulence]);

  const ribbonLayers = useMemo(() => {
    const phase = (timelineSec / 3.0) * Math.PI * 2;
    return [
      {
        id: 'ribbon-main',
        d: buildCalligraphyRibbonPath(phase, 92, 0, 0),
        opacity: 1,
        width: config.strokeWidth + 1.2,
      },
      {
        id: 'ribbon-echo-1',
        d: buildCalligraphyRibbonPath(phase - 0.45, 74, 14, 0.4),
        opacity: 0.45,
        width: Math.max(1.5, config.strokeWidth * 0.65),
      },
      {
        id: 'ribbon-echo-2',
        d: buildCalligraphyRibbonPath(phase - 0.9, 54, -14, -0.35),
        opacity: 0.24,
        width: Math.max(1, config.strokeWidth * 0.45),
      },
    ];
  }, [timelineSec, config.strokeWidth]);

  // Download Standalone Animated .SVG File
  const handleDownloadSvg = () => {
    const stdDev = ((config.glowBloom / 100) * 7.5).toFixed(1);
    const durationSec = (2.4 / config.speed).toFixed(2);
    const staggerSec = (config.staggerMs / 1000).toFixed(2);

    const activePaths =
      config.mode === 'bezier'
        ? [{ d: sculptedBezierD, len: 920 }]
        : config.mode === 'morph'
        ? [{ d: morphPathD, len: 880 }]
        : config.mode === 'ribbon'
        ? ribbonLayers.map((r) => ({ d: r.d, len: 680 }))
        : EMBLEM_LAYERS.filter((l) => layerVisibility[l.id]).map((l) => ({
            d: l.d,
            len: measuredLengths[l.id] || l.fallbackLength,
          }));

    const cssRules = activePaths
      .map(
        (p, i) =>
          `.p-${i} { stroke-dasharray: ${Math.round(p.len)}; stroke-dashoffset: ${Math.round(
            p.len
          )}; animation: vfDraw ${durationSec}s cubic-bezier(0.22,1,0.36,1) ${(
            i * Number(staggerSec)
          ).toFixed(2)}s infinite alternate; }`
      )
      .join('\n');

    const pathTags = activePaths
      .map(
        (p, i) =>
          `<path class="p-${i}" d="${p.d}" fill="none" stroke="url(#vfGrad)" stroke-width="${config.strokeWidth}" stroke-linecap="${config.linecap}" stroke-linejoin="round" />`
      )
      .join('\n  ');

    const svgBlobContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420" width="600" height="420">
  <defs>
    <linearGradient id="vfGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.colors[0]}" />
      <stop offset="50%" stop-color="${palette.colors[1]}" />
      <stop offset="100%" stop-color="${palette.colors[2]}" />
    </linearGradient>
    <filter id="vfGlow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="${stdDev}" result="blur" />
      <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
  <style>
    ${cssRules}
    @keyframes vfDraw { to { stroke-dashoffset: 0; } }
  </style>
  <rect width="600" height="420" fill="${backdrop.artboardBg}" />
  <g filter="url(#vfGlow)">
  ${pathTags}
  </g>
</svg>`;

    const blob = new Blob([svgBlobContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vectorforge-${config.mode}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    playTick('export');
  };

  // Telemetry Readouts
  const telemetry = useMemo(() => {
    if (config.mode === 'bezier') {
      return {
        vertices: bezierNodes.length * 3,
        totalLength: Math.round(bezierNodes.length * 215),
      };
    }
    if (config.mode === 'morph') {
      return {
        vertices: 120,
        totalLength: Math.round(2 * Math.PI * 128 + config.turbulence * 2.4),
      };
    }
    if (config.mode === 'ribbon') {
      return {
        vertices: 195,
        totalLength: 1980,
      };
    }
    const visible = EMBLEM_LAYERS.filter((l) => layerVisibility[l.id]);
    const totalLen = visible.reduce(
      (sum, l) => sum + Math.round(measuredLengths[l.id] || l.fallbackLength),
      0
    );
    return {
      vertices: visible.length * 6,
      totalLength: totalLen,
    };
  }, [config.mode, config.turbulence, bezierNodes.length, layerVisibility, measuredLengths]);

  const glowStdDev = ((config.glowBloom / 100) * 7.5).toFixed(2);
  const visibleEmblemLayers = EMBLEM_LAYERS.filter((l) => layerVisibility[l.id]);

  return (
    <div
      className={`min-h-screen lg:h-screen lg:overflow-hidden flex flex-col transition-colors duration-200 ${backdrop.appBg} ${backdrop.text}`}
    >
      {/* ====================================================================
          1. CLEAN TOP STUDIO HEADER
         ==================================================================== */}
      <header
        className={`shrink-0 px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2.5 ${backdrop.panelBg} ${backdrop.border}`}
      >
        {/* Custom SVG Bezier-Handle Logo + Title */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center border"
            style={{
              backgroundColor: palette.colors[0] + '1E',
              borderColor: palette.colors[1] + '45',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 18 C 4 8, 20 16, 20 6"
                stroke={palette.colors[1]}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <line
                x1="4"
                y1="18"
                x2="4"
                y2="9"
                stroke={palette.colors[0]}
                strokeWidth="1.4"
              />
              <circle cx="4" cy="9" r="2" fill={palette.colors[2]} />
              <rect
                x="2"
                y="16"
                width="4"
                height="4"
                rx="1"
                fill={palette.colors[1]}
              />
              <rect
                x="18"
                y="4"
                width="4"
                height="4"
                rx="1"
                fill={palette.colors[0]}
              />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-extrabold tracking-tight">VectorForge Studio</h1>
              <span
                className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold"
                style={{
                  backgroundColor: palette.colors[0] + '22',
                  color: palette.colors[1],
                }}
              >
                SVG Bezier & Kinetic Logo Engine
              </span>
            </div>
            <p className={`text-[11px] ${backdrop.textMuted}`}>
              60fps Path Choreography, Tangent Sculpting & Harmonic Morphing
            </p>
          </div>
        </div>

        {/* 4 Interactive Vector & Motion Modes */}
        <nav
          className={`flex items-center p-1 rounded-xl border overflow-x-auto max-w-full ${backdrop.panelAlt} ${backdrop.border}`}
        >
          {[
            {
              id: 'emblem',
              label: 'Self-Drawing Brand Emblem',
              shortLabel: 'Brand Emblem',
              icon: Sparkles,
            },
            {
              id: 'bezier',
              label: 'Cubic-Bezier Path Sculptor',
              shortLabel: 'Bezier Sculptor',
              icon: PenTool,
            },
            {
              id: 'morph',
              label: 'Harmonic Liquid Morpher',
              shortLabel: 'Liquid Morph',
              icon: Zap,
            },
            {
              id: 'ribbon',
              label: 'Kinetic Calligraphy Ribbon',
              shortLabel: 'Calligraphy',
              icon: Maximize2,
            },
          ].map((m) => {
            const Icon = m.icon;
            const active = config.mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => {
                  setConfig((prev) => ({ ...prev, mode: m.id }));
                  setIsPlaying(true);
                  playTick('mode');
                }}
                style={
                  active
                    ? {
                        background: `linear-gradient(135deg, ${palette.colors[0]}, ${palette.colors[1]})`,
                      }
                    : {}
                }
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-all ${
                  active ? 'text-white shadow-sm' : `${backdrop.textMuted} hover:${backdrop.text}`
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden 2xl:inline">{m.label}</span>
                <span className="2xl:hidden">{m.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Backdrop Switcher, Sound Toggle, Download .SVG & Export JSX */}
        <div className="flex items-center gap-2">
          {/* Backdrop Switcher */}
          <div
            className={`hidden md:flex items-center p-0.5 rounded-lg border ${backdrop.panelAlt} ${backdrop.border}`}
          >
            {BACKDROP_THEMES.map((b) => {
              const active = b.id === config.backdropId;
              return (
                <button
                  key={b.id}
                  onClick={() => {
                    setConfig((prev) => ({ ...prev, backdropId: b.id }));
                    playTick('snap');
                  }}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                    active
                      ? 'bg-indigo-500 text-white'
                      : `${backdrop.textMuted} hover:${backdrop.text}`
                  }`}
                >
                  {b.shortName}
                </button>
              );
            })}
          </div>

          <button
            onClick={() =>
              setConfig((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
            }
            title={config.soundEnabled ? 'Mute CAD Ticks' : 'Enable CAD Ticks'}
            className={`p-2 rounded-lg border cursor-pointer ${backdrop.panelAlt} ${backdrop.border} hover:opacity-80`}
          >
            {config.soundEnabled ? (
              <Volume2 className="w-4 h-4" style={{ color: palette.colors[1] }} />
            ) : (
              <VolumeX className={`w-4 h-4 ${backdrop.textMuted}`} />
            )}
          </button>

          <button
            onClick={handleDownloadSvg}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${backdrop.panelAlt} ${backdrop.borderStrong} hover:opacity-85`}
          >
            <Download className="w-3.5 h-3.5" style={{ color: palette.colors[1] }} />
            <span className="hidden sm:inline">Download Animated .SVG</span>
            <span className="sm:hidden">.SVG</span>
          </button>

          <button
            onClick={() => {
              setExportOpen(true);
              playTick('mode');
            }}
            style={{
              background: `linear-gradient(135deg, ${palette.colors[0]}, ${palette.colors[1]})`,
            }}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer hover:brightness-110 shadow-sm"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Export &lt;AnimatedVector /&gt; JSX</span>
          </button>
        </div>
      </header>

      {/* ====================================================================
          2. MAIN WORKSPACE: CENTER ARTBOARD + TIMELINE & RIGHT INSPECTOR
         ==================================================================== */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* CENTER COLUMN: ARCHITECTURAL SVG ARTBOARD + CHOREOGRAPHY TIMELINE */}
        <div className="flex-1 min-w-0 min-h-0 flex flex-col p-3 gap-3 overflow-y-auto lg:overflow-hidden">
          {/* TOP ARCHITECTURAL SVG ARTBOARD STAGE */}
          <div
            style={{ backgroundColor: backdrop.artboardBg }}
            className={`relative flex-1 min-h-[300px] rounded-2xl border overflow-hidden flex items-center justify-center select-none ${backdrop.border}`}
          >
            {/* Top-Left Artboard Telemetry & Bezier Toolbar */}
            <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
              <div
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono flex items-center gap-2 backdrop-blur-md ${backdrop.panelBg}/85 ${backdrop.border}`}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: palette.colors[1] }}
                />
                <span>
                  X: {cursorCoords.x.toString().padStart(3, '0')} • Y:{' '}
                  {cursorCoords.y.toString().padStart(3, '0')}
                </span>
              </div>

              {config.mode === 'bezier' && (
                <div
                  className={`px-2 py-1 rounded-lg border flex items-center gap-1.5 backdrop-blur-md ${backdrop.panelBg}/90 ${backdrop.border}`}
                >
                  <button
                    onClick={handleAddAnchor}
                    className="px-2 py-0.5 rounded bg-indigo-500 hover:bg-indigo-400 text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Anchor</span>
                  </button>
                  <button
                    onClick={handleDeleteAnchor}
                    disabled={bezierNodes.length <= 3}
                    className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 disabled:opacity-40 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Delete Node</span>
                  </button>
                </div>
              )}
            </div>

            {/* Top-Right Grid Toggle */}
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
              <button
                onClick={() =>
                  setConfig((prev) => ({ ...prev, showGrid: !prev.showGrid }))
                }
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 backdrop-blur-md cursor-pointer ${backdrop.panelBg}/85 ${backdrop.border}`}
              >
                <Grid className="w-3.5 h-3.5" style={{ color: palette.colors[1] }} />
                <span>{config.showGrid ? 'Grid On' : 'Grid Off'}</span>
              </button>
            </div>

            {/* Bottom-Left Live <path d="..." /> Coordinate Readout in Bezier Mode */}
            {config.mode === 'bezier' && (
              <div
                className={`absolute bottom-3 left-3 right-3 z-10 px-3 py-1.5 rounded-lg border text-[11px] font-mono truncate backdrop-blur-md ${backdrop.panelBg}/90 ${backdrop.border} ${backdrop.textMuted}`}
              >
                <span style={{ color: palette.colors[1] }}>&lt;path d=&quot;</span>
                {sculptedBezierD}
                <span style={{ color: palette.colors[1] }}>&quot; /&gt;</span>
              </div>
            )}

            {/* SCALABLE ARCHITECTURAL SVG CANVAS (viewBox="0 0 600 420") */}
            <svg
              ref={svgRef}
              viewBox="0 0 600 420"
              onPointerMove={handleArtboardPointerMove}
              onPointerUp={handleArtboardPointerUp}
              onPointerLeave={handleArtboardPointerUp}
              className="w-full h-full max-w-[760px] max-h-full touch-none"
            >
              <defs>
                {/* Engineering Millimeter/Pixel Grid Patterns */}
                <pattern id="vf-grid-minor" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke={backdrop.gridMinor}
                    strokeWidth="1"
                  />
                </pattern>
                <pattern id="vf-grid-major" width="100" height="100" patternUnits="userSpaceOnUse">
                  <rect width="100" height="100" fill="url(#vf-grid-minor)" />
                  <path
                    d="M 100 0 L 0 0 0 100"
                    fill="none"
                    stroke={backdrop.gridMajor}
                    strokeWidth="1"
                  />
                </pattern>

                {/* Active Brand Linear Gradient */}
                <linearGradient id="vf-active-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={palette.colors[0]} />
                  <stop offset="50%" stopColor={palette.colors[1]} />
                  <stop offset="100%" stopColor={palette.colors[2]} />
                </linearGradient>

                {/* Neon Glow Bloom Filter */}
                <filter id="vf-glow-filter" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation={glowStdDev} result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Grid & Center Alignment Crosshairs */}
              {config.showGrid && (
                <g>
                  <rect width="600" height="420" fill="url(#vf-grid-major)" />
                  <line
                    x1="300"
                    y1="0"
                    x2="300"
                    y2="420"
                    stroke={backdrop.crosshair}
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1="210"
                    x2="600"
                    y2="210"
                    stroke={backdrop.crosshair}
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                </g>
              )}

              {/* ============================================================
                  MODE 1: SELF-DRAWING BRAND EMBLEM (6 STAGGERED LASER PATHS)
                 ============================================================ */}
              {config.mode === 'emblem' && (
                <g filter={config.glowBloom > 0 ? 'url(#vf-glow-filter)' : undefined}>
                  {emblemRenderData.map((layer) => {
                    const isVisible = layerVisibility[layer.id];
                    const isDimmed = soloLayerId && soloLayerId !== layer.id;
                    if (!isVisible) return null;

                    return (
                      <g key={layer.id} opacity={isDimmed ? 0.18 : 1}>
                        {/* Subtle Guide Ghost Track */}
                        <path
                          d={layer.d}
                          fill="none"
                          stroke={palette.colors[0]}
                          strokeOpacity={0.14}
                          strokeWidth={1.2}
                        />
                        {/* Active Laser-Drawn Path */}
                        <path
                          ref={(el) => {
                            pathRefs.current[layer.id] = el;
                          }}
                          d={layer.d}
                          fill={
                            layer.fillOpacity > 0
                              ? palette.colors[1]
                              : 'none'
                          }
                          fillOpacity={layer.fillOpacity * layer.progress}
                          stroke="url(#vf-active-grad)"
                          strokeWidth={config.strokeWidth}
                          strokeLinecap={config.linecap}
                          strokeLinejoin="round"
                          strokeDasharray={layer.totalLen}
                          strokeDashoffset={layer.dashOffset}
                        />
                        {/* Luminous Spark Particle Tracking Along Stroke Tip */}
                        {layer.sparkPoint && (
                          <g
                            transform={`translate(${layer.sparkPoint.x}, ${layer.sparkPoint.y})`}
                          >
                            <circle
                              r={config.strokeWidth * 2.4}
                              fill={palette.spark}
                              opacity={0.35}
                            />
                            <circle
                              r={Math.max(2.6, config.strokeWidth * 0.9)}
                              fill="#FFFFFF"
                            />
                          </g>
                        )}
                      </g>
                    );
                  })}
                </g>
              )}

              {/* ============================================================
                  MODE 2: CUBIC-BEZIER PATH SCULPTOR (FIGMA-STYLE PEN TOOL)
                 ============================================================ */}
              {config.mode === 'bezier' && (
                <g>
                  {/* Sculpted Bezier Curve */}
                  <g filter={config.glowBloom > 0 ? 'url(#vf-glow-filter)' : undefined}>
                    <path
                      d={sculptedBezierD}
                      fill={palette.colors[0]}
                      fillOpacity={0.1}
                      stroke="url(#vf-active-grad)"
                      strokeWidth={config.strokeWidth}
                      strokeLinecap={config.linecap}
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Tangent Handles & Anchor Nodes */}
                  {bezierNodes.map((node) => {
                    const isSelected = node.id === selectedNodeId;
                    return (
                      <g key={node.id}>
                        {/* Tangent Control Lines */}
                        <line
                          x1={node.hInX}
                          y1={node.hInY}
                          x2={node.x}
                          y2={node.y}
                          stroke={palette.colors[1]}
                          strokeOpacity={0.65}
                          strokeWidth="1.25"
                        />
                        <line
                          x1={node.x}
                          y1={node.y}
                          x2={node.hOutX}
                          y2={node.hOutY}
                          stroke={palette.colors[1]}
                          strokeOpacity={0.65}
                          strokeWidth="1.25"
                        />

                        {/* Circular In-Tangent Handle */}
                        <circle
                          cx={node.hInX}
                          cy={node.hInY}
                          r={5.5}
                          fill="#0F172A"
                          stroke={palette.colors[2]}
                          strokeWidth="2"
                          className="cursor-grab active:cursor-grabbing"
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            setSelectedNodeId(node.id);
                            setDraggingTarget({ nodeId: node.id, handle: 'in' });
                          }}
                        />

                        {/* Circular Out-Tangent Handle */}
                        <circle
                          cx={node.hOutX}
                          cy={node.hOutY}
                          r={5.5}
                          fill="#0F172A"
                          stroke={palette.colors[2]}
                          strokeWidth="2"
                          className="cursor-grab active:cursor-grabbing"
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            setSelectedNodeId(node.id);
                            setDraggingTarget({ nodeId: node.id, handle: 'out' });
                          }}
                        />

                        {/* Square Anchor Point */}
                        <rect
                          x={node.x - 6}
                          y={node.y - 6}
                          width={12}
                          height={12}
                          rx={2}
                          fill={isSelected ? palette.colors[1] : '#FFFFFF'}
                          stroke={palette.colors[0]}
                          strokeWidth="2.2"
                          className="cursor-grab active:cursor-grabbing"
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            setSelectedNodeId(node.id);
                            setDraggingTarget({ nodeId: node.id, handle: 'anchor' });
                          }}
                        />
                      </g>
                    );
                  })}
                </g>
              )}

              {/* ============================================================
                  MODE 3: HARMONIC LIQUID MORPHER
                 ============================================================ */}
              {config.mode === 'morph' && (
                <g filter={config.glowBloom > 0 ? 'url(#vf-glow-filter)' : undefined}>
                  <path
                    d={morphPathD}
                    fill={palette.colors[1]}
                    fillOpacity={0.14}
                    stroke="url(#vf-active-grad)"
                    strokeWidth={config.strokeWidth}
                    strokeLinejoin="round"
                  />
                  <circle
                    cx={300}
                    cy={210}
                    r={44 + Math.sin((timelineSec / 3) * Math.PI * 2) * 8}
                    fill="none"
                    stroke={palette.colors[2]}
                    strokeOpacity={0.55}
                    strokeWidth={1.6}
                    strokeDasharray="6 6"
                  />
                </g>
              )}

              {/* ============================================================
                  MODE 4: KINETIC CALLIGRAPHY RIBBON
                 ============================================================ */}
              {config.mode === 'ribbon' && (
                <g filter={config.glowBloom > 0 ? 'url(#vf-glow-filter)' : undefined}>
                  {ribbonLayers.map((r) => (
                    <path
                      key={r.id}
                      d={r.d}
                      fill="none"
                      stroke="url(#vf-active-grad)"
                      strokeOpacity={r.opacity}
                      strokeWidth={r.width}
                      strokeLinecap={config.linecap}
                      strokeLinejoin="round"
                    />
                  ))}
                </g>
              )}
            </svg>
          </div>

          {/* ================================================================
              BOTTOM RIVE-STYLE MULTI-TRACK CHOREOGRAPHY TIMELINE (0.00s - 3.00s)
             ================================================================ */}
          <div
            className={`shrink-0 rounded-2xl border p-3 flex flex-col gap-2.5 ${backdrop.panelBg} ${backdrop.border}`}
          >
            {/* Timeline Transport Controls & Playhead Scrubber */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (!isPlaying && timelineSec >= 2.98) setTimelineSec(0);
                    setIsPlaying((p) => !p);
                    playTick('snap');
                  }}
                  style={{
                    background: `linear-gradient(135deg, ${palette.colors[0]}, ${palette.colors[1]})`,
                  }}
                  className="px-3 py-1 rounded-lg text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                {/* Loop Mode Selector */}
                <div
                  className={`flex items-center p-0.5 rounded-lg border text-[11px] ${backdrop.panelAlt} ${backdrop.border}`}
                >
                  {[
                    { id: 'loop', label: 'Infinite Loop' },
                    { id: 'pingpong', label: 'Ping-Pong' },
                    { id: 'once', label: 'Play Once' },
                  ].map((lm) => (
                    <button
                      key={lm.id}
                      onClick={() => {
                        setLoopMode(lm.id);
                        directionRef.current = 1;
                        playTick('snap');
                      }}
                      className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer transition-colors ${
                        loopMode === lm.id
                          ? 'bg-indigo-500 text-white'
                          : `${backdrop.textMuted} hover:${backdrop.text}`
                      }`}
                    >
                      {lm.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrubber Slider & Timecode */}
              <div className="flex items-center gap-3 flex-1 min-w-[200px] max-w-md">
                <Repeat className="w-3.5 h-3.5 shrink-0" style={{ color: palette.colors[1] }} />
                <input
                  type="range"
                  min={0}
                  max={3}
                  step={0.01}
                  value={timelineSec}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setTimelineSec(Number(e.target.value));
                    playTick('scrub');
                  }}
                  style={{ accentColor: palette.colors[1] }}
                  className="w-full h-1.5 rounded-lg cursor-pointer"
                />
                <span className="text-xs font-mono font-bold shrink-0 tabular-nums">
                  {timelineSec.toFixed(2)}s / 3.00s
                </span>
              </div>
            </div>

            {/* Staggered Vector Layer Tracks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
              {emblemRenderData.map((layer) => {
                const isVis = layerVisibility[layer.id];
                const isSolo = soloLayerId === layer.id;
                const leftPct = (layer.startSec / 3.0) * 100;
                const widthPct = ((layer.endSec - layer.startSec) / 3.0) * 100;

                return (
                  <div
                    key={layer.id}
                    onClick={() => {
                      setSoloLayerId((prev) => (prev === layer.id ? null : layer.id));
                      playTick('snap');
                    }}
                    style={
                      isSolo
                        ? {
                            borderColor: palette.colors[1],
                            backgroundColor: palette.colors[0] + '18',
                          }
                        : {}
                    }
                    className={`px-2.5 py-1.5 rounded-lg border flex items-center gap-2 cursor-pointer transition-colors ${
                      isSolo ? '' : `${backdrop.panelAlt} ${backdrop.border}`
                    }`}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setLayerVisibility((prev) => ({
                          ...prev,
                          [layer.id]: !prev[layer.id],
                        }));
                        playTick('snap');
                      }}
                      className="p-0.5 rounded hover:opacity-75 cursor-pointer"
                      title={isVis ? 'Hide Layer' : 'Show Layer'}
                    >
                      {isVis ? (
                        <Eye className="w-3.5 h-3.5" style={{ color: palette.colors[1] }} />
                      ) : (
                        <EyeOff className={`w-3.5 h-3.5 ${backdrop.textSubtle}`} />
                      )}
                    </button>

                    <span
                      className={`text-[11px] font-semibold w-24 truncate ${
                        isVis ? '' : 'opacity-40 line-through'
                      }`}
                    >
                      {layer.name}
                    </span>

                    {/* Mini Keyframe Bar Track */}
                    <div className="relative flex-1 h-2 rounded-full bg-black/25 overflow-hidden">
                      <div
                        style={{
                          left: `${leftPct}%`,
                          width: `${Math.max(12, widthPct)}%`,
                          background: `linear-gradient(90deg, ${palette.colors[0]}, ${palette.colors[1]})`,
                          opacity: isVis ? 0.9 : 0.25,
                        }}
                        className="absolute top-0 bottom-0 rounded-full"
                      />
                      {/* Playhead Marker */}
                      <div
                        style={{ left: `${(timelineSec / 3.0) * 100}%` }}
                        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-xs"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ==================================================================
            3. CLEAN DOCKED RIGHT PRECISION VECTOR INSPECTOR (w-80 / w-96)
           ================================================================== */}
        <aside
          className={`w-full lg:w-96 shrink-0 border-t lg:border-t-0 lg:border-l flex flex-col overflow-y-auto ${backdrop.panelBg} ${backdrop.border}`}
        >
          <div className="p-4 flex flex-col gap-5">
            {/* SECTION 1: 5 CURATED VECTOR GRADIENT PALETTES */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" style={{ color: palette.colors[1] }} />
                  <h2 className="text-xs font-bold uppercase tracking-wider">
                    Vector Gradient Palettes
                  </h2>
                </div>
                <span className={`text-[10px] font-mono ${backdrop.textSubtle}`}>5 Presets</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {GRADIENT_PALETTES.map((item) => {
                  const selected = item.id === config.paletteId;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setConfig((prev) => ({ ...prev, paletteId: item.id }));
                        playTick('snap');
                      }}
                      style={
                        selected
                          ? {
                              borderColor: item.colors[1],
                              backgroundColor: item.colors[0] + '18',
                            }
                          : {}
                      }
                      className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between gap-2.5 cursor-pointer transition-all ${
                        selected ? '' : `${backdrop.panelAlt} ${backdrop.border} hover:opacity-90`
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          style={{
                            background: `linear-gradient(135deg, ${item.colors[0]}, ${item.colors[1]}, ${item.colors[2]})`,
                          }}
                          className="w-7 h-7 rounded-lg shrink-0 shadow-xs"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{item.name}</div>
                          <div className={`text-[10px] font-mono truncate ${backdrop.textMuted}`}>
                            {item.colors[0]} → {item.colors[1]} → {item.colors[2]}
                          </div>
                        </div>
                      </div>
                      {selected && (
                        <Check className="w-4 h-4 shrink-0" style={{ color: item.colors[1] }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SECTION 2: STROKE, GLOW & GEOMETRY CONTROLS */}
            <div className={`pt-4 border-t ${backdrop.border}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" style={{ color: palette.colors[1] }} />
                  <h2 className="text-xs font-bold uppercase tracking-wider">
                    Stroke, Glow & Geometry
                  </h2>
                </div>
              </div>

              <div className="space-y-3.5">
                {/* Stroke Width & Linecap */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={backdrop.textMuted}>Stroke Width</span>
                    <span className="font-mono font-bold" style={{ color: palette.colors[1] }}>
                      {config.strokeWidth.toFixed(1)}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1.5}
                    max={8}
                    step={0.5}
                    value={config.strokeWidth}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, strokeWidth: Number(e.target.value) }))
                    }
                    style={{ accentColor: palette.colors[1] }}
                    className="w-full h-1.5 rounded-lg cursor-pointer"
                  />

                  <div className="mt-2 flex items-center justify-between">
                    <span className={`text-xs ${backdrop.textMuted}`}>Stroke Linecap</span>
                    <div
                      className={`inline-flex p-0.5 rounded-lg border text-[11px] ${backdrop.panelAlt} ${backdrop.border}`}
                    >
                      {['round', 'square'].map((cap) => (
                        <button
                          key={cap}
                          onClick={() => {
                            setConfig((prev) => ({ ...prev, linecap: cap }));
                            playTick('snap');
                          }}
                          className={`px-2.5 py-0.5 rounded-md font-semibold capitalize cursor-pointer ${
                            config.linecap === cap
                              ? 'bg-indigo-500 text-white'
                              : `${backdrop.textMuted}`
                          }`}
                        >
                          {cap}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Neon Glow Bloom */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={backdrop.textMuted}>Neon Glow Bloom</span>
                    <span className="font-mono font-bold" style={{ color: palette.colors[1] }}>
                      {config.glowBloom}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={config.glowBloom}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, glowBloom: Number(e.target.value) }))
                    }
                    style={{ accentColor: palette.colors[1] }}
                    className="w-full h-1.5 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Animation Speed & Path Stagger Delay */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className={backdrop.textMuted}>Speed</span>
                      <span className="font-mono font-bold">{config.speed.toFixed(2)}x</span>
                    </div>
                    <input
                      type="range"
                      min={0.25}
                      max={2.5}
                      step={0.05}
                      value={config.speed}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, speed: Number(e.target.value) }))
                      }
                      style={{ accentColor: palette.colors[1] }}
                      className="w-full h-1.5 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className={backdrop.textMuted}>Stagger</span>
                      <span className="font-mono font-bold">{config.staggerMs}ms</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={300}
                      step={10}
                      value={config.staggerMs}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, staggerMs: Number(e.target.value) }))
                      }
                      style={{ accentColor: palette.colors[1] }}
                      className="w-full h-1.5 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                {/* Harmonic Liquid Morpher Sliders */}
                {config.mode === 'morph' && (
                  <div
                    className={`p-3 rounded-xl border space-y-2.5 ${backdrop.panelAlt} ${backdrop.border}`}
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                      Fourier Wave Parameters
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className={backdrop.textMuted}>Lobes / Vertices</span>
                        <span className="font-mono font-bold">{config.lobes}</span>
                      </div>
                      <input
                        type="range"
                        min={3}
                        max={12}
                        step={1}
                        value={config.lobes}
                        onChange={(e) =>
                          setConfig((prev) => ({ ...prev, lobes: Number(e.target.value) }))
                        }
                        style={{ accentColor: palette.colors[1] }}
                        className="w-full h-1.5 rounded-lg cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className={backdrop.textMuted}>Organic Turbulence</span>
                        <span className="font-mono font-bold">{config.turbulence}%</span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={100}
                        step={5}
                        value={config.turbulence}
                        onChange={(e) =>
                          setConfig((prev) => ({ ...prev, turbulence: Number(e.target.value) }))
                        }
                        style={{ accentColor: palette.colors[1] }}
                        className="w-full h-1.5 rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* SECTION 3: LIVE VECTOR TELEMETRY & QUICK ACTIONS */}
            <div className={`pt-4 border-t ${backdrop.border}`}>
              <div className="flex items-center gap-1.5 mb-2.5">
                <Layers className="w-3.5 h-3.5" style={{ color: palette.colors[1] }} />
                <h2 className="text-xs font-bold uppercase tracking-wider">
                  Live Vector Telemetry
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className={`p-2.5 rounded-xl border ${backdrop.panelAlt} ${backdrop.border}`}>
                  <div className={`text-[10px] uppercase ${backdrop.textMuted}`}>
                    Active Vertices
                  </div>
                  <div className="text-sm font-mono font-extrabold mt-0.5">
                    {telemetry.vertices} pts
                  </div>
                </div>
                <div className={`p-2.5 rounded-xl border ${backdrop.panelAlt} ${backdrop.border}`}>
                  <div className={`text-[10px] uppercase ${backdrop.textMuted}`}>
                    Total Path Length
                  </div>
                  <div
                    className="text-sm font-mono font-extrabold mt-0.5"
                    style={{ color: palette.colors[1] }}
                  >
                    {telemetry.totalLength.toLocaleString()} px
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setConfig((prev) => ({ ...prev, snapToGrid: !prev.snapToGrid }));
                    playTick('snap');
                  }}
                  style={
                    config.snapToGrid
                      ? {
                          borderColor: palette.colors[1],
                          backgroundColor: palette.colors[0] + '20',
                        }
                      : {}
                  }
                  className={`flex-1 py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                    config.snapToGrid ? '' : `${backdrop.panelAlt} ${backdrop.border}`
                  }`}
                >
                  <Grid className="w-3.5 h-3.5" style={{ color: palette.colors[1] }} />
                  <span>Snap: {config.snapToGrid ? '20px Grid' : 'Freehand'}</span>
                </button>

                <button
                  onClick={() => {
                    setConfig(DEFAULT_STUDIO_CONFIG);
                    setBezierNodes(INITIAL_BEZIER_NODES);
                    setLayerVisibility(
                      EMBLEM_LAYERS.reduce((acc, l) => ({ ...acc, [l.id]: true }), {})
                    );
                    setSoloLayerId(null);
                    setTimelineSec(0);
                    setIsPlaying(true);
                    playTick('mode');
                  }}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${backdrop.panelAlt} ${backdrop.borderStrong} hover:opacity-85`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* ====================================================================
          4. EXPORT <ANIMATEDVECTOR /> JSX & STANDALONE SVG MODAL
         ==================================================================== */}
      <ExportVectorModal
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        config={config}
        palette={palette}
        activeLayers={visibleEmblemLayers}
        bezierNodes={bezierNodes}
        playTick={playTick}
      />
    </div>
  );
}