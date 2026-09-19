import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AppLayout } from '@/components/incidentiq/AppLayout';
import { ErrorBoundary } from '@/components/incidentiq/ErrorBoundary';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EvidenceTimelineView } from '@/components/incidentiq/EvidenceTimelineView';
import { CorrelationChainView } from '@/components/incidentiq/CorrelationChainView';
import { BlastRadiusView } from '@/components/incidentiq/BlastRadiusView';
import { UnknownsPanel } from '@/components/incidentiq/UnknownsPanel';
import { CustomerWhyModal } from '@/components/incidentiq/CustomerWhyModal';
import { CustomerImpact } from '@/lib/incidentiq/types';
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
  ArrowLeft,
  Globe,
  Users,
  Wrench,
  FileCode2,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Building,
  Maximize2,
  Minimize2,
} from 'lucide-react';

export const Investigations: React.FC = () => {
  const { incidentId } = useParams<{ incidentId?: string }>();
  const navigate = useNavigate();
  const {
    activeIncident,
    investigation,
    signals,
    customerImpacts,
    recoveryRecommendations,
    runQwenInvestigation,
    activateDemoIncident,
    workflowStep,
    setWorkflowStep,
  } = useIncidentIQ();

  const [selectedWhyCustomer, setSelectedWhyCustomer] = useState<CustomerImpact | null>(null);
  const [isFullScreen, setIsFullScreen] = useState<boolean>(false);

  // If navigated directly to /investigations/:id or /investigations without an active incident,
  // auto-activate the incident so the workspace is immediately accessible and useful.
  useEffect(() => {
    if (!activeIncident) {
      activateDemoIncident();
    }
  }, [activeIncident, activateDemoIncident]);

  useEffect(() => {
    setWorkflowStep('INVESTIGATE');
  }, [setWorkflowStep]);

  const currentIncident = activeIncident || {
    id: incidentId || 'INC-SEA-8841',
    title: 'Regional API Degradation — Southeast Asia Edge Ingress',
    severity: 'P1 - Critical' as const,
    status: 'INVESTIGATING' as const,
    region: 'ap-southeast-1 (Singapore)',
    affectedServices: ['api-gateway', 'auth-service', 'payment-router'],
    startedAt: '14:28:12 UTC',
    detectedAt: '14:33:04 UTC',
    correlationReason:
      'Multi-signal convergence confirmed: P99 latency spike (+345ms) correlated with 504 gateway timeout surge (8.42%), downstream auth validation delays, and 19 enterprise tenant escalations within an identical 5-minute time window in ap-southeast-1.',
    observedSignals: [
      'Latency increased: 42ms -> 385ms (862% spike)',
      '504 errors increased: 0.02% -> 8.42% of ingress requests',
      'Authentication failures increased: 2/min -> 184/min',
      'Regional concentration detected: 100% of anomalies isolated to ap-southeast-1',
      'Customer reports increased: 19 tickets logged in 15 minutes',
    ],
    evidenceCount: 5,
  };

  return (
    <AppLayout>
      <ErrorBoundary fallbackTitle="Investigation Workspace encountered an issue.">
        <div className={isFullScreen ? 'fixed inset-0 z-50 bg-slate-950 p-6 overflow-y-auto space-y-6' : 'space-y-6'}>
          {/* Top Back Navigation & Incident Identity */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/command')}
                className="h-8 text-xs border-slate-800 text-slate-300 hover:bg-slate-900 gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Incident Command Center
              </Button>
              <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                <span>Incident Ref:</span>
                <span className="font-bold text-rose-400">{currentIncident.id}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setIsFullScreen(!isFullScreen)}
                className="h-8 text-xs border-slate-800 text-slate-300 hover:bg-slate-900 gap-1.5"
                title={isFullScreen ? 'Exit Full-Screen Investigation Mode' : 'Enter Full-Screen Focused Workspace'}
              >
                {isFullScreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                {isFullScreen ? 'Standard View' : 'Full-Screen Mode'}
              </Button>

              <Button
                size="sm"
                onClick={runQwenInvestigation}
                disabled={investigation.state === 'RUNNING'}
                className="h-8 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-medium gap-1.5 shadow-md"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${investigation.state === 'RUNNING' ? 'animate-spin' : ''}`} />
                {investigation.state === 'RUNNING' ? 'Executing Reasoning...' : 'Trigger Qwen Reasoning'}
              </Button>
            </div>
          </div>

          {/* Traceable Forensic Chain Bar */}
          <div className="bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl flex items-center gap-2 overflow-x-auto scrollbar-none text-xs font-mono">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider px-1">
              FORENSIC TRACE:
            </span>
            <a
              href="#inv-evidence"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 transition-colors shrink-0"
            >
              1. SIGNAL
            </a>
            <span className="text-slate-600">→</span>
            <a
              href="#inv-correlation"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 transition-colors shrink-0"
            >
              2. RELATIONSHIP
            </a>
            <span className="text-slate-600">→</span>
            <a
              href="#inv-blast-radius"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-indigo-300 transition-colors shrink-0"
            >
              3. INCIDENT
            </a>
            <span className="text-slate-600">→</span>
            <a
              href="#inv-hypotheses"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-purple-300 transition-colors shrink-0"
            >
              4. HYPOTHESIS
            </a>
            <span className="text-slate-600">→</span>
            <a
              href="#inv-unknowns"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 transition-colors shrink-0"
            >
              5. UNKNOWNS
            </a>
            <span className="text-slate-600">→</span>
            <a
              href="#inv-customers"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-rose-300 transition-colors shrink-0"
            >
              6. CUSTOMER
            </a>
            <span className="text-slate-600">→</span>
            <a
              href="#inv-recovery"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-300 transition-colors shrink-0"
            >
              7. ACTION
            </a>
          </div>

          {/* Incident Master Header Banner */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-indigo-500 to-cyan-500" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 text-[10px] font-mono">
                    INCIDENT INVESTIGATION WORKSPACE
                  </Badge>
                  <Badge className="bg-rose-500/20 text-rose-300 border-rose-500/40 text-[10px] font-mono font-bold">
                    {currentIncident.severity}
                  </Badge>
                  <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-[10px] font-mono animate-pulse">
                    STATUS: {currentIncident.status}
                  </Badge>
                  <span className="text-xs font-mono text-slate-400">Ref: {currentIncident.id}</span>
                </div>

                <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {currentIncident.title}
                </h1>

                <p className="text-xs text-slate-300 max-w-4xl leading-relaxed">
                  <span className="text-cyan-400 font-medium">Correlation convergence: </span>
                  {currentIncident.correlationReason}
                </p>
              </div>

              {/* Quick Metadata Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs font-mono pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-800">
                <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    Region
                  </div>
                  <div className="text-slate-200 font-bold mt-0.5 truncate">{currentIncident.region}</div>
                </div>

                <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    Timeline Start
                  </div>
                  <div className="text-slate-200 font-bold mt-0.5">{currentIncident.startedAt}</div>
                </div>

                <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800 col-span-2 sm:col-span-1">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                    <Layers className="w-3.5 h-3.5 text-indigo-400" />
                    Services
                  </div>
                  <div className="text-slate-200 font-bold mt-0.5 truncate text-[11px]">
                    {currentIncident.affectedServices.join(', ')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Qwen Provider State Banner (Strict Technical Honesty) */}
          <div id="inv-hypotheses" className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-indigo-400" />
                <h3 className="text-sm font-bold text-white uppercase font-mono">
                  Runtime AI Engine &bull; Qwen 3.8 Max Preview
                </h3>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-slate-400">RUNTIME STATUS:</span>
                <Badge
                  className={`text-[10px] font-mono ${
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
              </div>
            </div>

            {/* When Qwen runtime is UNAVAILABLE */}
            {investigation.state === 'UNAVAILABLE' && (
              <div className="bg-amber-950/20 border border-amber-500/30 rounded-lg p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-amber-300">
                      Qwen investigation is currently unavailable because its runtime invocation is not configured.
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      IncidentIQ preserves strict model integrity per Hackathon Phase 11 rules. We never substitute OpenAI, Anthropic, or Gemini models, and we do not synthesize fake local AI reasoning output when the provider is unconfigured.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs border-t border-amber-500/20 font-mono">
                  <div className="bg-slate-950/70 p-2.5 rounded border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block">Designated Engine</span>
                    <span className="text-slate-200 font-bold mt-0.5 block">alibaba/qwen-3.8-max</span>
                  </div>
                  <div className="bg-slate-950/70 p-2.5 rounded border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block">Required Env Variable</span>
                    <span className="text-cyan-400 font-bold mt-0.5 block">VITE_QWEN_API_KEY</span>
                  </div>
                  <div className="bg-slate-950/70 p-2.5 rounded border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block">Operational Continuity</span>
                    <span className="text-emerald-400 font-bold mt-0.5 block">Deterministic Evidence Active</span>
                  </div>
                </div>

                <div className="p-2.5 rounded bg-slate-950/40 border border-slate-800 text-[11px] text-slate-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    <strong>Telemetry Continuity: </strong>
                    All operational evidence, multi-signal correlation, blast radius topology, tenant SLA scoring, and recovery runbooks remain fully verified below.
                  </span>
                </div>
              </div>
            )}

            {/* When Qwen investigation is COMPLETED */}
            {investigation.state === 'COMPLETED' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-indigo-300 uppercase">
                    Ranked AI Hypotheses &bull; Qwen 3.8 Max Preview
                  </span>
                  <span className="text-[10px] font-mono text-amber-400 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    AI Hypothesis &bull; Not verified root cause
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {investigation.hypotheses.map((hyp) => (
                    <div
                      key={hyp.id}
                      className="bg-slate-950/80 border border-indigo-500/30 rounded-xl p-4 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-indigo-600/30 text-indigo-300 border-indigo-500/40 font-mono text-xs">
                            AI HYPOTHESIS #{hyp.rank}
                          </Badge>
                          <h4 className="text-sm font-bold text-white">{hyp.title}</h4>
                        </div>
                        <span className="text-xs font-mono text-indigo-300">
                          Est. Confidence: {hyp.confidenceEstimate}%
                        </span>
                      </div>

                      <p className="text-xs text-slate-200 leading-relaxed">{hyp.summary}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-800 text-xs">
                        <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800 space-y-1">
                          <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold block">
                            Supporting Evidence:
                          </span>
                          <ul className="list-disc list-inside text-slate-300 text-[11px] space-y-0.5">
                            {hyp.supportingEvidence.map((ev, i) => (
                              <li key={i} className="truncate" title={ev}>{ev}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800 space-y-1">
                          <span className="text-[10px] font-mono uppercase text-rose-400 font-semibold block">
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

                        <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800 space-y-1">
                          <span className="text-[10px] font-mono uppercase text-amber-400 font-semibold block">
                            Missing / Unknown Data:
                          </span>
                          <ul className="list-disc list-inside text-slate-300 text-[11px] space-y-0.5">
                            {hyp.unknowns.map((un, i) => (
                              <li key={i} className="truncate" title={un}>{un}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-2.5 rounded bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{investigation.disclaimer}</span>
                </div>
              </div>
            )}
          </div>

          {/* Section 1: Immutable Evidence Timeline View */}
          <div id="inv-evidence">
            <EvidenceTimelineView />
          </div>

          {/* Section 2: Correlation Chain with "Why Correlated?" Interaction */}
          <div id="inv-correlation">
            <CorrelationChainView />
          </div>

          {/* Section 3: Blast Radius Topology Hierarchy */}
          <div id="inv-blast-radius">
            <BlastRadiusView />
          </div>

          {/* Section 4: System Unknowns & Missing Evidence */}
          <div id="inv-unknowns">
            <UnknownsPanel />
          </div>

          {/* Section 5: Customer Impact & SLA Prioritization Drilldown */}
          <div id="inv-customers" className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Tenant Consequence Modeling
                  </span>
                  <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 bg-cyan-500/10 text-[10px] font-mono">
                    CONTRACTUAL SLA IMPACT
                  </Badge>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-cyan-400" />
                  Who Is Affected & Why Prioritized?
                </h3>
              </div>

              <span className="text-xs text-slate-400 font-mono">
                Click any tenant to inspect transparent formula breakdown
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {customerImpacts.map((cust) => {
                const isCritical = cust.impactLevel === 'CRITICAL';
                const isHigh = cust.impactLevel === 'HIGH';

                return (
                  <div
                    key={cust.customerId}
                    className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 transition-all ${
                      isCritical
                        ? 'bg-slate-950 border-rose-500/40 hover:border-rose-300'
                        : isHigh
                        ? 'bg-slate-950 border-amber-500/40 hover:border-amber-300'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge
                          className={`text-[9px] font-mono ${
                            isCritical
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : isHigh
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`}
                        >
                          {cust.impactLevel} IMPACT
                        </Badge>

                        <div className="text-right font-mono">
                          <span className="text-[10px] text-slate-500">PRIORITY: </span>
                          <span className="text-sm font-black text-white">{cust.calculatedPriorityScore}/100</span>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-white">{cust.name}</h4>
                        <div className="text-[10px] font-mono text-cyan-300 mt-0.5">
                          {cust.applicationName || cust.primaryService}
                        </div>
                      </div>

                      <div className="bg-slate-900/90 rounded p-2.5 border border-slate-800 text-[11px] font-mono space-y-1">
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-500">SLA Contract:</span>
                          <span className="text-amber-300">{cust.slaTier}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-500">Direct Loss Risk:</span>
                          <span className="text-rose-400 font-bold">{cust.directLossRisk}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-500">Regional Failover:</span>
                          <span className={cust.failoverAvailable ? 'text-emerald-400' : 'text-rose-400'}>
                            {cust.failoverAvailable ? 'Available' : 'UNAVAILABLE'}
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-400 leading-snug line-clamp-2">
                        {cust.prioritizationReason}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setSelectedWhyCustomer(cust)}
                        className="h-7 text-[11px] text-cyan-300 hover:bg-cyan-950/40 hover:text-cyan-200 px-2"
                      >
                        Why Prioritized?
                      </Button>

                      <Button asChild size="sm" variant="outline" className="h-7 text-xs border-slate-700 text-slate-300">
                        <Link to={`/customers/${cust.customerId}`}>
                          Tenant Dossier
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 6: What Should Happen Next? (Decision Workspace & Escalation) */}
          <div id="inv-recovery" className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="space-y-0.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Question 4: What Should Happen Next?
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-amber-400" />
                  Prepared Recovery Actions & Escalation
                </h3>
              </div>
              <Button asChild size="sm" className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium">
                <Link to="/command">
                  Open Incident Command Center
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px] font-mono">
                  ACTION 01 &bull; VERIFY
                </Badge>
                <h4 className="text-sm font-bold text-white">Transit BGP Verification</h4>
                <p className="text-slate-400 text-[11px]">
                  Confirm peering latency between Singapore Equinix IX and edge proxies via Runbook RB-NET-04.
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-[10px] font-mono">
                  ACTION 02 &bull; WORKAROUND
                </Badge>
                <h4 className="text-sm font-bold text-white">Edge Ingress Traffic Shedding</h4>
                <p className="text-slate-400 text-[11px]">
                  Shed 60% of non-payment static ingress to Hong Kong POP to relieve Singapore Envoy connection pools.
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <Badge className="bg-red-500/20 text-red-300 border-red-500/40 text-[10px] font-mono">
                  ACTION 03 &bull; ESCALATE
                </Badge>
                <h4 className="text-sm font-bold text-white">NetOps Forensic Escalation</h4>
                <p className="text-slate-400 text-[11px]">
                  Transmit package ESC-2026-0919-01 containing packet captures and SLA breach impact to Tier-3 SRE.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Customer Formula Modal */}
        <CustomerWhyModal
          customer={selectedWhyCustomer}
          open={Boolean(selectedWhyCustomer)}
          onOpenChange={(open) => !open && setSelectedWhyCustomer(null)}
        />
      </ErrorBoundary>
    </AppLayout>
  );
};

export default Investigations;
