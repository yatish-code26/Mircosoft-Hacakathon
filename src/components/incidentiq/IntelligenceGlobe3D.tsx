import React, { useEffect, useRef, useState } from 'react';
import { ShieldAlert, Globe2, Activity } from 'lucide-react';
import { useIncidentIQ } from '../../lib/incidentiq/store';

interface NodePoint {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'region' | 'customer' | 'gateway';
  status: 'nominal' | 'degraded' | 'critical';
  latency: string;
}

const NODES: NodePoint[] = [
  { id: 'sin', name: 'ap-southeast-1 (Singapore)', lat: 1.35, lng: 103.82, type: 'region', status: 'critical', latency: '1,840ms' },
  { id: 'iad', name: 'us-east-1 (N. Virginia)', lat: 38.95, lng: -77.45, type: 'region', status: 'nominal', latency: '42ms' },
  { id: 'dub', name: 'eu-west-1 (Dublin)', lat: 53.35, lng: -6.26, type: 'region', status: 'nominal', latency: '58ms' },
  { id: 'nrt', name: 'ap-northeast-1 (Tokyo)', lat: 35.68, lng: 139.69, type: 'region', status: 'nominal', latency: '65ms' },
  { id: 'pdx', name: 'us-west-2 (Oregon)', lat: 45.52, lng: -122.68, type: 'region', status: 'nominal', latency: '38ms' },
  { id: 'hkg', name: 'ap-east-1 (Hong Kong)', lat: 22.32, lng: 114.17, type: 'region', status: 'degraded', latency: '310ms' },
  { id: 'apex', name: 'Apex Financial Ingress', lat: 1.28, lng: 103.85, type: 'customer', status: 'critical', latency: '1,840ms' },
  { id: 'nova', name: 'NovaPay Global Banking', lat: 22.28, lng: 114.16, type: 'customer', status: 'degraded', latency: '240ms' },
];

