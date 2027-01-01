import React, { useState } from 'react';
import { SkillGraphNode, SkillGraphLink } from '../../types';
import { demoSkillGraphNodes, demoSkillGraphLinks } from '../../data/mockData';
import {
  GitFork,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  Info,
  Layers,
  ArrowRight,
} from 'lucide-react';

export const SkillNetworkGraph: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<SkillGraphNode | null>(
    demoSkillGraphNodes.find((n) => n.id === 'role-aiml') || demoSkillGraphNodes[0]
  );
  const [filterType, setFilterType] = useState<string>('all');
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // Filtered nodes
  const nodes =
    filterType === 'all'
      ? demoSkillGraphNodes
      : demoSkillGraphNodes.filter((n) => n.type === filterType || n.type === 'student');

  // Pre-calculated coordinates for a visually balanced multi-tier network layout
  // Width 880, Height 500
  const nodePositions: Record<string, { x: number; y: number; color: string }> = {
    student: { x: 80, y: 250, color: '#4E5F4B' }, // Indigo
    python: { x: 220, y: 140, color: '#10b981' }, // Emerald
    ml: { x: 220, y: 250, color: '#4E8A68' }, // Cyan
    cloud: { x: 220, y: 360, color: '#9A7A36' }, // Amber
    dl: { x: 360, y: 200, color: '#6B6A55' }, // Purple
    nlp: { x: 480, y: 150, color: '#8B6A5A' }, // Pink
    'course-dl': { x: 360, y: 300, color: '#3b82f6' }, // Blue
    'course-aws': { x: 360, y: 400, color: '#A06A3B' }, // Orange
    'proj-neuro': { x: 500, y: 270, color: '#10b981' }, // Emerald
    'cert-tf': { x: 620, y: 220, color: '#4E8A68' }, // Cyan
    'role-aiml': { x: 740, y: 180, color: '#5B6B57' }, // Indigo Glow
    'opp-nexgen': { x: 810, y: 320, color: '#8B6A5A' }, // Pink / Hot
  };

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'student':
        return 'fill-indigo-600 stroke-indigo-300';
      case 'skill':
        return 'fill-cyan-500 stroke-cyan-200';
      case 'course':
        return 'fill-emerald-500 stroke-emerald-200';
      case 'project':
        return 'fill-emerald-500 stroke-emerald-200';
      case 'certification':
        return 'fill-purple-500 stroke-purple-200';
      case 'role':
        return 'fill-indigo-600 stroke-indigo-400';
      case 'internship':
        return 'fill-rose-500 stroke-rose-200';
      default:
        return 'fill-slate-500 stroke-slate-300';
    }
  };

  // Connected links for selected node
  const activeLinks = selectedNode
    ? demoSkillGraphLinks.filter(
        (l) => l.source === selectedNode.id || l.target === selectedNode.id
      )
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <GitFork className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Interactive AI Skill Graph
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Visualizing multi-hop causal pathways: Student → Verified Skills → Projects → Certifications → Industry Roles → Matches
              </p>
            </div>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {[
            { id: 'all', label: 'All Graph Nodes' },
            { id: 'skill', label: 'Skills' },
            { id: 'project', label: 'Projects' },
            { id: 'certification', label: 'Certs' },
            { id: 'role', label: 'Roles' },
            { id: 'internship', label: 'Opportunities' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterType === f.id
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Canvas & Details Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visual Graph Canvas */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-950 p-4 shadow-md relative overflow-hidden flex flex-col items-center justify-center min-h-[460px]">
          {/* Zoom controls overlay */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-slate-900/90 border border-slate-800 rounded-xl p-1 backdrop-blur-sm">
            <button
              onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.1))}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              onClick={() => setZoomLevel(1)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          {/* SVG Graph Canvas */}
          <div className="w-full overflow-x-auto py-2">
            <svg
              viewBox="0 0 920 480"
              style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center' }}
              className="w-full min-w-[780px] h-auto select-none transition-transform duration-200"
            >
              <defs>
                <linearGradient id="linkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#5B6B57" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#4E8A68" stopOpacity="0.8" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="glow" />
                  <feComposite in="SourceGraphic" in2="glow" operator="over" />
                </filter>
              </defs>

              {/* Connecting Lines */}
              {demoSkillGraphLinks.map((link, idx) => {
                const p1 = nodePositions[link.source];
                const p2 = nodePositions[link.target];
                if (!p1 || !p2) return null;

                const isConnected =
                  selectedNode?.id === link.source || selectedNode?.id === link.target;

                return (
                  <g key={idx}>
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={isConnected ? '#38bdf8' : '#666666'}
                      strokeWidth={isConnected ? 2.5 : 1.2}
                      strokeDasharray={isConnected ? 'none' : '4 4'}
                      className="transition-all duration-300"
                    />
                    {link.label && isConnected && (
                      <text
                        x={(p1.x + p2.x) / 2}
                        y={(p1.y + p2.y) / 2 - 6}
                        fill="#94a3b8"
                        fontSize="10"
                        textAnchor="middle"
                        className="font-mono select-none"
                      >
                        {link.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Graph Nodes */}
              {nodes.map((node) => {
                const pos = nodePositions[node.id];
                if (!pos) return null;

                const isSelected = selectedNode?.id === node.id;
                const isHighlight =
                  isSelected ||
                  activeLinks.some((l) => l.source === node.id || l.target === node.id);

                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className="cursor-pointer group"
                  >
                    {/* Glow ring if selected */}
                    {isSelected && (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r="24"
                        fill="none"
                        stroke="#5B6B57"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        className="animate-spin"
                        style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
                      />
                    )}

                    {/* Node circle */}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 16 : 12}
                      fill={pos.color}
                      stroke="#ffffff"
                      strokeWidth={isSelected ? 3 : 1.5}
                      filter={isSelected ? 'url(#glow)' : undefined}
                      className="transition-all duration-200 group-hover:scale-125"
                      style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
                    />

                    {/* Node label */}
                    <text
                      x={pos.x}
                      y={pos.y + (pos.y > 250 ? 25 : -20)}
                      fill={isHighlight ? '#ffffff' : '#94a3b8'}
                      fontSize={isSelected ? '11' : '10'}
                      fontWeight={isHighlight ? '700' : '500'}
                      textAnchor="middle"
                      className="select-none tracking-tight"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="w-full flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
            <span>Click any node to trace relationships across the academia-industry pipeline</span>
            <span className="text-indigo-400 font-medium">Continuous Skill Graph</span>
          </div>
        </div>

        {/* Node Inspector Sidebar */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Info className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Node Semantic Inspector
            </h3>
            <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold px-2 py-0.5 uppercase">
              {selectedNode?.type}
            </span>
          </div>

          {selectedNode ? (
            <div className="space-y-4 text-xs">
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase">Entity Label</p>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {selectedNode.label}
                </h4>
              </div>

              {selectedNode.proficiency && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Verified Skill Proficiency
                    </span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {selectedNode.proficiency}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full"
                      style={{ width: `${selectedNode.proficiency}%` }}
                    />
                  </div>
                </div>
              )}

              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase mb-2">
                  Upstream & Downstream Connectors
                </p>
                <div className="space-y-2">
                  {activeLinks.map((l, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200/60 dark:border-slate-800 bg-slate-50 dark:bg-slate-850"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {l.source === selectedNode.id ? l.target : l.source}
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                        {l.label || 'Connected'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">
                  Career Trajectory Insight:
                </span>{' '}
                Completing this node triggers immediate recalculation of your placement readiness score across {demoSkillGraphNodes.filter((n) => n.type === 'role').length} target industry profiles.
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400">Select any node on the graph to inspect connections.</p>
          )}
        </div>
      </div>
    </div>
  );
};

