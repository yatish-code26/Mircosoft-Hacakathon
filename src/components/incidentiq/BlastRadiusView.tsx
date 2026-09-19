import React, { useState } from 'react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { BlastRadiusNode } from '@/lib/incidentiq/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Layers,
  Network,
  ShieldAlert,
  Globe,
  Server,
  Users,
  ShieldCheck,
  ChevronRight,
  AlertTriangle,
  Info,
} from 'lucide-react';

export const BlastRadiusView: React.FC = () => {
  const { blastRadiusNodes } = useIncidentIQ();
  const [selectedNode, setSelectedNode] = useState<BlastRadiusNode | null>(null);

  const getNodeIcon = (type: BlastRadiusNode['type']) => {
    switch (type) {
      case 'INCIDENT':
        return <ShieldAlert className="w-4 h-4 text-rose-400" />;
      case 'REGION':
        return <Globe className="w-4 h-4 text-cyan-400" />;
      case 'SERVICE':
        return <Server className="w-4 h-4 text-indigo-400" />;
      case 'CUSTOMER':
        return <Users className="w-4 h-4 text-amber-400" />;
      default:
        return <Layers className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusBadge = (status: BlastRadiusNode['status']) => {
    switch (status) {
      case 'CRITICAL':
        return <Badge className="bg-rose-500/20 text-rose-300 border-rose-500/40 text-[9px] font-mono">CRITICAL</Badge>;
      case 'DEGRADED':
        return <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-[9px] font-mono">DEGRADED</Badge>;
      case 'ISOLATED':
        return <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[9px] font-mono">ISOLATED</Badge>;
      case 'HEALTHY':
        return <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[9px] font-mono">HEALTHY</Badge>;
    }
  };

  // Group nodes by level in tree
  const incidentNode = blastRadiusNodes.find((n) => n.type === 'INCIDENT');
  const regionNode = blastRadiusNodes.find((n) => n.type === 'REGION');
  const serviceNodes = blastRadiusNodes.filter((n) => n.type === 'SERVICE');
  const customerNodes = blastRadiusNodes.filter((n) => n.type === 'CUSTOMER');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Interactive Relationship Topology
            </span>
            <Badge variant="outline" className="border-indigo-500/40 text-indigo-300 bg-indigo-500/10 text-[10px] font-mono">
              MULTI-TIER BLAST RADIUS
            </Badge>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Network className="w-5 h-5 text-indigo-400" />
            Incident Blast-Radius Hierarchy
          </h3>
        </div>

        <span className="text-xs text-slate-400 font-mono self-start sm:self-auto">
          Click any node to inspect persisted entity telemetry
        </span>
      </div>

      {/* Multi-Tier Tree Visualization */}
      <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
        {/* Tier 1: Incident Root */}
        {incidentNode && (
          <div className="flex flex-col items-center">
            <div
              onClick={() => setSelectedNode(incidentNode)}
              className="bg-slate-900 hover:bg-slate-850 border border-rose-500/50 hover:border-rose-400 p-3 rounded-xl shadow-lg cursor-pointer transition-all flex items-center gap-3 w-full max-w-md group"
            >
              <div className="w-8 h-8 rounded-lg bg-rose-500/20 border border-rose-500/40 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono">{incidentNode.name}</span>
                  {getStatusBadge(incidentNode.status)}
                </div>
                <p className="text-[11px] text-slate-400 truncate">{incidentNode.details}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0" />
            </div>

            {/* Tree Branch Line */}
            <div className="w-0.5 h-4 bg-slate-700 my-1" />
          </div>
        )}

        {/* Tier 2: Region */}
        {regionNode && (
          <div className="flex flex-col items-center">
            <div
              onClick={() => setSelectedNode(regionNode)}
              className="bg-slate-900 hover:bg-slate-850 border border-cyan-500/40 hover:border-cyan-400 p-2.5 rounded-lg shadow cursor-pointer transition-all flex items-center gap-3 w-full max-w-sm group"
            >
              <div className="w-7 h-7 rounded-md bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center shrink-0">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 font-mono">{regionNode.name}</span>
                  {getStatusBadge(regionNode.status)}
                </div>
                <p className="text-[10px] text-slate-400 truncate">{regionNode.details}</p>
              </div>
            </div>

            {/* Tree Branch Line */}
            <div className="w-0.5 h-4 bg-slate-700 my-1" />
          </div>
        )}

        {/* Tier 3: Affected Services Grid */}
        <div className="space-y-1">
          <div className="text-[10px] font-mono text-center uppercase tracking-wider text-slate-400">
            &darr; Dependent Service Infrastructure &darr;
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-3xl mx-auto">
            {serviceNodes.map((node) => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className="bg-slate-900 hover:bg-slate-850 border border-indigo-500/30 hover:border-indigo-400 p-2.5 rounded-lg cursor-pointer transition-all space-y-1 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-bold text-xs text-white">
                    <Server className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="truncate">{node.name}</span>
                  </div>
                  {getStatusBadge(node.status)}
                </div>
                <div className="text-[11px] font-mono text-indigo-300 truncate">{node.metric}</div>
                <p className="text-[10px] text-slate-400 line-clamp-1">{node.details}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center my-2">
            <div className="w-0.5 h-4 bg-slate-700" />
          </div>
        </div>

        {/* Tier 4: Affected Customers Grid */}
        <div className="space-y-1">
          <div className="text-[10px] font-mono text-center uppercase tracking-wider text-slate-400">
            &darr; Impacted Tenant Workloads &darr;
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 max-w-5xl mx-auto">
            {customerNodes.map((node) => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-2.5 rounded-lg border cursor-pointer transition-all space-y-1 group ${
                  node.status === 'CRITICAL'
                    ? 'bg-rose-950/20 border-rose-500/40 hover:border-rose-300'
                    : node.status === 'ISOLATED'
                    ? 'bg-emerald-950/20 border-emerald-500/30 hover:border-emerald-300 opacity-70'
                    : 'bg-slate-900 border-slate-800 hover:border-amber-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-100 truncate">{node.name}</span>
                  {getStatusBadge(node.status)}
                </div>
                <div className="text-[10px] font-mono text-cyan-300">{node.metric}</div>
                {node.risk && (
                  <div className="text-[10px] font-mono text-rose-300 truncate">{node.risk}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Node Inspection Modal */}
      {selectedNode && (
        <Dialog open={Boolean(selectedNode)} onOpenChange={() => setSelectedNode(null)}>
          <DialogContent className="max-w-md bg-slate-900 border-slate-800 text-slate-100">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-[10px] font-mono border-slate-700 text-slate-300">
                  {selectedNode.type} NODE
                </Badge>
                {getStatusBadge(selectedNode.status)}
              </div>
              <DialogTitle className="text-base font-bold text-white mt-1 flex items-center gap-2">
                {getNodeIcon(selectedNode.type)}
                {selectedNode.name}
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400">
                {selectedNode.details}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-2.5 my-2 text-xs">
              {selectedNode.metric && (
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400 font-mono text-[10px] uppercase">Telemetry / Metric:</span>
                  <span className="font-bold text-cyan-300 font-mono">{selectedNode.metric}</span>
                </div>
              )}

              {selectedNode.sla && (
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400 font-mono text-[10px] uppercase">Service Level Agreement:</span>
                  <span className="font-bold text-amber-300 font-mono">{selectedNode.sla}</span>
                </div>
              )}

              {selectedNode.risk && (
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400 font-mono text-[10px] uppercase">Direct Financial Liability:</span>
                  <span className="font-bold text-rose-400 font-mono">{selectedNode.risk}</span>
                </div>
              )}

              <div className="p-2.5 rounded bg-slate-950/60 border border-slate-800/80 text-[11px] text-slate-400 space-y-1">
                <span className="text-slate-300 font-semibold block">Blast Radius Context:</span>
                <p className="leading-relaxed">
                  Entity is fully tracked in IncidentIQ's relational topology model. Anomalies propagate down this dependency path to calculate deterministic customer risk.
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};
