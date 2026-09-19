import React from 'react';
import { CustomerImpact } from '@/lib/incidentiq/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Calculator,
  ShieldAlert,
  Clock,
  DollarSign,
  AlertTriangle,
  FileText,
  ChevronRight,
  Send,
  Building,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface CustomerWhyModalProps {
  customer: CustomerImpact | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CustomerWhyModal: React.FC<CustomerWhyModalProps> = ({
  customer,
  open,
  onOpenChange,
}) => {
  if (!customer) return null;

  const breakdown = customer.scoreBreakdown;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-slate-900 border-slate-800 text-slate-100">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px] font-mono">
              PRIORITIZATION FORMULA AUDIT
            </Badge>
            <span className="text-xs font-mono text-slate-400">Ref: {customer.customerId}</span>
          </div>
          <DialogTitle className="text-lg font-bold text-white mt-1 flex items-center gap-2">
            <Building className="w-5 h-5 text-cyan-400" />
            Why Was {customer.name} Prioritized?
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-400">
            IncidentIQ applies a deterministic priority formula based on contractual SLA, financial exposure, failover topology, and active degradation.
          </DialogDescription>
        </DialogHeader>

        {/* 4-Stage Trace: EVIDENCE -> IMPACT -> PRIORITY -> RESPONSE */}
        <div className="bg-slate-950/80 border border-slate-800 p-2.5 rounded-lg flex items-center justify-between text-[11px] font-mono">
          <span className="text-cyan-400 font-bold">1. EVIDENCE</span>
          <span className="text-slate-600">&rarr;</span>
          <span className="text-indigo-400 font-bold">2. IMPACT</span>
          <span className="text-slate-600">&rarr;</span>
          <span className="text-rose-400 font-bold">3. PRIORITY</span>
          <span className="text-slate-600">&rarr;</span>
          <span className="text-emerald-400 font-bold">4. RESPONSE</span>
        </div>

        <div className="space-y-3.5 my-1 text-xs">
          {/* Main Calculated Score Callout */}
          <div className="bg-slate-950 border border-indigo-500/40 rounded-xl p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-indigo-300 tracking-wider">
                Calculated Priority Score
              </span>
              <div className="text-2xl font-black text-white font-mono flex items-center gap-2">
                <span>{customer.calculatedPriorityScore}</span>
                <span className="text-xs text-slate-400 font-normal">/ 100</span>
                <Badge
                  className={`ml-2 text-[10px] font-mono ${
                    customer.impactLevel === 'CRITICAL'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}
                >
                  {customer.impactLevel} SEVERITY
                </Badge>
              </div>
              <p className="text-[11px] text-slate-300 italic">{customer.prioritizationReason}</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-right font-mono text-[11px]">
              <div className="text-slate-400 text-[10px]">SLA Tier</div>
              <div className="font-bold text-amber-300">{customer.slaTier}</div>
              <div className="text-slate-400 text-[10px] mt-1">Direct Loss Risk</div>
              <div className="font-bold text-rose-300">{customer.directLossRisk}</div>
            </div>
          </div>

          {/* Mathematical Formula Components Breakdown */}
          {breakdown ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="uppercase font-semibold">Formula Factor Attribution:</span>
                <span className="text-cyan-400">{breakdown.formulaString}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-slate-400">1. SLA Tier Weight</span>
                    <span className="font-mono font-bold text-cyan-300">+{breakdown.slaWeight} pts</span>
                  </div>
                  <p className="text-[11px] text-slate-300">{breakdown.slaReason}</p>
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-slate-400">2. Financial Penalty Risk</span>
                    <span className="font-mono font-bold text-rose-400">+{breakdown.financialRiskWeight} pts</span>
                  </div>
                  <p className="text-[11px] text-slate-300">{breakdown.financialRiskReason}</p>
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-slate-400">3. Failover Availability Exposure</span>
                    <span className="font-mono font-bold text-amber-300">+{breakdown.failoverPenalty} pts</span>
                  </div>
                  <p className="text-[11px] text-slate-300">{breakdown.failoverReason}</p>
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-slate-400">4. Active Degradation Severity</span>
                    <span className="font-mono font-bold text-indigo-300">+{breakdown.activeDegradationWeight} pts</span>
                  </div>
                  <p className="text-[11px] text-slate-300">{breakdown.activeDegradationReason}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 font-mono text-xs">
              Mathematical formula breakdown active for standard incident simulation.
            </div>
          )}

          {/* Active Degradation Observed */}
          <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1">
            <span className="text-[10px] font-mono uppercase text-cyan-400 font-semibold block">
              Active Operational Symptom:
            </span>
            <p className="text-slate-200 leading-relaxed font-sans">{customer.activeDegradation}</p>
          </div>
        </div>

        <DialogFooter className="flex items-center justify-between sm:justify-between border-t border-slate-800 pt-3">
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)} className="text-slate-400">
            Close
          </Button>

          <Button asChild size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-white gap-1.5 shadow-sm">
            <Link to={`/customers/${customer.customerId}`}>
              View Customer Dossier & Draft Comms
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
