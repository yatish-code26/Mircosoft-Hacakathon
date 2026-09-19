import React from 'react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import { Clock, Activity, FileCheck2, Database } from 'lucide-react';

export const EvidenceTimelineView: React.FC = () => {
  const { signals } = useIncidentIQ();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Operational Evidence Snapshot
            </span>
            <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 bg-cyan-500/10 text-[10px] font-mono">
              IMMUTABLE SNAPSHOT
            </Badge>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            Observed Evidence Timeline
          </h3>
        </div>

        <span className="text-xs font-mono text-slate-400">
          Source: Prometheus &bull; Envoy Access Logs &bull; OpenTelemetry
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase tracking-wider bg-slate-950/40">
              <th className="py-2.5 px-3">Signal Name</th>
              <th className="py-2.5 px-3">Service</th>
              <th className="py-2.5 px-3">Region</th>
              <th className="py-2.5 px-3">Observed Value</th>
              <th className="py-2.5 px-3">Baseline</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3">Evidence Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {signals.map((sig) => {
              const isCritical = sig.status === 'CRITICAL';
              const isElevated = sig.status === 'ELEVATED';

              return (
                <tr key={sig.id} className="hover:bg-slate-850/60 transition-colors">
                  <td className="py-3 px-3 font-semibold text-slate-100 flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isCritical ? 'bg-rose-400 animate-ping' : isElevated ? 'bg-amber-400' : 'bg-emerald-400'
                      }`}
                    />
                    {sig.name}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-300">{sig.service}</td>
                  <td className="py-3 px-3 font-mono text-slate-400">{sig.region}</td>
                  <td className="py-3 px-3 font-mono font-bold text-slate-100">
                    <span className={isCritical ? 'text-rose-400' : isElevated ? 'text-amber-300' : 'text-slate-200'}>
                      {sig.currentValue} {sig.unit}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-400">
                    {sig.baselineValue} {sig.unit}
                  </td>
                  <td className="py-3 px-3">
                    <Badge
                      className={`text-[9px] font-mono ${
                        isCritical
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          : isElevated
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      }`}
                    >
                      {sig.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 text-[11px] text-slate-300 max-w-md leading-relaxed">
                    {sig.observedEvidenceText}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
