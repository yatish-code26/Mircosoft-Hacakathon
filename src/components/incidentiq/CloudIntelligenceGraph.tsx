import React, { useState } from 'react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import {
  Layers,
  Cpu,
  Radio,
  Users,
  ShieldCheck,
  AlertTriangle,
  ArrowDown,
  Info,
  Sparkles,
} from 'lucide-react';

interface GraphNode {
  id: string;
  category: 'INPUT' | 'ENGINE' | 'OUTCOME' | 'CUSTOMER';
  title: string;
  subtitle: string;
  status: 'NORMAL' | 'ELEVATED' | 'CRITICAL' | 'ACTIVE';
  details: string;
}

export const CloudIntelligenceGraph: React.FC = () => {
  const { activeIncident, simulationStep, signals, customerImpacts } = useIncidentIQ();
  const [activeNode, setActiveNode] = useState<GraphNode | null>(null);

  const isDegraded = simulationStep >= 1;
  const isIncidentActive = Boolean(activeIncident);

  const inputNodes: GraphNode[] = [
    {
      id: 'in-telemetry',
      category: 'INPUT',
      title: 'Ingress Telemetry',
      subtitle: 'p99 Latency & Error Rates',
      status: isDegraded ? 'ELEVATED' : 'NORMAL',
      details: 'Prometheus edge gateway metrics across 6 global Azure edge zones.',
    },
    {
      id: 'in-service',
      category: 'INPUT',
      title: 'Service Health',
      subtitle: 'Envoy Ingress & Auth Pools',
      status: simulationStep >= 3 ? 'CRITICAL' : 'NORMAL',
      details: 'Internal connection pool saturation and token verification timeouts.',
    },
    {
      id: 'in-reports',
      category: 'INPUT',
      title: 'Customer Reports',
      subtitle: 'Settlement & Ticket Feeds',
      status: simulationStep >= 4 ? 'CRITICAL' : 'NORMAL',
      details: 'Real-time Zendesk/ServiceNow inbound incident symptoms from Enterprise tenants.',
    },
    {
      id: 'in-context',
      category: 'INPUT',
      title: 'Customer Context',
      subtitle: 'SLA Tiers & App Topology',
      status: 'NORMAL',
      details: 'CMDB and tenant SLAs (Tier-1 99.99% vs Tier-2 99.9%) and failover routing paths.',
    },
  ];

  const engineNode: GraphNode = {
    id: 'engine-iq',
    category: 'ENGINE',
    title: 'IncidentIQ Intelligence',
    subtitle: 'Multi-Signal Correlation & Qwen 3.8',
    status: isIncidentActive ? 'ACTIVE' : 'NORMAL',
    details: 'Unifies temporal, regional, service dependency, and customer symptom vectors into an immutable evidence snapshot.',
  };

  const outcomeNodes: GraphNode[] = [
    {
      id: 'out-incident',
      category: 'OUTCOME',
      title: 'Incident Declaration',
      subtitle: isIncidentActive ? 'INC-SEA-8841 Active' : 'System Nominal',
      status: isIncidentActive ? 'CRITICAL' : 'NORMAL',
      details: 'Correlated root cause hypothesis grounded in verified telemetry signals.',
    },
    {
      id: 'out-impact',
      category: 'OUTCOME',
      title: 'Customer Impact',
      subtitle: isIncidentActive ? `${customerImpacts.length} Tenants Ranked` : 'Zero Impact',
      status: isIncidentActive ? 'ELEVATED' : 'NORMAL',
      details: 'Priority scoring derived from SLA tier, financial exposure, and failover availability.',
    },
    {
      id: 'out-recovery',
      category: 'OUTCOME',
      title: 'Recovery Strategy',
      subtitle: 'Targeted Mitigation',
      status: isIncidentActive ? 'ACTIVE' : 'NORMAL',
      details: 'Envoy upstream bypass rule prepared for human incident commander review.',
    },
  ];

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 shadow-2xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Cloud Intelligence Architecture
              </h3>
              <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 text-[10px] font-mono">
                Cross-Signal Convergence
              </Badge>
            </div>
            <p className="text-xs text-slate-400">
              IncidentIQ correlates raw operational telemetry with downstream customer business context.
            </p>
          </div>
        </div>

        <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span>Multi-Vector Grounded Reasoning</span>
        </div>
      </div>

      {/* Interactive Node Graph */}
      <div className="space-y-4 py-2">
        {/* Layer 1: Operational & Customer Inputs */}
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider block mb-2">
            1. Normalized Operational & Context Inputs
          </span>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            {inputNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNode(node)}
                className={`p-2.5 rounded-lg border text-left transition-all hover:scale-[1.02] ${
                  node.status === 'CRITICAL'
                    ? 'border-red-500/50 bg-red-950/20 text-red-200'
                    : node.status === 'ELEVATED'
                    ? 'border-amber-500/50 bg-amber-950/20 text-amber-200'
                    : 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono block">{node.title}</span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      node.status === 'CRITICAL'
                        ? 'bg-red-400 animate-pulse'
                        : node.status === 'ELEVATED'
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                    }`}
                  />
                </div>
                <span className="text-[10px] text-slate-400 block mt-0.5">{node.subtitle}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Convergence Connector */}
        <div className="flex justify-center text-cyan-500/60 py-1">
          <div className="flex items-center gap-2 text-xs font-mono">
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <ArrowDown className="w-4 h-4 animate-bounce text-cyan-400" />
            <span>Telemetry & Symptom Alignment</span>
            <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-cyan-500/50" />
          </div>
        </div>

        {/* Layer 2: IncidentIQ Intelligence Engine */}
        <div className="max-w-xl mx-auto">
          <button
            type="button"
            onClick={() => setActiveNode(engineNode)}
            className="w-full p-4 rounded-xl border border-cyan-500/40 bg-gradient-to-r from-cyan-950/40 via-indigo-950/40 to-cyan-950/40 text-center shadow-lg hover:border-cyan-400 transition-all"
          >
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold mb-1">
              <Cpu className="w-3.5 h-3.5" />
              {engineNode.title}
            </div>
            <span className="text-xs text-slate-200 block font-medium mt-1">
              Deterministic Convergence Engine + Qwen 3.8 Max Preview
            </span>
            <p className="text-[11px] text-slate-400 max-w-md mx-auto mt-1">
              Synthesizes 4 dimensions: Temporal (5m) • Regional (ap-southeast-1) • Service Dependencies • Customer Impact
            </p>
          </button>
        </div>

        {/* Convergence Connector */}
        <div className="flex justify-center text-cyan-500/60 py-1">
          <div className="flex items-center gap-2 text-xs font-mono">
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-indigo-500/50" />
            <ArrowDown className="w-4 h-4 text-indigo-400" />
            <span>Targeted Operational Outcomes</span>
            <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-indigo-500/50" />
          </div>
        </div>

        {/* Layer 3: Outcomes */}
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider block mb-2">
            3. Decision & Remediation Outcomes
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {outcomeNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNode(node)}
                className="p-3 rounded-lg border border-slate-800 bg-slate-900/80 text-left hover:border-slate-700 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono text-white">{node.title}</span>
                  <Badge
                    variant="outline"
                    className={`text-[9px] font-mono ${
                      node.status === 'CRITICAL'
                        ? 'border-red-500 text-red-400'
                        : node.status === 'ELEVATED'
                        ? 'border-amber-500 text-amber-400'
                        : 'border-cyan-500 text-cyan-400'
                    }`}
                  >
                    {node.status}
                  </Badge>
                </div>
                <span className="text-[11px] text-slate-300 block font-medium mt-1">
                  {node.subtitle}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5 line-clamp-2">
                  {node.details}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inspection Modal / Flyout if clicked */}
      {activeNode && (
        <div className="p-3 rounded-lg bg-slate-900 border border-cyan-500/40 text-xs font-mono flex items-center justify-between animate-fadeIn">
          <div>
            <span className="text-cyan-300 font-bold block">
              INSPECTED NODE: {activeNode.title} ({activeNode.category})
            </span>
            <p className="text-slate-300 text-[11px] mt-0.5">{activeNode.details}</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveNode(null)}
            className="text-slate-400 hover:text-white px-2 py-1 text-xs"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
};

export default CloudIntelligenceGraph;
