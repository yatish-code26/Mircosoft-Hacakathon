import React from 'react';
import {
  TrendingUp,
  AlertTriangle,
  Activity,
  Clock,
  Radio,
  FileCheck2,
  Info,
} from 'lucide-react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

export const WhatWeKnowSection: React.FC = () => {
  const { signals, activeIncident } = useIncidentIQ();

  return (
    <div className="space-y-3">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
            Question 2: What do we know?
          </span>
          <h2 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            Observed Operational Signals
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="border-cyan-500/40 text-cyan-300 bg-cyan-500/10 text-[10px] font-mono uppercase tracking-wide"
          >
            Verified Telemetry Ground Truth &bull; Not AI Conclusions
          </Badge>
        </div>
      </div>

      {/* Signal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3.5">
        {signals.map((signal) => {
          const isElevated = signal.status !== 'NORMAL';
          const deviation = Math.round(
            ((signal.currentValue - signal.baselineValue) / (signal.baselineValue || 1)) * 100
          );

          return (
            <div
              key={signal.id}
              className={`rounded-xl border p-4 flex flex-col justify-between transition-all relative overflow-hidden ${
                signal.status === 'CRITICAL'
                  ? 'bg-slate-900/95 border-red-500/40 shadow-lg shadow-red-950/20 ring-1 ring-red-500/20'
                  : signal.status === 'ELEVATED'
                  ? 'bg-slate-900/90 border-amber-500/40 shadow-md shadow-amber-950/10'
                  : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Top Row: Name & OBSERVED label */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-slate-300 truncate" title={signal.name}>
                    {signal.name}
                  </span>
                  <Badge
                    className={`text-[9px] px-1.5 py-0 font-mono font-bold tracking-wider uppercase ${
                      isElevated
                        ? 'bg-blue-600 text-white border-transparent'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    OBSERVED
                  </Badge>
                </div>

                {/* Metrics display */}
                <div className="flex items-baseline justify-between pt-1">
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`text-2xl font-bold font-mono tracking-tight ${
                        signal.status === 'CRITICAL'
                          ? 'text-red-400'
                          : signal.status === 'ELEVATED'
                          ? 'text-amber-400'
                          : 'text-slate-100'
                      }`}
                    >
                      {signal.currentValue}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{signal.unit}</span>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] text-slate-400 font-mono">
                      Baseline: {signal.baselineValue} {signal.unit}
                    </div>
                    {isElevated && (
                      <span
                        className={`text-[10px] font-mono font-semibold ${
                          signal.status === 'CRITICAL' ? 'text-red-400' : 'text-amber-400'
                        }`}
                      >
                        +{deviation}% vs base
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Interactive Sparkline Chart */}
              <div className="h-16 w-full my-2 bg-slate-950/40 rounded border border-slate-800/40 p-1">
                <ResponsiveContainer width="100%" height={56} minWidth={0}>
                  <LineChart data={signal.recentHistory} margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
                    <XAxis dataKey="timestamp" hide />
                    <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0F172A',
                        borderColor: '#334155',
                        fontSize: '11px',
                        color: '#F8FAFC',
                        borderRadius: '6px',
                        padding: '4px 8px',
                      }}
                      formatter={(val: unknown) => [`${String(val)} ${signal.unit}`, signal.name]}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke={
                        signal.status === 'CRITICAL'
                          ? '#EF4444'
                          : signal.status === 'ELEVATED'
                          ? '#F59E0B'
                          : '#06B6D4'
                      }
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Bottom Ground Truth Fact */}
              <div className="text-[11px] text-slate-300 line-clamp-2 leading-tight bg-slate-950/60 p-1.5 rounded border border-slate-800/60 mt-1">
                <span className="text-cyan-400 font-medium font-mono text-[10px] uppercase mr-1">
                  FACT:
                </span>
                {signal.observedEvidenceText}
              </div>
            </div>
          );
        })}
      </div>

      {/* Cross-Signal Correlation Summary Banner */}
      {activeIncident && (
        <div className="bg-blue-950/30 border border-blue-500/30 rounded-lg p-3 flex items-start gap-3 text-xs text-blue-200">
          <FileCheck2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-semibold text-blue-300 font-mono uppercase tracking-wide text-[10px]">
              Multi-Signal Ingestion Summary &bull; 5/5 Correlated Evidence Dimensions
            </span>
            <p className="text-slate-300">
              Deterministic correlation engine verified concurrent anomaly onset across 4 operational signal families in{' '}
              <span className="text-cyan-300 font-mono">ap-southeast-1</span>. Single isolated spikes were rejected; continuous convergence triggered incident declaration.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
