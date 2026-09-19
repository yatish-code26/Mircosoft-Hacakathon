import React, { useState } from 'react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { CorrelationFactor, CorrelationChainStep } from '@/lib/incidentiq/types';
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
  GitMerge,
  HelpCircle,
  Clock,
  Globe,
  Layers,
  Users,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Server,
  AlertOctagon,
} from 'lucide-react';

export const CorrelationChainView: React.FC = () => {
  const { correlationFactors, correlationChain, activeIncident } = useIncidentIQ();
  const [whyModalOpen, setWhyModalOpen] = useState(false);
  const [selectedStep, setSelectedStep] = useState<CorrelationChainStep | null>(null);

  const getFactorIcon = (factor: CorrelationFactor['factor']) => {
    switch (factor) {
      case 'Temporal Alignment':
        return <Clock className="w-4 h-4 text-amber-400" />;
      case 'Regional Alignment':
        return <Globe className="w-4 h-4 text-cyan-400" />;
      case 'Service Dependency':
        return <Layers className="w-4 h-4 text-indigo-400" />;
      case 'Customer Symptom Alignment':
        return <Users className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
      {/* Header with Why Correlated action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Deterministic Reasoning Chain
            </span>
            <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 bg-cyan-500/10 text-[10px] font-mono">
              4 FACTORS VERIFIED
            </Badge>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <GitMerge className="w-5 h-5 text-cyan-400" />
            Operational Signal Correlation Chain
          </h3>
        </div>

        <Button
          size="sm"
          variant="outline"
          onClick={() => setWhyModalOpen(true)}
          className="h-8 text-xs border-cyan-500/40 hover:bg-cyan-950/40 text-cyan-300 font-medium gap-1.5 shadow-sm self-start sm:self-auto"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          Why Correlated?
        </Button>
      </div>

      {/* Summary Banner */}
      <div className="bg-slate-950/60 border border-slate-800/80 p-3 rounded-lg text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            <strong className="text-white">Deterministic Proof: </strong>
            4 independent signal families converged within 5 minutes in <code className="text-cyan-300 font-mono">ap-southeast-1</code>.
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-400">
          Convergence window: 14:28 - 14:33 UTC
        </span>
      </div>

      {/* Visual Chain Steps Grid / Flow */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
        {correlationChain.map((step, index) => {
          const isLast = index === correlationChain.length - 1;

          return (
            <div
              key={step.id}
              onClick={() => setSelectedStep(step)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 relative group ${
                isLast
                  ? 'bg-rose-950/20 border-rose-500/40 hover:border-rose-400'
                  : 'bg-slate-950/60 border-slate-800 hover:border-cyan-500/50 hover:bg-slate-950'
              }`}
            >
              {/* Step indicator */}
              <div className="flex items-center justify-between">
                <Badge
                  className={`font-mono text-[9px] ${
                    isLast
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  STEP 0{step.stepNumber}
                </Badge>
                <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-400">
                  {step.timestamp.replace(' UTC', '')}
                </span>
              </div>

              {/* Title & Signal */}
              <div>
                <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {step.title}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{step.subtitle}</p>
              </div>

              {/* Metric & Deviation */}
              <div className="bg-slate-900/90 rounded p-2 border border-slate-800/80 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 truncate max-w-[90px]">{step.signalName}</span>
                  <span className="font-mono font-bold text-slate-200">{step.observedValue}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-slate-500">Base: {step.baseline}</span>
                  <span className={isLast ? 'text-rose-400 font-bold' : 'text-amber-400 font-semibold'}>
                    {step.deviation}
                  </span>
                </div>
              </div>

              {/* Service & Region Pill */}
              <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800/60">
                <span className="truncate">{step.service}</span>
                <span className="text-cyan-400 text-[9px]">details &rarr;</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4 Convergence Factor Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2">
        {correlationFactors.map((factor) => (
          <div
            key={factor.id}
            onClick={() => setWhyModalOpen(true)}
            className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/80 hover:border-slate-700 cursor-pointer transition-all space-y-1"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-semibold text-slate-200 text-xs">
                {getFactorIcon(factor.factor)}
                <span>{factor.factor}</span>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[9px] font-mono">
                VERIFIED &check;
              </Badge>
            </div>
            <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
              {factor.summary}
            </p>
          </div>
        ))}
      </div>

      {/* "Why Correlated?" Modal */}
      <Dialog open={whyModalOpen} onOpenChange={setWhyModalOpen}>
        <DialogContent className="max-w-2xl bg-slate-900 border-slate-800 text-slate-100">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px] font-mono">
                CORRELATION ENGINE &bull; 4 DIMENSIONS
              </Badge>
              <span className="text-xs font-mono text-slate-400">
                Target: {activeIncident ? activeIncident.id : 'INC-SEA-8841'}
              </span>
            </div>
            <DialogTitle className="text-lg font-bold text-white mt-1 flex items-center gap-2">
              <GitMerge className="w-5 h-5 text-cyan-400" />
              Why Did IncidentIQ Correlate These Signals?
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-400">
              Deterministic mathematical alignment proves these anomalies stem from a single shared degradation rather than isolated transient noise.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 my-2 text-xs">
            {correlationFactors.map((factor, i) => (
              <div key={factor.id} className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold flex items-center justify-center text-[10px]">
                      {i + 1}
                    </span>
                    <h5 className="font-bold text-slate-100 text-sm flex items-center gap-1.5">
                      {getFactorIcon(factor.factor)}
                      {factor.factor}
                    </h5>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px] font-mono">
                    MATHEMATICALLY VERIFIED
                  </Badge>
                </div>

                <p className="text-slate-300 text-xs leading-relaxed">{factor.detail}</p>

                <div className="bg-slate-900/80 p-2 rounded border border-slate-800/80 text-[11px] font-mono text-cyan-400">
                  <span className="text-slate-400">Evidence reference: </span>
                  {factor.evidenceReference}
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Step Detail Modal */}
      {selectedStep && (
        <Dialog open={Boolean(selectedStep)} onOpenChange={() => setSelectedStep(null)}>
          <DialogContent className="max-w-lg bg-slate-900 border-slate-800 text-slate-100">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Badge className="bg-cyan-500/20 text-cyan-300 font-mono text-[10px]">
                  STEP #{selectedStep.stepNumber} EVIDENCE
                </Badge>
                <span className="text-xs font-mono text-slate-400">{selectedStep.timestamp}</span>
              </div>
              <DialogTitle className="text-base font-bold text-white mt-1">
                {selectedStep.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400">
                {selectedStep.subtitle}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 my-2 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Observed Metric</span>
                  <div className="text-base font-bold text-rose-400 font-mono mt-0.5">
                    {selectedStep.observedValue}
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">Normal base: {selectedStep.baseline}</span>
                </div>

                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Baseline Deviation</span>
                  <div className="text-base font-bold text-amber-300 font-mono mt-0.5">
                    {selectedStep.deviation}
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">High statistical anomaly</span>
                </div>
              </div>

              <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Telemetry Origin</span>
                <div className="flex items-center justify-between text-slate-200">
                  <span>Service: <strong className="text-cyan-300">{selectedStep.service}</strong></span>
                  <span>Region: <strong className="text-cyan-300">{selectedStep.region}</strong></span>
                </div>
                <div className="text-[11px] font-mono text-slate-400 pt-1">
                  Source: {selectedStep.evidenceSource}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};
