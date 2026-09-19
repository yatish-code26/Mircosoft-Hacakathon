import React from 'react';
import { AppLayout } from '@/components/incidentiq/AppLayout';
import { ErrorBoundary } from '@/components/incidentiq/ErrorBoundary';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  BrainCircuit,
  Sparkles,
  Search,
  AlertTriangle,
  RefreshCw,
  ShieldAlert,
  Server,
  FileCheck2,
  AlertCircle,
  Clock,
  Layers,
  HelpCircle,
} from 'lucide-react';

export const Investigations: React.FC = () => {
  const { activeIncident, investigation, signals, runQwenInvestigation } = useIncidentIQ();

  return (
    <AppLayout>
      <ErrorBoundary fallbackTitle="Investigation Workspace encountered an issue.">
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  AI Root Cause Intelligence
                </span>
                <Badge variant="outline" className="border-indigo-500/40 text-indigo-300 text-[10px] font-mono">
                  Engine: Qwen 3.8 Max Preview
                </Badge>
              </div>
              <h1 className="text-xl font-bold text-white tracking-tight mt-0.5 flex items-center gap-2">
                <BrainCircuit className="w-6 h-6 text-indigo-400" />
                Evidence-Grounded Investigation Workspace
              </h1>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                Qwen 3.8 Max Preview analyzes immutable evidence snapshots compiled from normalized operational signals. AI hypotheses are ranked with supporting and missing evidence citations.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {activeIncident && (
                <Button
                  onClick={runQwenInvestigation}
                  disabled={investigation.state === 'RUNNING'}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs gap-1.5 shadow-md shadow-indigo-600/20"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${investigation.state === 'RUNNING' ? 'animate-spin' : ''}`} />
                  {investigation.state === 'RUNNING' ? 'Running Reasoning...' : 'Trigger Qwen Reasoning'}
                </Button>
              )}
            </div>
          </div>

          {/* Engine Status Callout Bar */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-mono text-slate-400 uppercase text-[11px]">Runtime Status:</span>
              <Badge
                className={`font-mono text-xs ${
                  investigation.state === 'COMPLETED'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : investigation.state === 'RUNNING'
                    ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40 animate-pulse'
                    : investigation.state === 'UNAVAILABLE'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                {investigation.state}
              </Badge>
              <span className="text-slate-400 font-mono text-[11px]">
                Target Model: alibaba/qwen-3.8-max
              </span>
            </div>

            <div className="text-[11px] font-mono text-slate-400">
              Provider configured: {investigation.runtimeConfigured ? 'YES (Live Gateway)' : 'NO (Unconfigured)'}
            </div>
          </div>

          {/* If No Incident */}
          {!activeIncident && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center space-y-3">
              <Search className="w-10 h-10 text-slate-600 mx-auto" />
              <h3 className="text-base font-bold text-white">No Incident Under Investigation</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Trigger a simulation from the top navigation bar to generate multi-signal telemetry and declare an incident for AI investigation.
              </p>
            </div>
          )}

          {/* If Incident is Active and State is UNAVAILABLE */}
          {activeIncident && investigation.state === 'UNAVAILABLE' && (
            <div className="bg-amber-950/20 border border-amber-500/40 rounded-xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-amber-300">
                    Qwen investigation is currently unavailable because its runtime invocation is not configured.
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                    Per Phase 11 of the Microsoft Hackathon specification, IncidentIQ preserves strict model integrity. We never substitute GPT, Gemini, or Claude, and we do not synthesize fake AI reasoning output when the provider is unconfigured.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs border-t border-amber-500/20">
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] uppercase font-mono text-slate-400 block">Designated Engine</span>
                  <span className="font-mono font-bold text-slate-200 mt-1 block">Qwen 3.8 Max Preview</span>
                  <span className="text-[10px] text-slate-400 font-mono block mt-0.5">alibaba/qwen-3.8-max</span>
                </div>

                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] uppercase font-mono text-slate-400 block">Required Env Variable</span>
                  <span className="font-mono text-cyan-400 mt-1 block">VITE_QWEN_API_KEY</span>
                  <span className="text-[10px] text-slate-400 font-mono block mt-0.5">VITE_QWEN_API_ENDPOINT</span>
                </div>

                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] uppercase font-mono text-slate-400 block">Telemetry Safety</span>
                  <span className="font-bold text-emerald-400 mt-1 block">Deterministic Pipeline Active</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Operational signals verified</span>
                </div>
              </div>
            </div>
          )}

          {/* If Incident is Active and State is COMPLETED */}
          {activeIncident && investigation.state === 'COMPLETED' && (
            <div className="space-y-6">
              {/* Evidence Snapshot Accordion / Overview */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-mono font-semibold uppercase text-cyan-400">
                    Immutable Evidence Snapshot &bull; Dispatched to Qwen
                  </span>
                  <Badge variant="outline" className="text-[10px] font-mono border-slate-700 text-slate-300">
                    5 Observed Telemetry Signals
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  {signals.map((sig) => (
                    <div key={sig.id} className="bg-slate-950/60 border border-slate-800/80 p-3 rounded-lg space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-200">{sig.name}</span>
                        <Badge className="bg-blue-600/30 text-blue-300 text-[9px] font-mono">OBSERVED</Badge>
                      </div>
                      <div className="font-mono text-slate-300 text-xs">
                        {sig.currentValue} {sig.unit} (base: {sig.baselineValue} {sig.unit})
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2">{sig.observedEvidenceText}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hypotheses Breakdown */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    Ranked Root Cause Hypotheses
                  </h3>
                  <span className="text-xs font-mono text-amber-400 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    AI Hypothesis &bull; Never treat as confirmed root cause
                  </span>
                </div>

                <div className="space-y-4">
                  {investigation.hypotheses.map((hyp) => (
                    <div
                      key={hyp.id}
                      className="bg-slate-900 border border-indigo-500/30 rounded-xl p-5 space-y-3 shadow-md"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/40 font-mono text-xs">
                            HYPOTHESIS #{hyp.rank}
                          </Badge>
                          <h4 className="text-base font-bold text-white">{hyp.title}</h4>
                        </div>
                        <span className="text-xs font-mono text-indigo-300">
                          Model Estimated Confidence: {hyp.confidenceEstimate}%
                        </span>
                      </div>

                      <p className="text-xs text-slate-200 leading-relaxed font-sans">{hyp.summary}</p>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-slate-800 text-xs">
                        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 space-y-1">
                          <span className="font-mono text-[10px] uppercase text-emerald-400 font-semibold block">
                            Supporting Evidence:
                          </span>
                          <ul className="list-disc list-inside text-slate-300 text-[11px] space-y-0.5">
                            {hyp.supportingEvidence.map((ev, i) => (
                              <li key={i}>{ev}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 space-y-1">
                          <span className="font-mono text-[10px] uppercase text-rose-400 font-semibold block">
                            Contradicting Evidence:
                          </span>
                          <ul className="list-disc list-inside text-slate-300 text-[11px] space-y-0.5">
                            {hyp.contradictingEvidence.length > 0 ? (
                              hyp.contradictingEvidence.map((ev, i) => <li key={i}>{ev}</li>)
                            ) : (
                              <li className="text-slate-500 italic">None identified in snapshot</li>
                            )}
                          </ul>
                        </div>

                        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 space-y-1">
                          <span className="font-mono text-[10px] uppercase text-amber-400 font-semibold block">
                            Missing / Unknown Data:
                          </span>
                          <ul className="list-disc list-inside text-slate-300 text-[11px] space-y-0.5">
                            {hyp.unknowns.map((un, i) => (
                              <li key={i}>{un}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </ErrorBoundary>
    </AppLayout>
  );
};

export default Investigations;
