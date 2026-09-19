import React from 'react';
import {
  X,
  Building2,
  Layers,
  Server,
  Cpu,
  Globe,
  ShieldAlert,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { CustomerImpact } from '../../lib/incidentiq/types';

interface WhyAmIAffectedModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer?: CustomerImpact;
  onNavigateStatus?: () => void;
}

export const WhyAmIAffectedModal: React.FC<WhyAmIAffectedModalProps> = ({
  isOpen,
  onClose,
  customer,
  onNavigateStatus,
}) => {
  if (!isOpen) return null;

  const tenantName = customer?.name || 'Apex Financial Technologies';
  const appName = customer?.applicationName || 'Payment Gateway & Batch Settlement';
  const slaTier = customer?.slaTier || '99.99% Tier-1';
  const degradation = customer?.activeDegradation || 'Elevated P99 timeout rate (+340% latency). Secondary failover required.';

  const dependencyChain = [
    {
      step: 1,
      label: 'Your Organization',
      title: tenantName,
      subtitle: `SLA Tier: ${slaTier}`,
      icon: Building2,
      status: 'AFFECTED',
      color: 'border-blue-500/40 bg-blue-500/10 text-blue-400',
    },
    {
      step: 2,
      label: 'Tenant Application',
      title: appName,
      subtitle: 'Ingress Port: 443 (HTTPS / mTLS)',
      icon: Layers,
      status: 'DEGRADED',
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
    },
    {
      step: 3,
      label: 'Internal Upstream',
      title: 'Payment Router (Envoy Proxy)',
      subtitle: 'Circuit breaker tripped · 1,840ms P99',
      icon: Cpu,
      status: 'FAILING',
      color: 'border-rose-500/40 bg-rose-500/10 text-rose-400',
    },
    {
      step: 4,
      label: 'Cloud Infrastructure',
      title: 'API Gateway Ingress Mesh',
      subtitle: 'Kong Ingress Controller cluster',
      icon: Server,
      status: 'IMPACTED',
      color: 'border-rose-500/40 bg-rose-500/10 text-rose-400',
    },
    {
      step: 5,
      label: 'Physical Region',
      title: 'ap-southeast-1 (Singapore)',
      subtitle: 'Edge PoP AZ-1 & AZ-2 socket exhaustion',
      icon: Globe,
      status: 'ROOT ZONE',
      color: 'border-rose-500/40 bg-rose-500/10 text-rose-400',
    },
    {
      step: 6,
      label: 'Correlated Incident',
      title: 'INC-SEA-8841 (Critical)',
      subtitle: 'Regional API Degradation Ingress',
      icon: ShieldAlert,
      status: 'ACTIVE P1',
      color: 'border-red-500/60 bg-red-500/20 text-red-300',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/70 rounded-2xl shadow-2xl shadow-rose-950/20 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                Why Am I Affected?
                <span className="text-xs font-mono uppercase px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/30 text-rose-300">
                  Dependency Trace
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Deterministic blast-radius map explaining service disruption for <span className="text-slate-200 font-medium">{tenantName}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Summary Box */}
          <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                  Root Incident Connection
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                {degradation}
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-xs font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              98% Correlation Confidence
            </div>
          </div>

          {/* Visual Dependency Trace */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
              <span>Upstream Dependency Path</span>
              <span className="text-slate-500">Trace Depth: 6 Hops</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {dependencyChain.map((node, index) => {
                const IconComponent = node.icon;
                return (
                  <div
                    key={node.step}
                    className={`relative p-4 rounded-xl border ${node.color} flex flex-col justify-between transition-all hover:scale-[1.01] shadow-sm`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-md bg-slate-900/60 border border-current">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          Hop {node.step}: {node.label}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950/60 border border-current font-semibold">
                        {node.status}
                      </span>
                    </div>

                    <div className="mt-1">
                      <h4 className="text-sm font-semibold text-slate-100">{node.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{node.subtitle}</p>
                    </div>

                    {index < dependencyChain.length - 1 && (
                      <div className="hidden lg:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10 p-0.5 rounded-full bg-slate-900 text-slate-500">
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Diagnostic Metrics Matrix */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono uppercase text-slate-500 block">P99 Latency</span>
              <span className="text-base font-semibold font-mono text-rose-400">1,840 ms</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">SLA: &lt; 250ms (+636%)</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono uppercase text-slate-500 block">HTTP 504 Timeout Rate</span>
              <span className="text-base font-semibold font-mono text-rose-400">8.42%</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Threshold: &lt; 0.10%</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono uppercase text-slate-500 block">Cross-Region Failover</span>
              <span className="text-base font-semibold font-mono text-amber-400">Degraded</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Egress pipe 94% busy</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono uppercase text-slate-500 block">Recovery Status</span>
              <span className="text-base font-semibold font-mono text-emerald-400">Active</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Envoy rate limiter live</span>
            </div>
          </div>

          {/* Recovery and Next Steps */}
          <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-blue-300 uppercase tracking-wide">
                  Autonomous Protection Active
                </h4>
                <p className="text-xs text-slate-300">
                  IncidentIQ has prioritized queue allocation for Tier-1 tenant traffic to prevent settlement drop-offs.
                </p>
              </div>
            </div>
            {onNavigateStatus && (
              <button
                onClick={() => {
                  onClose();
                  onNavigateStatus();
                }}
                className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-medium text-white transition-colors"
              >
                <span>Live Status</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-slate-800 bg-slate-900/80 text-xs text-slate-400">
          <span>Incident Reference: <span className="font-mono text-slate-200">INC-SEA-8841</span></span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors"
          >
            Close Trace
          </button>
        </div>
      </div>
    </div>
  );
};
