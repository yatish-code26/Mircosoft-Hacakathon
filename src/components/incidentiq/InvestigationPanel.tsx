import React from 'react';
import {
  BrainCircuit,
  Sparkles,
  AlertCircle,
  HelpCircle,
  RefreshCw,
  FileSearch,
  ExternalLink,
  ShieldCheck,
  Ban,
  Clock,
} from 'lucide-react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export const InvestigationPanel: React.FC = () => {
  const { activeIncident, investigation, runQwenInvestigation } = useIncidentIQ();

  const getStatusBadge = () => {
    switch (investigation.state) {
      case 'READY':
        return (
          <Badge variant="outline" className="border-slate-700 text-slate-300 bg-slate-800/40 text-[10px] font-mono">
            READY FOR INVESTIGATION
          </Badge>
        );
      case 'RUNNING':
        return (
          <Badge className="bg-indigo-600/30 text-indigo-300 border-indigo-500/40 text-[10px] font-mono animate-pulse">
            REASONING IN PROGRESS...
          </Badge>
        );
      case 'COMPLETED':
        return (
          <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px] font-mono">
            INVESTIGATION COMPLETED
          </Badge>
        );
      case 'UNAVAILABLE':
        return (
          <Badge variant="outline" className="border-amber-500/40 text-amber-300 bg-amber-500/10 text-[10px] font-mono">
            RUNTIME UNAVAILABLE
          </Badge>
        );
      case 'FAILED':
        return (
          <Badge variant="destructive" className="text-[10px] font-mono">
            EXECUTION FAILED
          </Badge>
        );
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Evidence-Grounded Intelligence
            </span>
            {getStatusBadge()}
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-indigo-400" />
            Qwen AI Reasoning &bull; {investigation.modelName}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {activeIncident && (
            <Button
              size="sm"
              variant="outline"
              disabled={investigation.state === 'RUNNING'}
              onClick={runQwenInvestigation}
              className="h-8 text-xs border-indigo-500/40 hover:bg-indigo-950/40 text-indigo-300 font-medium gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${investigation.state === 'RUNNING' ? 'animate-spin' : ''}`} />
              Re-evaluate Evidence
            </Button>
          )}

          <Button asChild size="sm" variant="ghost" className="h-8 text-xs text-slate-400 hover:text-slate-100">
            <Link to={activeIncident ? `/investigations/${activeIncident.id}` : '/investigations'}>
              Full Workspace
              <ExternalLink className="w-3 h-3 ml-1" />
            </Link>
          </Button>
        </div>
      </div>

      {/* When incident is not active */}
      {!activeIncident && (
        <div className="p-6 text-center space-y-2 bg-slate-950/40 rounded-lg border border-slate-800/60">
          <FileSearch className="w-8 h-8 mx-auto text-slate-600" />
          <p className="text-sm font-medium text-slate-400">
            No incident is currently under investigation.
          </p>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            When operational signals converge into an incident, an immutable evidence snapshot will be dispatched to Qwen 3.8 Max Preview.
          </p>
        </div>
      )}

      {/* Explicit UNAVAILABLE state (Phase 5 & 11) */}
      {activeIncident && investigation.state === 'UNAVAILABLE' && (
        <div className="bg-amber-950/20 border border-amber-500/30 rounded-lg p-4 space-y-3">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-amber-300">
                Qwen investigation is currently unavailable because its runtime invocation is not configured.
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                IncidentIQ enforces model integrity. We do not display fake AI output, substitute OpenAI/Anthropic models, or invent hallucinated conclusions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs border-t border-amber-500/20">
            <div className="bg-slate-950/60 p-2.5 rounded border border-slate-800/80">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Target Engine</span>
              <div className="text-slate-200 font-mono font-medium mt-0.5">alibaba/qwen-3.8-max</div>
            </div>
            <div className="bg-slate-950/60 p-2.5 rounded border border-slate-800/80">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Action Required</span>
              <div className="text-slate-200 font-medium mt-0.5">Configure VITE_QWEN_API_KEY in environment</div>
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-slate-950/40 p-2 rounded border border-slate-800/60">
            <span className="font-semibold text-slate-300">Operational continuity: </span>
            Deterministic signal correlation, customer impact calculation, and runbook-backed recovery actions remain 100% operational from real observed telemetry.
          </div>
        </div>
      )}

      {/* COMPLETED / Active Investigation Display */}
      {activeIncident && investigation.state === 'COMPLETED' && (
        <div className="space-y-4">
          {/* AI Hypotheses Cards */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300 font-mono">
                Ranked Hypotheses &bull; Qwen 3.8 Max Preview
              </span>
              <span className="text-[10px] text-amber-400 font-mono flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Hypothesis only &bull; Not verified root cause
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {investigation.hypotheses.map((hyp) => (
                <div
                  key={hyp.id}
                  className="bg-slate-950/80 border border-indigo-500/30 rounded-lg p-3.5 space-y-2 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-indigo-600/30 text-indigo-300 border-indigo-500/40 text-[10px] font-mono">
                        AI HYPOTHESIS #{hyp.rank}
                      </Badge>
                      <h4 className="text-sm font-semibold text-slate-100">{hyp.title}</h4>
                    </div>
                    <div className="text-xs font-mono text-indigo-300 font-medium">
                      Est. Confidence: {hyp.confidenceEstimate}%
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{hyp.summary}</p>

                  {/* Supporting vs Contradicting Evidence */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-800/80 text-xs">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-semibold text-emerald-400 uppercase">
                        Supporting Evidence (Observed):
                      </span>
                      <ul className="list-disc list-inside text-slate-300 text-[11px] space-y-0.5">
                        {hyp.supportingEvidence.map((ev, i) => (
                          <li key={i} className="truncate" title={ev}>
                            {ev}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-semibold text-amber-400 uppercase">
                        Missing / Unknown Evidence:
                      </span>
                      <ul className="list-disc list-inside text-slate-300 text-[11px] space-y-0.5">
                        {hyp.unknowns.map((un, i) => (
                          <li key={i} className="truncate" title={un}>
                            {un}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mandatory Disclaimer */}
          <div className="p-2.5 rounded bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>
              {investigation.disclaimer}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
