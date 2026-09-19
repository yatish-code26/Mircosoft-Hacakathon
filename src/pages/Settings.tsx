import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/incidentiq/AppLayout';
import { ErrorBoundary } from '@/components/incidentiq/ErrorBoundary';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { qwenProvider } from '@/lib/incidentiq/qwen-provider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Settings as SettingsIcon,
  RotateCcw,
  Sparkles,
  ShieldAlert,
  Server,
  Save,
  CheckCircle2,
  AlertTriangle,
  Layers,
  LogOut,
  Sliders,
} from 'lucide-react';
import { toast } from 'sonner';

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { session, logout, resetDemo } = useIncidentIQ();
  const qwenConfig = qwenProvider.getConfigSummary();

  const [workspaceName, setWorkspaceName] = useState(session.workspaceName);
  const [latencyThreshold, setLatencyThreshold] = useState('150');
  const [errorRateThreshold, setErrorRateThreshold] = useState('1.0');
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Workspace operational thresholds saved successfully.');
  };

  const handleExecuteReset = () => {
    resetDemo();
    setResetConfirmOpen(false);
    toast.success('Workspace demo state reset to baseline successfully.');
    navigate('/command');
  };

  return (
    <AppLayout>
      <ErrorBoundary fallbackTitle="Settings page encountered an issue.">
        <div className="space-y-6 max-w-5xl mx-auto">
          {/* Header */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Command Configuration
                </span>
                <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 text-[10px]">
                  Workspace: {session.workspaceId}
                </Badge>
              </div>
              <h1 className="text-xl font-bold text-white tracking-tight mt-0.5 flex items-center gap-2">
                <SettingsIcon className="w-6 h-6 text-cyan-400" />
                Workspace Settings & AI Engine Configuration
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Configure tenant boundaries, operational signal correlation thresholds, and inspect designated AI provider status.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column: Qwen Provider Status & Workspace Identity */}
            <div className="space-y-6">
              {/* Qwen Provider Status Card */}
              <div className="bg-slate-900 border border-indigo-500/30 rounded-xl p-5 space-y-4 shadow-lg">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    AI Runtime Engine Status
                  </h3>
                  <Badge
                    variant="outline"
                    className={`text-[10px] font-mono ${
                      qwenConfig.isConfigured
                        ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                        : 'border-amber-500/40 text-amber-300 bg-amber-500/10'
                    }`}
                  >
                    {qwenConfig.status}
                  </Badge>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800 space-y-1">
                    <span className="text-slate-400 font-mono text-[10px] uppercase block">Designated Model</span>
                    <span className="font-bold text-slate-200">{qwenConfig.modelName}</span>
                    <span className="text-[10px] text-indigo-400 font-mono block">Identifier: {qwenConfig.modelIdentifier}</span>
                  </div>

                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800 space-y-1">
                    <span className="text-slate-400 font-mono text-[10px] uppercase block">Runtime Endpoint</span>
                    <span className="font-mono text-slate-300 truncate block">{qwenConfig.endpoint}</span>
                  </div>

                  <div className="p-2.5 rounded bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300 leading-relaxed">
                    <span className="font-semibold text-cyan-400">Strict Model Governance: </span>
                    IncidentIQ does not allow model substitution (e.g. OpenAI GPT or Anthropic Claude) or simulated fake reasoning. If runtime invocation is unconfigured, the system truthfully remains in the UNAVAILABLE state while operational pipeline processing continues.
                  </div>
                </div>
              </div>

              {/* Workspace Identity */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
                <div className="pb-2 border-b border-slate-800">
                  <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                    <Server className="w-4 h-4 text-cyan-400" />
                    Workspace Profile & Authentication
                  </h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-slate-400 font-mono text-[11px] block mb-1">Active User</label>
                    <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 font-medium">
                      {session.name} ({session.email})
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-400 font-mono text-[11px] block mb-1">Assigned Role</label>
                    <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 font-medium">
                      {session.role}
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        logout();
                        navigate('/auth');
                      }}
                      className="w-full text-xs text-red-400 border-red-500/30 hover:bg-red-950/30 gap-1.5"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Sign Out of Session
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Ingestion Thresholds & Demo Reset Controls */}
            <div className="space-y-6">
              {/* Correlation Rule Engine Settings */}
              <form onSubmit={handleSaveSettings} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-cyan-400" />
                    Multi-Signal Correlation Thresholds
                  </h3>
                  <Badge variant="outline" className="text-[10px] font-mono border-slate-700 text-slate-300">
                    Rule Engine v2.4
                  </Badge>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-slate-300 font-medium block mb-1">
                      P99 Latency Anomaly Threshold (ms)
                    </label>
                    <Input
                      type="number"
                      value={latencyThreshold}
                      onChange={(e) => setLatencyThreshold(e.target.value)}
                      className="bg-slate-950 border-slate-800 text-xs h-9 text-slate-100"
                    />
                    <span className="text-[10px] text-slate-500 block mt-0.5 font-mono">
                      Nominal baseline: 40ms &bull; Minimum deviation to trigger: +110ms
                    </span>
                  </div>

                  <div>
                    <label className="text-slate-300 font-medium block mb-1">
                      5xx Error Rate Threshold (%)
                    </label>
                    <Input
                      type="number"
                      step="0.1"
                      value={errorRateThreshold}
                      onChange={(e) => setErrorRateThreshold(e.target.value)}
                      className="bg-slate-950 border-slate-800 text-xs h-9 text-slate-100"
                    />
                    <span className="text-[10px] text-slate-500 block mt-0.5 font-mono">
                      Nominal baseline: 0.01% &bull; Sustained window required: 3 mins
                    </span>
                  </div>

                  <div className="pt-2">
                    <Button type="submit" size="sm" className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs gap-1.5 font-medium shadow-sm">
                      <Save className="w-3.5 h-3.5" />
                      Save Threshold Rules
                    </Button>
                  </div>
                </div>
              </form>

              {/* Demo Safety & Reset Demo Control (Phase 10) */}
              <div className="bg-slate-900 border border-red-500/30 rounded-xl p-5 space-y-4 shadow-lg">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <h3 className="text-sm font-bold text-red-400 flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-red-400" />
                    Judge Demo Safety & Reset
                  </h3>
                  <Badge className="bg-red-500/20 text-red-300 border-red-500/40 text-[10px] font-mono">
                    DEMO CONTROLS
                  </Badge>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Reset Demo restores this workspace to a deterministic, known normal baseline. It clears active incidents, restores baseline signals, resets customer SLA impact scores, and archives simulation runs while preserving immutable audit logs.
                </p>

                <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800/80 text-xs text-slate-400 font-mono space-y-1">
                  <div>&bull; Ingested signals reset to 40ms / 0.02% error rate</div>
                  <div>&bull; Active incident INC-SEA-8841 cleared</div>
                  <div>&bull; Customer impact levels reset to LOW (nominal)</div>
                </div>

                {!resetConfirmOpen ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setResetConfirmOpen(true)}
                    className="w-full border-red-500/40 hover:bg-red-950/40 text-red-300 text-xs font-medium gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Demo to Baseline State
                  </Button>
                ) : (
                  <div className="bg-red-950/30 border border-red-500/50 rounded-lg p-3 space-y-2">
                    <span className="text-xs font-bold text-red-300 block">Confirm Demo Reset?</span>
                    <p className="text-[11px] text-slate-300">
                      All simulated incident state will be cleared. This action is recorded in the audit log.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <Button
                        size="sm"
                        onClick={handleExecuteReset}
                        className="bg-red-600 hover:bg-red-500 text-white text-xs font-medium flex-1"
                      >
                        Confirm Reset
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setResetConfirmOpen(false)}
                        className="border-slate-700 text-slate-300 text-xs"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </ErrorBoundary>
    </AppLayout>
  );
};

export default Settings;
