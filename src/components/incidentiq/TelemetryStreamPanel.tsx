import React from 'react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import {
  Activity,
  Zap,
  TrendingUp,
  AlertCircle,
  Clock,
  ShieldAlert,
  Server,
  Users,
} from 'lucide-react';

export const TelemetryStreamPanel: React.FC = () => {
  const { signals, simulationStep, activeIncident } = useIncidentIQ();

  const latencySignal = signals.find((s) => s.id === 'sig-latency') || {
    currentValue: 42,
    baselineValue: 42,
    unit: 'ms',
    status: 'NORMAL',
  };

  const errorSignal = signals.find((s) => s.id === 'sig-504') || {
    currentValue: 0.01,
    baselineValue: 0.01,
    unit: '%',
    status: 'NORMAL',
  };

  const authSignal = signals.find((s) => s.id === 'sig-auth') || {
    currentValue: 0.05,
    baselineValue: 0.04,
    unit: '%',
    status: 'NORMAL',
  };

  const ticketSignal = signals.find((s) => s.id === 'sig-tickets') || {
    currentValue: 0,
    baselineValue: 0,
    unit: 'tickets/min',
    status: 'NORMAL',
  };

  const isDegraded = simulationStep >= 1;
  const isCorrelated = simulationStep >= 2;
  const isIncidentActive = Boolean(activeIncident);

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between shadow-2xl h-[460px]">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5 mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
              Signal Telemetry
            </h3>
          </div>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-500/20 px-2 py-0.5 rounded">
            Live 5s Polling
          </span>
        </div>

        <p className="text-[11px] text-slate-400 mb-3">
          Normalized operational sensors across edge, gateway, and customer symptom telemetry.
        </p>

        {/* Telemetry Sensor Meters */}
        <div className="space-y-2.5">
          {/* Latency (p99) */}
          <div
            className={`p-2.5 rounded-lg border transition-colors ${
              isDegraded
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                : 'bg-slate-900/80 border-slate-800 text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-medium">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Edge Ingress Latency (p99)
              </span>
              <span className="font-mono font-bold text-sm">
                {latencySignal.currentValue}ms
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-1">
              <span>Baseline: {latencySignal.baselineValue}ms</span>
              <span className={isDegraded ? 'text-amber-400 font-semibold' : 'text-slate-400'}>
                {isDegraded
                  ? `+${Math.round(((latencySignal.currentValue - latencySignal.baselineValue) / latencySignal.baselineValue) * 100)}% Deviation`
                  : 'Nominal'}
              </span>
            </div>
          </div>

          {/* 504 Gateway Errors */}
          <div
            className={`p-2.5 rounded-lg border transition-colors ${
              isCorrelated && errorSignal.currentValue > 1
                ? 'bg-red-500/10 border-red-500/40 text-red-300'
                : 'bg-slate-900/80 border-slate-800 text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5 text-red-400" />
                HTTP 504 Gateway Timeouts
              </span>
              <span className="font-mono font-bold text-sm">
                {errorSignal.currentValue}%
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-1">
              <span>Threshold: 0.50%</span>
              <span className={errorSignal.currentValue > 1 ? 'text-red-400 font-semibold' : 'text-emerald-400'}>
                {errorSignal.currentValue > 1 ? 'SPIKE DETECTED' : 'Normal (< 0.1%)'}
              </span>
            </div>
          </div>

          {/* Auth Service Failures */}
          <div
            className={`p-2.5 rounded-lg border transition-colors ${
              simulationStep >= 3
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                : 'bg-slate-900/80 border-slate-800 text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-medium">
                <Server className="w-3.5 h-3.5 text-indigo-400" />
                Auth Token Validation Rate
              </span>
              <span className="font-mono font-bold text-sm">
                {authSignal.currentValue}%
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-1">
              <span>Pool saturation: {simulationStep >= 3 ? '94%' : '22%'}</span>
              <span className={simulationStep >= 3 ? 'text-amber-400 font-semibold' : 'text-slate-400'}>
                {simulationStep >= 3 ? 'DEGRADED' : 'Nominal'}
              </span>
            </div>
          </div>

          {/* Customer Ticket Influx */}
          <div
            className={`p-2.5 rounded-lg border transition-colors ${
              simulationStep >= 4
                ? 'bg-red-500/10 border-red-500/40 text-red-300'
                : 'bg-slate-900/80 border-slate-800 text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-medium">
                <Users className="w-3.5 h-3.5 text-purple-400" />
                Customer Influx Velocity
              </span>
              <span className="font-mono font-bold text-sm">
                {ticketSignal.currentValue} tickets/min
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-1">
              <span>Direct Customer Symptom Reports</span>
              <span className={simulationStep >= 4 ? 'text-red-400 font-semibold' : 'text-slate-400'}>
                {simulationStep >= 4 ? 'ELEVATED' : 'Zero tickets'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Telemetry Health Summary Footer */}
      <div className="border-t border-slate-800/80 pt-2.5 text-[10px] font-mono text-slate-400 flex items-center justify-between">
        <span>Signal Baseline Integrity:</span>
        <span className="text-emerald-400 font-semibold">100% Deterministic</span>
      </div>
    </div>
  );
};

export default TelemetryStreamPanel;