export const IntelligenceGlobe3D: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { simulationStep, activeIncident } = useIncidentIQ();
  const [selectedNode, setSelectedNode] = useState<NodePoint | null>(NODES[0]);

  const isDegraded = simulationStep >= 1 || !!activeIncident;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let rotationY = 1.6; // Start facing Asia/Pacific
    const rotationX = 0.2;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Generate globe lattice dots
    const dots: { x: number; y: number; z: number }[] = [];
    const numDots = 420;
    const radius = 130;

    for (let i = 0; i < numDots; i++) {
      const phi = Math.acos(-1 + (2 * i) / numDots);
      const theta = Math.sqrt(numDots * Math.PI) * phi;
      dots.push({
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
      });
    }

    // Convert lat/lng to 3D sphere coords
    const nodeCoords = NODES.map((node) => {
      const phi = (90 - node.lat) * (Math.PI / 180);
      const theta = (node.lng + 180) * (Math.PI / 180);
      return {
        ...node,
        baseX: -(radius * Math.sin(phi) * Math.cos(theta)),
        baseY: radius * Math.cos(phi),
        baseZ: radius * Math.sin(phi) * Math.sin(theta),
      };
    });

    let pulseStep = 0;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
      }
      ctx.resetTransform();
      ctx.scale(dpr, dpr);

      const width = rect.width;
      const height = rect.height;
      const cx = width / 2;
      const cy = height / 2;

      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        rotationY += 0.0035;
        pulseStep = (pulseStep + 0.05) % (Math.PI * 2);
      }

      // Outer glow atmosphere
      const grad = ctx.createRadialGradient(cx, cy, radius * 0.7, cx, cy, radius * 1.35);
      grad.addColorStop(0, 'rgba(30, 58, 138, 0.22)');
      grad.addColorStop(0.6, 'rgba(15, 23, 42, 0.08)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Render wireframe / dot matrix of the sphere
      dots.forEach((dot) => {
        // Rotate around Y
        const cosY = Math.cos(rotationY);
        const sinY = Math.sin(rotationY);
        const x1 = dot.x * cosY + dot.z * sinY;
        const z1 = -dot.x * sinY + dot.z * cosY;

        // Rotate around X
        const cosX = Math.cos(rotationX);
        const sinX = Math.sin(rotationX);
        const y2 = dot.y * cosX - z1 * sinX;
        const z2 = dot.y * sinX + z1 * cosX;

        // Perspective
        const scale = 260 / (260 + z2);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;

        // Only draw visible or semi-visible side
        if (z2 > -radius * 0.7) {
          const alpha = Math.max(0.08, (z2 + radius) / (2 * radius) * 0.45);
          ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(0.8, 1.4 * scale), 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Project Nodes
      const projectedNodes = nodeCoords.map((node) => {
        const cosY = Math.cos(rotationY);
        const sinY = Math.sin(rotationY);
        const x1 = node.baseX * cosY + node.baseZ * sinY;
        const z1 = -node.baseX * sinY + node.baseZ * cosY;

        const cosX = Math.cos(rotationX);
        const sinX = Math.sin(rotationX);
        const y2 = node.baseY * cosX - z1 * sinX;
        const z2 = node.baseY * sinX + z1 * cosX;

        const scale = 260 / (260 + z2);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;

        return {
          ...node,
          px,
          py,
          scale,
          visible: z2 > -40,
        };
      });

      // Draw active correlation arc between Singapore & Hong Kong / Customers
      const sinNode = projectedNodes.find((n) => n.id === 'sin');
      const apexNode = projectedNodes.find((n) => n.id === 'apex');
      const hkgNode = projectedNodes.find((n) => n.id === 'hkg');

      if (sinNode && apexNode && sinNode.visible && apexNode.visible && isDegraded) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.6)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.moveTo(sinNode.px, sinNode.py);
        ctx.lineTo(apexNode.px, apexNode.py);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (sinNode && hkgNode && sinNode.visible && hkgNode.visible && isDegraded) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.moveTo(sinNode.px, sinNode.py);
        ctx.lineTo(hkgNode.px, hkgNode.py);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw nodes
      projectedNodes.forEach((node) => {
        if (!node.visible) return;

        const isCritical = node.status === 'critical' && isDegraded;
        const isWarning = node.status === 'degraded' && isDegraded;

        let fillColor = '#38bdf8'; // Sky blue nominal
        let glowColor = 'rgba(56, 189, 248, 0.4)';

        if (isCritical) {
          fillColor = '#ef4444'; // Red critical
          glowColor = 'rgba(239, 68, 68, 0.6)';
        } else if (isWarning) {
          fillColor = '#f59e0b'; // Amber degraded
          glowColor = 'rgba(245, 158, 11, 0.5)';
        }

        // Pulse ring if critical
        if (isCritical) {
          const pulseR = 8 + Math.sin(pulseStep) * 5;
          ctx.strokeStyle = `rgba(239, 68, 68, ${0.8 - Math.sin(pulseStep) * 0.3})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(node.px, node.py, pulseR * node.scale, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Node dot
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 8;
        ctx.fillStyle = fillColor;
        ctx.beginPath();
        ctx.arc(node.px, node.py, (node.type === 'region' ? 4 : 3) * node.scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label if Singapore or Apex
        if (node.id === 'sin' || node.id === 'apex') {
          ctx.font = '10px monospace';
          ctx.fillStyle = isCritical ? '#fca5a5' : '#bae6fd';
          ctx.fillText(node.name.split(' ')[0], node.px + 8, node.py + 3);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDegraded]);

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      {/* 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] lg:w-[440px] lg:h-[440px] cursor-pointer"
        onClick={() => {
          setSelectedNode((prev) => (prev?.id === 'sin' ? NODES[1] : NODES[0]));
        }}
      />

      {/* Floating Status Card */}
      <div className="absolute -bottom-2 sm:bottom-0 left-1/2 -translate-x-1/2 w-[90%] max-w-sm p-3 rounded-xl bg-slate-900/90 border border-slate-700/80 backdrop-blur-md shadow-xl flex items-center justify-between gap-3 text-left">
        <div className="flex items-center gap-2.5">
          <div
            className={`p-2 rounded-lg border ${
              isDegraded
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
            }`}
          >
            {isDegraded ? <ShieldAlert className="w-4 h-4 animate-pulse" /> : <Globe2 className="w-4 h-4" />}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-100">
                {isDegraded ? 'ap-southeast-1 Degradation' : 'Global Topology Nominal'}
              </span>
              <span
                className={`text-[9px] font-mono px-1.5 py-0.2 rounded border ${
                  isDegraded
                    ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                    : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                }`}
              >
                {isDegraded ? '1 ACTIVE P1' : 'ALL NOMINAL'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {isDegraded
                ? 'Apex Financial & NovaPay impacted via Singapore Ingress'
                : '6 Global Regions · Latency P99 < 65ms'}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <span className="text-[9px] font-mono uppercase text-slate-500 block">P99 Latency</span>
          <span
            className={`text-xs font-bold font-mono ${
              isDegraded ? 'text-rose-400' : 'text-emerald-400'
            }`}
          >
            {isDegraded ? '1,840ms' : '45ms'}
          </span>
        </div>
      </div>
    </div>
  );
};
