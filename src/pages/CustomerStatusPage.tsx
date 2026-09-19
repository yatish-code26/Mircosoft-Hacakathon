import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Globe2,
  ArrowRight,
  Bell,
  RefreshCw,
  Building2,
  Activity,
  Layers,
} from 'lucide-react';
import { useIncidentIQ } from '../lib/incidentiq/store';

export const CustomerStatusPage: React.FC = () => {
  const navigate = useNavigate();
  const { activeIncident, simulationStep, timelineEvents } = useIncidentIQ();
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const isIncidentActive = !!activeIncident || simulationStep >= 1;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      setSubscribed(true);
    }
  };

  const statusPhases = [
    {
      title: 'DETECTED',
      time: '14:20 UTC',
      desc: 'Synthetic probes flagged anomalous 185ms P99 latency on Singapore ingress.',
      status: 'completed',
    },
    {
      title: 'CORRELATED',
      time: '14:22 UTC',
      desc: 'IncidentIQ correlated 8.42% HTTP 504 errors with upstream Envoy socket pools.',
      status: 'completed',
    },
    {
      title: 'INVESTIGATING',
      time: '14:25 UTC',
      desc: 'Incident declared (INC-SEA-8841). Evidence dispatched to diagnostic runtime.',
      status: 'completed',
    },
    {
      title: 'IMPACT ASSESSED',
      time: '14:28 UTC',
      desc: 'Blast-radius computed for enterprise tenants. Payment pipelines prioritized.',
      status: simulationStep >= 4 || !!activeIncident ? 'completed' : 'in-progress',
    },
    {
      title: 'RECOVERY PREPARED',
      time: '14:32 UTC',
      desc: 'Envoy traffic shedding and Hong Kong standby failover staged in runbook.',
      status: simulationStep >= 5 || !!activeIncident ? 'completed' : 'pending',
    },
    {
      title: 'HUMAN APPROVAL',
      time: '14:34 UTC',
      desc: 'Incident Commander authorized traffic shedding with cryptographic audit trail.',
      status: simulationStep >= 5 || !!activeIncident ? 'completed' : 'pending',
    },
    {
      title: 'RESOLVED',
      time: 'Estimated 14:50 UTC',
      desc: 'Traffic stabilized, socket connections normalized, and P99 latency within SLA.',
      status: 'pending',
    },
  ];

  const regionStatus = [
    { name: 'ap-southeast-1 (Singapore)', status: isIncidentActive ? 'DEGRADED' : 'OPERATIONAL', latency: isIncidentActive ? '1,840ms' : '42ms' },
    { name: 'ap-east-1 (Hong Kong)', status: isIncidentActive ? 'FAILOVER ACTIVE' : 'OPERATIONAL', latency: isIncidentActive ? '210ms' : '55ms' },
    { name: 'ap-northeast-1 (Tokyo)', status: 'OPERATIONAL', latency: '62ms' },
    { name: 'us-east-1 (N. Virginia)', status: 'OPERATIONAL', latency: '45ms' },
    { name: 'eu-west-1 (Dublin)', status: 'OPERATIONAL', latency: '58ms' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-rose-500/30 selection:text-rose-200">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-md shadow-blue-500/20">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-bold text-white flex items-center gap-1.5">
                IncidentIQ
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  PUBLIC STATUS
                </span>
              </span>
              <span className="text-[10px] text-slate-400 block -mt-0.5">Real-Time Cloud Reliability Status</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/portal')}
              className="text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5"
            >
              <Building2 className="w-4 h-4 text-slate-400" />
              <span>Tenant Portal</span>
            </button>
            <button
              onClick={() => navigate('/support')}
              className="text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5"
            >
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

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* Current Incident Banner */}
        {isIncidentActive ? (
          <div className="p-6 rounded-3xl bg-slate-900 border border-rose-500/40 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping"></span>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-rose-400">
                    Active Incident Ongoing
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    INC-SEA-8841
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-white">
                  Elevated Latency & Timeouts in Southeast Asia Region (ap-southeast-1)
                </h1>
                <p className="text-xs text-slate-400">
                  Last updated: <span className="text-slate-200">2 minutes ago</span> · Target resolution window: 15 minutes
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <button
                  onClick={() => navigate('/support')}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
                >
                  Report Customer Impact
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2 text-xs text-slate-300 leading-relaxed font-sans">
              <p>
                <strong>Current Advisory:</strong> Our telemetry platform detected elevated socket exhaustion on the Singapore edge proxy cluster at 14:20 UTC, resulting in HTTP 504 Gateway Timeouts for payment routing services.
              </p>
              <p>
                <strong>Mitigation In Progress:</strong> Incident commanders have authorized traffic shedding and rerouted non-essential API volume to the Hong Kong edge cluster. P99 latencies are trending downward.
              </p>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-3xl bg-slate-900 border border-emerald-500/30 shadow-xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">All Systems Globally Operational</h1>
                <p className="text-xs text-slate-400">All regions operating within committed SLA thresholds.</p>
              </div>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
              100% UPTIME
            </span>
          </div>
        )}

        {/* Incident Lifecycle Timeline */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-white">Incident Lifecycle & Recovery Progression</h2>
              <p className="text-xs text-slate-400">
                Standardized IncidentIQ 7-stage lifecycle with auditable verification
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500">Timezone: UTC</span>
          </div>

          <div className="relative border-l-2 border-slate-800 ml-4 pl-6 space-y-6">
            {statusPhases.map((phase, idx) => (
              <div key={phase.title} className="relative group">
                <div
                  className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full border-2 ${
                    phase.status === 'completed'
                      ? 'bg-emerald-500 border-slate-950'
                      : phase.status === 'in-progress'
                      ? 'bg-blue-500 border-slate-950 ring-4 ring-blue-500/20'
                      : 'bg-slate-800 border-slate-900'
                  }`}
                />

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-100">{phase.title}</span>
                    <span className="text-[10px] font-mono text-slate-500">{phase.time}</span>
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-semibold ${
                        phase.status === 'completed'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : phase.status === 'in-progress'
                          ? 'bg-blue-500/20 text-blue-300 animate-pulse'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {phase.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-sans">{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Infrastructure Grid */}
        <div className="space-y-4">
          <h2 className="text-base font-semibold text-white">Regional Cloud Infrastructure Status</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {regionStatus.map((region) => (
              <div
                key={region.name}
                className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <h3 className="text-xs font-semibold text-slate-200">{region.name}</h3>
                  <span className="text-[11px] font-mono text-slate-500">P99: {region.latency}</span>
                </div>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                    region.status === 'DEGRADED'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : region.status === 'FAILOVER ACTIVE'
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  }`}
                >
                  {region.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Subscribe to Updates Box */}
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-semibold text-white">Subscribe to Incident Alerts</h3>
            </div>
            <p className="text-xs text-slate-400">
              Receive automated status notifications when recovery milestones are approved.
            </p>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 px-4 py-2 rounded-xl bg-emerald-950/40 border border-emerald-800/40">
              <CheckCircle2 className="w-4 h-4" />
              <span>Subscribed for real-time updates!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="ops-lead@enterprise.com"
                className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 w-full sm:w-64 font-mono"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>IncidentIQ Real-Time Telemetry Mesh · SLA Guarantee 99.99%</span>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/portal')} className="hover:text-slate-300">Tenant Portal</button>
            <button onClick={() => navigate('/support')} className="hover:text-slate-300">Submit Support Ticket</button>
            <button onClick={() => navigate('/command')} className="hover:text-slate-300">Command Center</button>
          </div>
        </div>
      </footer>
    </div>
  );
};
