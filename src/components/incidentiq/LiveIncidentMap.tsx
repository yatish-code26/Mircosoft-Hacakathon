import React, { useState, useMemo } from 'react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Globe,
  Radio,
  Maximize2,
  Minimize2,
  Activity,
} from 'lucide-react';

interface RegionNode {
  id: string;
  name: string;
  code: string;
  x: number;
  y: number;
  provider: string;
  latencyBase: number;
  availability: string;
  description: string;
}

const GLOBAL_REGIONS: RegionNode[] = [
  {
    id: 'ap-southeast-1',
    name: 'Southeast Asia (Singapore)',
    code: 'ap-southeast-1',
    x: 735,
    y: 295,
    provider: 'Azure SE Asia / Edge Cluster 04',
    latencyBase: 42,
    availability: '99.99%',
    description: 'Primary regional edge ingress hub & API Gateway cluster',
  },
  {
    id: 'us-east-1',
    name: 'US East (N. Virginia)',
    code: 'us-east-1',
    x: 275,
    y: 175,
    provider: 'Azure East US / Edge Cluster 01',
    latencyBase: 36,
    availability: '99.99%',
    description: 'Core North American clearing & settlement gateway',
  },
  {
    id: 'us-west-2',
    name: 'US West (Oregon)',
    code: 'us-west-2',
    x: 185,
    y: 165,
    provider: 'Azure West US 2 / Edge Cluster 02',
    latencyBase: 48,
    availability: '99.98%',
    description: 'Secondary failover & disaster recovery gateway',
  },
  {
    id: 'eu-central-1',
    name: 'Europe Central (Frankfurt)',
    code: 'eu-central-1',
    x: 520,
    y: 155,
    provider: 'Azure West Europe / Edge Cluster 03',
    latencyBase: 44,
    availability: '99.99%',
    description: 'European cross-border routing & regulatory ingress',
  },
  {
    id: 'ap-northeast-1',
    name: 'Asia Pacific (Tokyo)',
    code: 'ap-northeast-1',
    x: 840,
    y: 180,
    provider: 'Azure Japan East / Edge Cluster 05',
    latencyBase: 38,
    availability: '99.99%',
    description: 'High-frequency financial trading edge interconnect',
  },
  {
    id: 'ap-southeast-2',
    name: 'Australia East (Sydney)',
    code: 'ap-southeast-2',
    x: 875,
    y: 395,
    provider: 'Azure Australia East / Edge Cluster 06',
    latencyBase: 62,
    availability: '99.98%',
    description: 'Oceania telemetry aggregator & read-cache replica',
  },
];

