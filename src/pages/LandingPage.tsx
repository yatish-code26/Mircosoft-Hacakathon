import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Layers,
  Activity,
  CheckCircle2,
  Lock,
  Globe2,
  Building2,
  Terminal,
  Zap,
  Play,
  RotateCcw,
} from 'lucide-react';
import { IntelligenceGlobe3D } from '../components/incidentiq/IntelligenceGlobe3D';
import { useIncidentIQ } from '../lib/incidentiq/store';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { simulationStatus, startSimulation, resetDemo, activeIncident } = useIncidentIQ();
  const [demoStarted, setDemoStarted] = useState(false);

  const handleLaunchSimulation = () => {
    setDemoStarted(true);
    startSimulation();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-rose-500/30 selection:text-rose-200">
      {/* Top Banner if simulation is running */}
      {(simulationStatus === 'RUNNING' || activeIncident) && (
        <div className="bg-rose-950/80 border-b border-rose-800/80 px-4 py-2 flex items-center justify-between text-xs text-rose-200">
          <div className="flex items-center gap-2 max-w-4xl mx-auto w-full">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <span className="font-semibold uppercase tracking-wider text-[11px]">Live Incident Active:</span>
            <span>INC-SEA-8841 (ap-southeast-1 Ingress Degradation) — Customer Triage & Command Center Correlated</span>
            <button
              onClick={() => navigate('/command')}
              className="ml-auto underline font-medium text-rose-300 hover:text-white flex items-center gap-1"
            >
              Command Deck <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-lg shadow-blue-500/20">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-white flex items-center gap-1.5">
                IncidentIQ
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  ENTERPRISE
                </span>
              </span>
              <span className="text-[10px] text-slate-400 block -mt-0.5">Cloud Intelligence Platform</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <button
              onClick={() => navigate('/portal')}
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Building2 className="w-4 h-4 text-slate-400" />
              Customer Portal
            </button>
            <button
              onClick={() => navigate('/status')}
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Activity className="w-4 h-4 text-emerald-400" />
              System Status
            </button>
            <button
              onClick={() => navigate('/command')}
              className="hover:text-white transition-colors flex items-center gap-1.5 text-blue-400 font-medium"
            >
              <Terminal className="w-4 h-4" />
              Command Center
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/support')}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
            >
              Get Support
            </button>
            <button
              onClick={() => navigate('/command')}
              className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
            >
              <span>Launch Deck</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28">
          {/* Subtle background glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
          <div className="absolute top-1/3 left-1/3 w-[300px] h-[250px] bg-rose-600/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Core Value Proposition */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-xs text-slate-300 shadow-inner">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span className="font-medium text-slate-200">Two-Sided Incident Intelligence</span>
                  <span className="w-1 h-1 rounded-full bg-slate-500"></span>
                  <span className="text-slate-400 font-mono text-[11px]">ap-southeast-1 Live</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
                  When one cloud incident affects thousands of customers,{' '}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-rose-400">
                    IncidentIQ finds the connection.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 font-normal max-w-2xl leading-relaxed">
                  Detect the signal. Understand the customer impact. Coordinate the recovery.
                  Unifying consumer ticket triage with internal blast-radius correlation and human-approved runbooks.
                </p>

                {/* Primary CTA Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <button
                    onClick={() => navigate('/support')}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-sm shadow-xl shadow-blue-600/25 transition-all flex items-center gap-2 group"
                  >
                    <span>Get Support (Customer Triage)</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>

                  <button
                    onClick={handleLaunchSimulation}
                    className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-medium text-sm border border-slate-700/90 transition-all flex items-center gap-2"
                  >
                    <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                    <span>Run Simulated Incident</span>
                  </button>

                  <button
                    onClick={() => navigate('/portal')}
                    className="px-4 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 hover:text-white font-medium text-sm border border-slate-800 transition-colors flex items-center gap-2"
                  >
                    <Building2 className="w-4 h-4 text-slate-400" />
                    <span>Customer Portal (Apex)</span>
                  </button>
                </div>

                {/* Live Platform Stats */}
                <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80">
                  <div>
                    <span className="text-xl sm:text-2xl font-bold font-mono text-white">98.4%</span>
                    <p className="text-xs text-slate-400 mt-0.5">Correlation Accuracy</p>
                  </div>
                  <div>
                    <span className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">&lt; 90s</span>
                    <p className="text-xs text-slate-400 mt-0.5">Time to Blast Radius</p>
                  </div>
                  <div>
                    <span className="text-xl sm:text-2xl font-bold font-mono text-blue-400">100%</span>
                    <p className="text-xs text-slate-400 mt-0.5">Human Approval Trail</p>
                  </div>
                </div>
              </div>

              {/* Right Column: 3D Intelligence Globe */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
                <IntelligenceGlobe3D />
              </div>
            </div>
          </div>
        </section>

        {/* Section: The Two-Sided Platform Journey */}
        <section className="py-16 border-t border-slate-900 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
                End-to-End Incident Lifecycle
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                From Customer Problem to Verified Cloud Recovery
              </h2>
              <p className="text-sm text-slate-400 mt-2">
                IncidentIQ bridges customer support tickets with internal distributed systems topology in real time.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 relative">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-4 font-mono font-bold text-sm">
                  1
                </div>
                <h3 className="text-base font-semibold text-slate-100">Customer Support Intake</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Enterprise tenant reports payment settlement degradation. IncidentIQ ingests symptoms and application context.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono">Stage: Intake</span>
                  <button
                    onClick={() => navigate('/support')}
                    className="text-blue-400 hover:underline flex items-center gap-1 font-medium"
                  >
                    Test Intake <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 relative">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4 font-mono font-bold text-sm">
                  2
                </div>
                <h3 className="text-base font-semibold text-slate-100">Multi-Signal Correlation</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Telemetry spikes in Envoy, Kong, and Redis are correlated into a single root incident instead of 50 disconnected tickets.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono">Confidence: 98%</span>
                  <span className="text-amber-400 font-mono">INC-SEA-8841</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 relative">
                <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mb-4 font-mono font-bold text-sm">
                  3
                </div>
                <h3 className="text-base font-semibold text-slate-100">Tenant Consequence Matrix</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Identifies Apex Financial ($420k/hr loss risk) and NovaPay. Customer is answered with their exact dependency trace.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono">Tier: Enterprise</span>
                  <button
                    onClick={() => navigate('/portal')}
                    className="text-rose-400 hover:underline flex items-center gap-1 font-medium"
                  >
                    View Portal <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 relative">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-4 font-mono font-bold text-sm">
                  4
                </div>
                <h3 className="text-base font-semibold text-slate-100">Audited Human Recovery</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Ops leads review runbooks, approve traffic shedding to Hong Kong, and update customer status automatically.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono">Audit: Cryptographic</span>
                  <button
                    onClick={() => navigate('/command')}
                    className="text-emerald-400 hover:underline flex items-center gap-1 font-medium"
                  >
                    Command Deck <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Live Demo Trigger Callout */}
        <section className="py-14 border-t border-slate-800/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-700/80 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-left">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-ping"></span>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-400">
                    Interactive Evaluator Workflow
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Experience the Full Multi-Phase Simulation
                </h3>
                <p className="text-sm text-slate-300 max-w-xl">
                  Trigger the 5-phase Singapore edge ingress degradation. Watch telemetry surge, root cause correlate, customer consequences compute, and recovery execute.
                </p>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={handleLaunchSimulation}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Live Simulation</span>
                </button>
                <button
                  onClick={resetDemo}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium border border-slate-700 transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset State</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-slate-400" />
            <span className="font-semibold text-slate-300">IncidentIQ</span>
            <span>· Microsoft Hackathon Command Center</span>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => navigate('/support')} className="hover:text-slate-300">Customer Support</button>
            <button onClick={() => navigate('/portal')} className="hover:text-slate-300">Tenant Portal</button>
            <button onClick={() => navigate('/status')} className="hover:text-slate-300">Public Status</button>
            <button onClick={() => navigate('/command')} className="hover:text-slate-300">Operations Command</button>
          </div>
          <div>
            <span>Model: Qwen 3.8 Max Preview · Zero Hallucination Mode</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
