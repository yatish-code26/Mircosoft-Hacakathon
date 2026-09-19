import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  Send,
  Building2,
  Sparkles,
  Layers,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ExternalLink,
  ChevronRight,
  Loader2,
  HelpCircle,
  Activity,
} from 'lucide-react';
import { useIncidentIQ } from '../lib/incidentiq/store';
import { WhyAmIAffectedModal } from '../components/incidentiq/WhyAmIAffectedModal';
import { CustomerSupportRequest } from '../lib/incidentiq/types';

export const CustomerSupportPortal: React.FC = () => {
  const navigate = useNavigate();
  const {
    customerImpacts,
    activeCustomerId,
    setActiveCustomerId,
    activeCustomer,
    submitSupportRequest,
    supportRequests,
  } = useIncidentIQ();

  const [applicationName, setApplicationName] = useState(
    activeCustomer?.applicationName || 'Payment Gateway & Batch Settlement'
  );
  const [businessImpact, setBusinessImpact] = useState<'Critical' | 'High' | 'Moderate' | 'Low'>('Critical');
  const [problemDescription, setProblemDescription] = useState(
    'Payments are timing out during settlement. P99 latency is exceeding 1.8 seconds and clients are receiving HTTP 504 errors.'
  );
  const [startedAt, setStartedAt] = useState('14:28 UTC (15 mins ago)');

  // Triage state
  const [triageStage, setTriageStage] = useState<number>(0);
  const [isTriaging, setIsTriaging] = useState<boolean>(false);
  const [correlatedResult, setCorrelatedResult] = useState<CustomerSupportRequest | null>(null);

  // Modal state
  const [isWhyModalOpen, setIsWhyModalOpen] = useState<boolean>(false);

  const handleCustomerChange = (newCustomerId: string) => {
    setActiveCustomerId(newCustomerId);
    const selected = customerImpacts.find((c) => c.customerId === newCustomerId);
    if (selected) {
      setApplicationName(selected.applicationName);
    }
  };

  const handleApplyTemplate = (desc: string, impact: 'Critical' | 'High' | 'Moderate' | 'Low') => {
    setProblemDescription(desc);
    setBusinessImpact(impact);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsTriaging(true);
    setTriageStage(1);

    // Multi-stage visual progression
    setTimeout(() => setTriageStage(2), 500);
    setTimeout(() => setTriageStage(3), 1000);
    setTimeout(() => setTriageStage(4), 1500);

    setTimeout(async () => {
      setTriageStage(5);
      const res = await submitSupportRequest({
        customerId: activeCustomer.customerId,
        customerName: activeCustomer.name,
        applicationName,
        problemDescription,
        businessImpact,
        startedAt,
      });
      setCorrelatedResult(res);
      setIsTriaging(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-rose-500/30 selection:text-rose-200">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-md shadow-blue-500/20">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-bold text-white flex items-center gap-1.5">
                IncidentIQ
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  SUPPORT INTAKE
                </span>
              </span>
              <span className="text-[10px] text-slate-400 block -mt-0.5">Automated Multi-Signal Triage</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/portal')}
              className="text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5"
            >
              <Building2 className="w-4 h-4 text-slate-400" />
              <span>Customer Portal</span>
            </button>
            <button
              onClick={() => navigate('/status')}
              className="text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5"
            >
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Public Status</span>
            </button>
            <button
              onClick={() => navigate('/command')}
              className="text-xs text-blue-400 hover:text-blue-300 px-3 py-1.5 rounded-lg bg-blue-950/60 border border-blue-800/80 transition-colors flex items-center gap-1.5"
            >
              <span>Command Deck</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* Intro / Tenant Selection Bar */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase text-slate-400 block">Active Enterprise Tenant</span>
              <span className="text-base font-semibold text-white">{activeCustomer.name}</span>
              <span className="text-xs text-slate-400 ml-2">({activeCustomer.slaTier})</span>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs text-slate-400 shrink-0">Switch Organization:</span>
            <select
              value={activeCustomerId}
              onChange={(e) => handleCustomerChange(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              {customerImpacts.map((c) => (
                <option key={c.customerId} value={c.customerId}>
                  {c.name} ({c.slaTier})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* The Intake Form & The Triage Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Form & Templates */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
              <div>
                <h1 className="text-xl font-bold text-white flex items-center gap-2">
                  Report Service Degradation or Anomaly
                </h1>
                <p className="text-xs text-slate-400 mt-1">
                  IncidentIQ correlates your report directly against internal telemetry and active region mesh anomalies.
                </p>
              </div>

              {/* Quick-Fill Sample Templates */}
              <div>
                <span className="text-[11px] font-mono uppercase text-slate-400 block mb-2">
                  Quick-Fill Test Scenarios:
                </span>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleApplyTemplate(
                        'Payments are timing out during settlement. P99 latency is exceeding 1.8 seconds and clients are receiving HTTP 504 errors.',
                        'Critical'
                      )
                    }
                    className="w-full text-left p-2.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/60 border border-slate-800/80 text-xs text-slate-300 transition-colors flex items-start gap-2"
                  >
                    <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px] shrink-0 font-semibold">
                      P1 Critical
                    </span>
                    <span className="line-clamp-1">Payment settlement timeouts & HTTP 504 Gateway errors</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleApplyTemplate(
                        'Intermittent OAuth token verification failure during our high-frequency batch checkout run.',
                        'High'
                      )
                    }
                    className="w-full text-left p-2.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/60 border border-slate-800/80 text-xs text-slate-300 transition-colors flex items-start gap-2"
                  >
                    <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] shrink-0 font-semibold">
                      High
                    </span>
                    <span className="line-clamp-1">OAuth token validation failures on ingress gateway</span>
                  </button>
                </div>
              </div>

              {/* Form Elements */}
              <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                <div>
                  <label className="text-xs font-medium text-slate-300 block mb-1.5">
                    Impacted Application / Service
                  </label>
                  <input
                    type="text"
                    value={applicationName}
                    onChange={(e) => setApplicationName(e.target.value)}
                    required
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-slate-300 block mb-1.5">
                      Business Impact
                    </label>
                    <select
                      value={businessImpact}
                      onChange={(e) =>
                        setBusinessImpact(e.target.value as 'Critical' | 'High' | 'Moderate' | 'Low')
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    >
                      <option value="Critical">Critical (Production Halt)</option>
                      <option value="High">High (Major Degradation)</option>
                      <option value="Moderate">Moderate (Partial SLA Impact)</option>
                      <option value="Low">Low (Minor Inquiry)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-300 block mb-1.5">
                      Symptoms First Observed
                    </label>
                    <input
                      type="text"
                      value={startedAt}
                      onChange={(e) => setStartedAt(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-sm text-slate-100 focus:outline-none focus:border-blue-500 font-mono text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-300 block mb-1.5">
                    Problem Description & Error Details
                  </label>
                  <textarea
                    rows={4}
                    value={problemDescription}
                    onChange={(e) => setProblemDescription(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700/80 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 leading-relaxed font-sans"
                    placeholder="Describe specific error codes, affected endpoints, or latency deviations..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isTriaging}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isTriaging ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Executing Multi-Signal Triage Correlation...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit & Execute Multi-Signal Triage</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Live Triage Stages or Correlated Result */}
          <div className="lg:col-span-5 space-y-6">
            {/* Live Triage Progress Card */}
            {(isTriaging || triageStage > 0) && (
              <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-6 shadow-xl space-y-4 animate-fade-in">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
                      Live IncidentIQ Triage Pipeline
                    </span>
                  </div>
                  {isTriaging && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 animate-pulse">
                      ANALYZING
                    </span>
                  )}
                </div>

                {/* 5-Step Pipeline visual */}
                <div className="space-y-3">
                  {[
                    { step: 1, label: 'REQUEST RECEIVED', desc: 'Ingested problem description & tenant metadata' },
                    { step: 2, label: 'SIGNALS ANALYZED', desc: 'Evaluating 2.4M telemetry events in region mesh' },
                    { step: 3, label: 'RELATED INCIDENTS CHECKED', desc: 'Matched root anomaly INC-SEA-8841 (ap-southeast-1)' },
                    { step: 4, label: 'CUSTOMER IMPACT ASSESSED', desc: 'Calculated Apex Financial consequence & risk' },
                    { step: 5, label: 'RECOVERY OPTIONS IDENTIFIED', desc: 'Envoy traffic shedding & Hong Kong failover route' },
                  ].map((item) => {
                    const isDone = triageStage > item.step || (!isTriaging && triageStage >= item.step);
                    const isCurrent = triageStage === item.step && isTriaging;

                    return (
                      <div
                        key={item.step}
                        className={`p-3 rounded-xl border transition-all ${
                          isDone
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                            : isCurrent
                            ? 'bg-blue-500/10 border-blue-500/40 text-blue-300 ring-1 ring-blue-500/30'
                            : 'bg-slate-950/40 border-slate-800/60 text-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : isCurrent ? (
                              <Loader2 className="w-4 h-4 animate-spin text-blue-400 shrink-0" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border border-slate-700 flex items-center justify-center text-[9px] font-mono text-slate-500 shrink-0">
                                {item.step}
                              </div>
                            )}
                            <span className="text-xs font-mono font-semibold">{item.label}</span>
                          </div>
                          <span className="text-[10px] font-mono">
                            {isDone ? 'COMPLETE' : isCurrent ? 'PROCESSING' : 'PENDING'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 pl-6">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Correlated Result Card */}
            {correlatedResult && !isTriaging && (
              <div className="bg-slate-900 border border-rose-500/40 rounded-2xl p-6 shadow-2xl space-y-4 animate-fade-in ring-1 ring-rose-500/20">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2 text-rose-400">
                    <ShieldAlert className="w-5 h-5" />
                    <span className="text-sm font-semibold text-white">
                      Problem Correlated with Active Incident
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">
                    {correlatedResult.correlationConfidence || '98% Multi-Signal Match'}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Root Incident:</span>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-mono font-bold text-rose-400 block">
                        {correlatedResult.correlatedIncidentId}
                      </span>
                      <span className="text-xs font-medium text-slate-200">
                        {correlatedResult.correlatedIncidentTitle}
                      </span>
                    </div>
                    <button
                      onClick={() => navigate('/status')}
                      className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium"
                    >
                      Status <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">
                    Consequence for {correlatedResult.customerName}:
                  </span>
                  <p className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800 leading-relaxed font-sans">
                    {correlatedResult.customerConsequence}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Active Mitigation:</span>
                  <p className="text-xs text-emerald-300 bg-emerald-950/20 p-3 rounded-xl border border-emerald-800/40 leading-relaxed font-sans">
                    {correlatedResult.recoveryGuidance}
                  </p>
                </div>

                {/* Primary Action Buttons */}
                <div className="pt-2 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setIsWhyModalOpen(true)}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-xs border border-slate-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Layers className="w-4 h-4 text-blue-400" />
                    <span>Why Am I Affected? (Visual Dependency Trace)</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => navigate('/portal')}
                      className="py-2 rounded-xl bg-slate-950 hover:bg-slate-900 text-slate-300 font-medium text-xs border border-slate-800 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Customer Portal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/command')}
                      className="py-2 rounded-xl bg-slate-950 hover:bg-slate-900 text-blue-400 font-medium text-xs border border-slate-800 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Command Center</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Default Helpful Guidance Box if no triage has been run */}
            {!correlatedResult && !isTriaging && (
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-slate-300">
                  <HelpCircle className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    How Autonomous Triage Works
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  When you report a problem, IncidentIQ does not simply create an isolated ticket in a queue. It evaluates real-time telemetry from Envoy proxies, Kong ingress gateways, and database connection pools across all regions.
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  If your degradation matches an in-flight cloud incident, your account is immediately linked, reducing mean time to awareness from hours to seconds.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Existing Requests Table */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Your Organization's Support Requests</h2>
              <p className="text-xs text-slate-400">
                Recent support tickets and autonomous triage statuses for <span className="text-slate-200">{activeCustomer.name}</span>
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500">
              {supportRequests.filter((r) => r.customerId === activeCustomerId).length} Tickets
            </span>
          </div>

          <div className="divide-y divide-slate-800/80 overflow-hidden">
            {supportRequests
              .filter((r) => r.customerId === activeCustomerId)
              .map((req) => (
                <div
                  key={req.id}
                  className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-semibold text-slate-200">{req.id}</span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.2 rounded border font-semibold ${
                          req.status === 'CORRELATED'
                            ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                            : req.status === 'RESOLVED'
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                            : 'bg-blue-500/10 border-blue-500/30 text-blue-300'
                        }`}
                      >
                        {req.status}
                      </span>
                      <span className="text-xs text-slate-400">· {req.applicationName}</span>
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-1">{req.problemDescription}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {req.correlatedIncidentId && (
                      <span className="text-xs font-mono text-rose-400 bg-rose-950/40 px-2 py-1 rounded border border-rose-900/60">
                        {req.correlatedIncidentId}
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-slate-500">{req.submittedAt}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </main>

      {/* Why Am I Affected Modal */}
      <WhyAmIAffectedModal
        isOpen={isWhyModalOpen}
        onClose={() => setIsWhyModalOpen(false)}
        customer={activeCustomer}
        onNavigateStatus={() => navigate('/status')}
      />
    </div>
  );
};