export const LiveIncidentMap: React.FC = () => {
  const { activeIncident, simulationStep, workflowStep, signals } = useIncidentIQ();
  const [selectedRegionId, setSelectedRegionId] = useState<string>('ap-southeast-1');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Derive region status dynamically from simulation & activeIncident
  const isIncidentActive = Boolean(activeIncident);
  const isDegraded = simulationStep >= 1;

  const selectedRegion = useMemo(() => {
    return GLOBAL_REGIONS.find((r) => r.id === selectedRegionId) || GLOBAL_REGIONS[0];
  }, [selectedRegionId]);

  // Telemetry for the active region
  const latencySignal = signals.find((s) => s.id === 'sig-latency');
  const errorSignal = signals.find((s) => s.id === 'sig-504');

  return (
    <div
      className={`relative bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-2xl transition-all duration-300 ${
        isExpanded ? 'col-span-full h-[650px]' : 'h-[460px]'
      }`}
    >
      {/* Top Map Header / Controls */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-slate-950/90 via-slate-950/60 to-transparent backdrop-blur-sm pointer-events-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-inner">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Live Regional Incident Topology
              </h2>
              <span className="flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                <Radio className="w-2.5 h-2.5 text-cyan-400 animate-pulse" />
                Deterministic Telemetry Stream
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Continuous multi-signal correlation across 6 global Azure edge zones
            </p>
          </div>
        </div>

        {/* Legend & Controls */}
        <div className="flex items-center gap-3">
          {/* Legend */}
          <div className="flex items-center gap-2.5 bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded-md text-[10px] font-mono">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
              HEALTHY
            </span>
            <span className="flex items-center gap-1 text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.7)]" />
              DEGRADED
            </span>
            <span className="flex items-center gap-1 text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              INCIDENT
            </span>
          </div>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsExpanded(!isExpanded)}
            className="h-7 w-7 p-0 text-slate-400 hover:text-white hover:bg-slate-800"
            title={isExpanded ? 'Collapse Map' : 'Expand Map'}
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </Button>
        </div>
      </div>

      {/* SVG Canvas Centerpiece */}
      <svg
        viewBox="0 0 1000 500"
        className="w-full h-full object-cover select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Radial Gradient for Ocean & Cyber Background */}
          <radialGradient id="oceanGlow" cx="73%" cy="58%" r="65%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#020617" stopOpacity="1" />
            <stop offset="100%" stopColor="#010409" stopOpacity="1" />
          </radialGradient>

          {/* Incident Epicenter Red Glow */}
          <radialGradient id="epicenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#ef4444" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>

          {/* Cyber Grid Pattern */}
          <pattern id="cyberGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.5" strokeOpacity="0.4" />
          </pattern>

          {/* Signal Stream Flow Gradients */}
          <linearGradient id="streamApac" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Background Canvas */}
        <rect width="1000" height="500" fill="url(#oceanGlow)" />
        <rect width="1000" height="500" fill="url(#cyberGrid)" />

        {/* Latitude & Longitude Coordinate Lines */}
        <g stroke="#334155" strokeWidth="0.5" strokeDasharray="3,6" opacity="0.35">
          <line x1="0" y1="125" x2="1000" y2="125" />
          <line x1="0" y1="250" x2="1000" y2="250" strokeWidth="0.8" stroke="#475569" />
          <line x1="0" y1="375" x2="1000" y2="375" />
          <line x1="250" y1="0" x2="250" y2="500" />
          <line x1="500" y1="0" x2="500" y2="500" strokeWidth="0.8" stroke="#475569" />
          <line x1="750" y1="0" x2="750" y2="500" />
        </g>

        {/* Stylized World Continent Silhouette Paths */}
        <g fill="#1e293b" fillOpacity="0.65" stroke="#334155" strokeWidth="0.75" strokeOpacity="0.8">
          {/* North America */}
          <path d="M 120 70 Q 180 50 260 75 Q 310 90 320 130 Q 300 170 270 210 Q 230 250 210 230 Q 180 200 150 180 Q 110 130 120 70 Z" />
          {/* South America */}
          <path d="M 270 250 Q 310 270 330 320 Q 340 380 300 440 Q 280 430 260 370 Q 250 310 270 250 Z" />
          {/* Europe */}
          <path d="M 470 90 Q 550 70 580 110 Q 560 160 510 175 Q 470 170 460 130 Q 450 100 470 90 Z" />
          {/* Africa */}
          <path d="M 470 190 Q 560 180 580 230 Q 590 310 540 370 Q 490 350 480 270 Q 460 220 470 190 Z" />
          {/* Asia & India */}
          <path d="M 590 80 Q 750 60 880 110 Q 920 180 870 240 Q 800 230 760 210 Q 720 230 680 270 Q 640 240 620 180 Q 580 130 590 80 Z" />
          {/* Southeast Asia Archipelago */}
          <path d="M 720 280 Q 760 270 780 290 Q 760 320 730 315 Z" />
          <path d="M 750 320 Q 790 315 820 340 Q 780 360 740 340 Z" />
          {/* Australia */}
          <path d="M 800 340 Q 880 320 920 370 Q 910 430 840 435 Q 790 400 800 340 Z" />
          {/* Japan */}
          <path d="M 860 140 Q 880 160 865 190 Q 850 170 860 140 Z" />
          {/* United Kingdom & Ireland */}
          <path d="M 450 110 Q 470 105 465 135 Q 445 130 450 110 Z" />
        </g>

        {/* Nominal Cross-Region Transit Backbone Lines */}
        <g stroke="#0ea5e9" strokeWidth="0.8" strokeDasharray="4,6" opacity="0.4">
          <path d="M 275 175 Q 400 130 520 155" fill="none" />
          <path d="M 520 155 Q 630 190 735 295" fill="none" />
          <path d="M 735 295 Q 790 230 840 180" fill="none" />
          <path d="M 735 295 Q 810 350 875 395" fill="none" />
          <path d="M 185 165 Q 230 170 275 175" fill="none" />
          <path d="M 840 180 Q 550 100 185 165" fill="none" opacity="0.25" />
        </g>

        {/* SIMULATION PHASE 1 -> 5: PROPAGATION FLOW PATHS TOWARD SOUTHEAST ASIA */}
        {isDegraded && (
          <g>
            {/* Anomaly Ingress Wave 1: Edge Telemetry -> Singapore Gateway */}
            <path
              d="M 640 360 Q 690 330 735 295"
              fill="none"
              stroke="url(#streamApac)"
              strokeWidth={simulationStep >= 2 ? '2.5' : '1.5'}
              strokeDasharray="6,4"
              className="animate-[dash_1.5s_linear_infinite]"
            />

            {/* Anomaly Ingress Wave 2: 504 Spikes from Ingress Nodes */}
            {simulationStep >= 2 && (
              <path
                d="M 800 240 Q 770 270 735 295"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="5,4"
                opacity="0.85"
              />
            )}

            {/* Anomaly Ingress Wave 3: Auth Dependency Propagation */}
            {simulationStep >= 3 && (
              <path
                d="M 735 295 Q 790 320 830 280"
                fill="none"
                stroke="#ef4444"
                strokeWidth="2.5"
                strokeDasharray="6,3"
                opacity="0.9"
              />
            )}

            {/* Anomaly Ingress Wave 4: Customer Impact Vector to Financial Routers */}
            {simulationStep >= 4 && (
              <>
                <path
                  d="M 735 295 Q 680 230 520 155"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeDasharray="4,4"
                  className="animate-pulse"
                />
                <path
                  d="M 735 295 Q 500 280 275 175"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeDasharray="5,5"
                  opacity="0.8"
                />
              </>
            )}

            {/* PHASE 5: Recovery Route Bypass */}
            {simulationStep >= 5 && (
              <path
                d="M 640 360 Q 660 240 735 295"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="3,3"
                className="animate-pulse"
              />
            )}
          </g>
        )}

        {/* Global Regional Hub Nodes */}
        {GLOBAL_REGIONS.map((region) => {
          const isApac = region.id === 'ap-southeast-1';
          const isSelected = selectedRegionId === region.id;

          // Determine node color state
          let nodeColor = '#10b981'; // Healthy Emerald
          let glowRadius = 16;
          let showRadarPing = false;

          if (isApac) {
            if (isIncidentActive || simulationStep >= 3) {
              nodeColor = '#ef4444'; // Critical Incident Red
              glowRadius = 36;
              showRadarPing = true;
            } else if (isDegraded) {
              nodeColor = '#f59e0b'; // Degraded Amber
              glowRadius = 24;
              showRadarPing = true;
            }
          }

          return (
            <g
              key={region.id}
              className="cursor-pointer transition-transform duration-200"
              onClick={() => setSelectedRegionId(region.id)}
              onMouseEnter={() => setHoveredNode(region.id)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {/* Radar Ping Concentric Rings for Active Incident */}
              {showRadarPing && (
                <>
                  <circle
                    cx={region.x}
                    cy={region.y}
                    r="28"
                    fill="none"
                    stroke={nodeColor}
                    strokeWidth="1.5"
                    strokeOpacity="0.6"
                    className="animate-ping"
                  />
                  <circle
                    cx={region.x}
                    cy={region.y}
                    r="44"
                    fill="none"
                    stroke={nodeColor}
                    strokeWidth="1"
                    strokeOpacity="0.3"
                    strokeDasharray="4,4"
                  />
                </>
              )}

              {/* Ambient Glow Disk */}
              <circle
                cx={region.x}
                cy={region.y}
                r={glowRadius}
                fill={isApac && (isIncidentActive || isDegraded) ? 'url(#epicenterGlow)' : '#0ea5e9'}
                fillOpacity={isApac ? '0.6' : '0.15'}
              />

              {/* Selection Halo */}
              {isSelected && (
                <circle
                  cx={region.x}
                  cy={region.y}
                  r="12"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="2,2"
                />
              )}

              {/* Core Node Marker */}
              <circle
                cx={region.x}
                cy={region.y}
                r={isApac ? '6.5' : '5'}
                fill={nodeColor}
                stroke="#0f172a"
                strokeWidth="2"
                className="shadow-lg"
              />

              {/* Node Code Label */}
              <text
                x={region.x + 10}
                y={region.y - 8}
                fill={isApac && (isIncidentActive || isDegraded) ? '#fca5a5' : '#cbd5e1'}
                fontSize="10"
                fontFamily="monospace"
                fontWeight={isSelected ? 'bold' : 'normal'}
                className="pointer-events-none drop-shadow-md"
              >
                {region.code}
              </text>

              {/* Status Pill on Region */}
              <text
                x={region.x + 10}
                y={region.y + 4}
                fill={isApac && isIncidentActive ? '#ef4444' : isApac && isDegraded ? '#f59e0b' : '#34d399'}
                fontSize="8"
                fontFamily="monospace"
                className="pointer-events-none"
              >
                {isApac && isIncidentActive
                  ? '● INCIDENT'
                  : isApac && isDegraded
                  ? '▲ DEGRADED'
                  : '✓ HEALTHY'}
              </text>
            </g>
          );
        })}

        {/* Active Incident Epicenter Label */}
        {isIncidentActive && (
          <g transform="translate(735, 255)">
            <rect
              x="-65"
              y="-26"
              width="130"
              height="24"
              rx="4"
              fill="#1e1b4b"
              stroke="#ef4444"
              strokeWidth="1.5"
              className="drop-shadow-xl"
            />
            <text
              x="0"
              y="-10"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10"
              fontWeight="bold"
              fontFamily="monospace"
            >
              EPICENTER: INC-SEA-8841
            </text>
          </g>
        )}
      </svg>

      {/* Floating Tactical Regional Telemetry HUD (Bottom Left) */}
      <div className="absolute bottom-3 left-3 z-20 max-w-sm w-full bg-slate-900/95 border border-slate-800 rounded-lg p-3 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                selectedRegion.id === 'ap-southeast-1' && isIncidentActive
                  ? 'bg-red-500 animate-pulse'
                  : selectedRegion.id === 'ap-southeast-1' && isDegraded
                  ? 'bg-amber-500'
                  : 'bg-emerald-400'
              }`}
            />
            <div>
              <span className="text-xs font-bold text-white font-mono block leading-tight">
                {selectedRegion.name}
              </span>
              <span className="text-[10px] text-slate-400 font-mono block leading-tight">
                {selectedRegion.provider}
              </span>
            </div>
          </div>
          <Badge
            variant="outline"
            className={`text-[10px] font-mono px-2 py-0.5 ${
              selectedRegion.id === 'ap-southeast-1' && isIncidentActive
                ? 'border-red-500 text-red-400 bg-red-500/10'
                : selectedRegion.id === 'ap-southeast-1' && isDegraded
                ? 'border-amber-500 text-amber-400 bg-amber-500/10'
                : 'border-emerald-500 text-emerald-400 bg-emerald-500/10'
            }`}
          >
            {selectedRegion.id === 'ap-southeast-1' && isIncidentActive
              ? 'INCIDENT ACTIVE'
              : selectedRegion.id === 'ap-southeast-1' && isDegraded
              ? 'ELEVATED ANOMALY'
              : 'HEALTHY'}
          </Badge>
        </div>

        {/* Live Metrics Grid for Selected Region */}
        <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
          <div className="bg-slate-950/80 p-1.5 rounded border border-slate-800/80">
            <span className="text-slate-500 block text-[9px] uppercase">Latency (p99)</span>
            <span
              className={`font-bold ${
                selectedRegion.id === 'ap-southeast-1' && isDegraded
                  ? 'text-amber-400 font-bold'
                  : 'text-slate-200'
              }`}
            >
              {selectedRegion.id === 'ap-southeast-1' && latencySignal
                ? `${latencySignal.currentValue}ms`
                : `${selectedRegion.latencyBase}ms`}
            </span>
          </div>

          <div className="bg-slate-950/80 p-1.5 rounded border border-slate-800/80">
            <span className="text-slate-500 block text-[9px] uppercase">504 Errors</span>
            <span
              className={`font-bold ${
                selectedRegion.id === 'ap-southeast-1' && errorSignal && errorSignal.currentValue > 1
                  ? 'text-red-400'
                  : 'text-emerald-400'
              }`}
            >
              {selectedRegion.id === 'ap-southeast-1' && errorSignal
                ? `${errorSignal.currentValue}%`
                : '0.01%'}
            </span>
          </div>

          <div className="bg-slate-950/80 p-1.5 rounded border border-slate-800/80">
            <span className="text-slate-500 block text-[9px] uppercase">Availability</span>
            <span
              className={`font-bold ${
                selectedRegion.id === 'ap-southeast-1' && isIncidentActive
                  ? 'text-red-400'
                  : 'text-slate-200'
              }`}
            >
              {selectedRegion.id === 'ap-southeast-1' && isIncidentActive
                ? '97.24%'
                : selectedRegion.availability}
            </span>
          </div>
        </div>

        {/* Bottom Region Note */}
        <p className="text-[10px] text-slate-400 mt-2 line-clamp-1">
          {selectedRegion.id === 'ap-southeast-1' && isIncidentActive
            ? '⚠ Upstream Envoy ingress proxy timeout cascading into auth validation pool.'
            : selectedRegion.description}
        </p>
      </div>

      {/* Floating Simulation State HUD (Bottom Right) */}
      <div className="absolute bottom-3 right-3 z-20 hidden md:flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-lg backdrop-blur text-[11px] font-mono text-slate-300">
        <Activity className="w-3.5 h-3.5 text-cyan-400" />
        <span>STAGE:</span>
        <span className="text-white font-bold">{workflowStep}</span>
        <span className="text-slate-600">|</span>
        <span className="text-slate-400">Step {simulationStep}/5</span>
      </div>
    </div>
  );
};

export default LiveIncidentMap;
