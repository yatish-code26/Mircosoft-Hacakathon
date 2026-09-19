import React from 'react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import { HelpCircle, AlertTriangle, ShieldQuestion, ArrowUpRight } from 'lucide-react';

export const UnknownsPanel: React.FC = () => {
  const { systemUnknowns } = useIncidentIQ();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
              Epistemic Honesty & System Boundaries
            </span>
            <Badge variant="outline" className="border-amber-500/40 text-amber-300 bg-amber-500/10 text-[10px] font-mono">
              SYSTEM UNKNOWNS
            </Badge>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <ShieldQuestion className="w-5 h-5 text-amber-400" />
            What IncidentIQ Does NOT Know (Missing Evidence)
          </h3>
        </div>

        <span className="text-xs text-slate-400 font-mono">
          Derived from active investigation state & telemetry boundaries
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {systemUnknowns.map((unk) => {
          const isHighRisk = unk.riskLevel === 'HIGH';
          const isMedRisk = unk.riskLevel === 'MEDIUM';

          return (
            <div
              key={unk.id}
              className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-3 hover:border-amber-500/40 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                    {unk.category}
                  </span>
                  <Badge
                    className={`text-[9px] font-mono ${
                      isHighRisk
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                        : isMedRisk
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    {unk.riskLevel} RISK
                  </Badge>
                </div>

                <h4 className="text-xs font-bold text-slate-100 leading-snug">
                  {unk.title}
                </h4>

                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {unk.detail}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 bg-slate-900/40 -mx-4 -mb-4 p-3 rounded-b-xl space-y-1">
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-semibold block">
                  Required Human SRE Verification:
                </span>
                <p className="text-[11px] text-slate-300 font-mono leading-tight">
                  {unk.verificationAction}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
