import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  Building2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  ExternalLink,
  PlusCircle,
  Activity,
  ArrowRight,
  Server,
  Cpu,
  Globe2,
  FileText,
} from 'lucide-react';
import { useIncidentIQ } from '../lib/incidentiq/store';
import { WhyAmIAffectedModal } from '../components/incidentiq/WhyAmIAffectedModal';

export const CustomerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const {
    activeCustomer,
    activeCustomerId,
    setActiveCustomerId,
    customerImpacts,
    supportRequests,
    activeIncident,
    simulationStep,
  } = useIncidentIQ();

  const [isWhyModalOpen, setIsWhyModalOpen] = useState(false);

  const isIncidentActive = !!activeIncident || simulationStep >= 1;

  const tenantServices = [
    {
      name: 'Payment Gateway & Batch Settlement',
      status: isIncidentActive ? 'DEGRADED' : 'OPERATIONAL',
      p99: isIncidentActive ? '1,840ms' : '124ms',
      errorRate: isIncidentActive ? '8.42%' : '0.01%',
      region: 'ap-southeast-1',
      slaStatus: isIncidentActive ? 'AT RISK' : 'INTACT',
    },
    {
      name: 'OAuth2 Authentication Pool',
      status: isIncidentActive ? 'WARNING' : 'OPERATIONAL',
      p99: isIncidentActive ? '480ms' : '45ms',
      errorRate: isIncidentActive ? '2.14%' : '0.00%',
      region: 'ap-southeast-1',
      slaStatus: 'INTACT',
    },
    {
      name: 'Merchant Settlement Ledger',
      status: 'OPERATIONAL',
      p99: '32ms',
      errorRate: '0.00%',
      region: 'ap-southeast-1',
      slaStatus: 'INTACT',
    },
    {
      name: 'Hong Kong Standby Edge Cluster',
      status: isIncidentActive ? 'ACTIVE FAILOVER' : 'STANDBY',
      p99: isIncidentActive ? '210ms' : '65ms',
      errorRate: '0.02%',
      region: 'ap-east-1',
      slaStatus: 'INTACT',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-rose-500/30 selection:text-rose-200">
      {/* Top Navigation */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-md shadow-blue-500/20">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-bold text-white flex items-center gap-1.5">
                IncidentIQ
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  TENANT PORTAL
                </span>
              </span>
              <span className="text-[10px] text-slate-400 block -mt-0.5">Enterprise Client Console</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Tenant switcher */}
            <select
              value={activeCustomerId}
              onChange={(e) => setActiveCustomerId(e.target.value)}
              aria-label="Switch Enterprise Tenant"
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              {customerImpacts.map((c) => (
                <option key={c.customerId} value={c.customerId}>
                  {c.name}
                </option>
              ))}
            </select>

            <button
              onClick={() => navigate('/support')}
              className="text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4 text-blue-400" />
              <span>Report Issue</span>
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
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        {/* Welcome & Account Overview */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-2 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-white">Good afternoon, {activeCustomer.name}</h1>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-500/20 border border-blue-500/30 text-blue-300">
                {activeCustomer.tier} Tier
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Account ID: <span className="font-mono text-slate-300">{activeCustomer.customerId}</span> · SLA Commitment:{' '}
              <span className="font-mono text-slate-300">{activeCustomer.slaTier}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsWhyModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1.5"
            >
              <Layers className="w-4 h-4 text-blue-400" />
              <span>Why Am I Affected?</span>
            </button>
            <button
              onClick={() => navigate('/support')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Report an Issue</span>
            </button>
          </div>
        </div>

        {/* Active Incident Warning Banner */}
        {isIncidentActive ? (
          <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-950/70 via-slate-900 to-slate-900 border border-rose-500/40 shadow-xl space-y-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-rose-400">
                <ShieldAlert className="w-5 h-5 animate-pulse" />
                <span className="text-sm font-bold text-white uppercase tracking-wider">
                  Active Cloud Incident Impacting Your Services: INC-SEA-8841
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/30 text-rose-300">
                  CRITICAL P1
                </span>
                <span className="text-xs text-slate-400 font-mono">ap-southeast-1 Ingress</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              <strong className="text-rose-300">Customer Consequence:</strong> {activeCustomer.activeDegradation}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsWhyModalOpen(true)}
                className="px-3.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/40 text-xs font-medium transition-colors flex items-center gap-1.5"
              >
                <Layers className="w-3.5 h-3.5 text-rose-300" />
                <span>View Full Dependency Trace</span>
              </button>

              <button
                onClick={() => navigate('/status')}
                className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>Public Incident Timeline</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-800/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-semibold text-white">All Tenant Services Operational</span>
                <p className="text-xs text-slate-400">Zero active incidents affecting your workloads or edge routes.</p>
              </div>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">99.99% SLA INTACT</span>
          </div>
        )}

        {/* Tenant Services Health Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Tenant Workloads & Dependency Mesh</h2>
            <span className="text-xs font-mono text-slate-400">Region: ap-southeast-1 (Singapore)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tenantServices.map((svc) => (
              <div
                key={svc.name}
                className={`p-4 rounded-2xl border transition-all ${
                  svc.status === 'DEGRADED'
                    ? 'bg-rose-950/20 border-rose-500/40 shadow-lg shadow-rose-950/20'
                    : svc.status === 'WARNING'
                    ? 'bg-amber-950/20 border-amber-500/40'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold ${
                      svc.status === 'DEGRADED'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : svc.status === 'WARNING'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : svc.status === 'ACTIVE FAILOVER'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}
                  >
                    {svc.status}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">{svc.region}</span>
                </div>

                <h3 className="text-sm font-semibold text-slate-100 line-clamp-1">{svc.name}</h3>

                <div className="mt-4 pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block">P99 Latency</span>
                    <span
                      className={`font-mono font-semibold ${
                        svc.status === 'DEGRADED' ? 'text-rose-400' : 'text-slate-200'
                      }`}
                    >
                      {svc.p99}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block">Error Rate</span>
                    <span
                      className={`font-mono font-semibold ${
                        svc.status === 'DEGRADED' ? 'text-rose-400' : 'text-slate-200'
                      }`}
                    >
                      {svc.errorRate}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Support Tickets & SLA Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Tickets */}
          <div className="lg:col-span-8 bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-white">Your Support Tickets</h2>
                <p className="text-xs text-slate-400">
                  IncidentIQ autonomous multi-signal triage history for {activeCustomer.name}
                </p>
              </div>
              <button
                onClick={() => navigate('/support')}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors flex items-center gap-1"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>New Ticket</span>
              </button>
            </div>

            <div className="divide-y divide-slate-800">
              {supportRequests
                .filter((r) => r.customerId === activeCustomerId)
                .map((req) => (
                  <div key={req.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-slate-200">{req.id}</span>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.2 rounded border font-semibold ${
                            req.status === 'CORRELATED'
                              ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                          }`}
                        >
                          {req.status}
                        </span>
                        <span className="text-xs text-slate-400">· {req.applicationName}</span>
                      </div>
                      <p className="text-xs text-slate-300">{req.problemDescription}</p>
                    </div>

                    <div className="shrink-0 text-right space-y-1">
                      {req.correlatedIncidentId && (
                        <span className="text-xs font-mono text-rose-400 block">
                          Linked: {req.correlatedIncidentId}
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-slate-500">{req.submittedAt}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Right Column: SLA & Exposure Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-sm font-semibold text-white">SLA Performance Ledger</h3>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Committed SLA:</span>
                  <span className="font-mono text-slate-200 font-semibold">{activeCustomer.slaTier}</span>
                </div>
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Loss Risk Rate:</span>
                  <span className="font-mono text-rose-400 font-semibold">{activeCustomer.directLossRisk}</span>
                </div>
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Priority Score:</span>
                  <span className="font-mono text-amber-400 font-semibold">
                    {activeCustomer.calculatedPriorityScore} / 100
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Failover Available:</span>
                  <span
                    className={`font-mono font-semibold ${
                      activeCustomer.failoverAvailable ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {activeCustomer.failoverAvailable ? 'Yes (Secondary Ready)' : 'No (Egress Blocked)'}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigate('/command')}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-400 font-semibold text-xs border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Open Internal Command Deck</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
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
