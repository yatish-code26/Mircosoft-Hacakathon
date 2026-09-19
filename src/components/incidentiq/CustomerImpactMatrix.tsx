import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { CustomerImpact } from '@/lib/incidentiq/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CustomerWhyModal } from '@/components/incidentiq/CustomerWhyModal';
import {
  Users,
  Layers,
  ArrowRight,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';

export const CustomerImpactMatrix: React.FC = () => {
  const navigate = useNavigate();
  const { customerImpacts, activeIncident } = useIncidentIQ();
  const [inspectCustomer, setInspectCustomer] = useState<CustomerImpact | null>(null);

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 shadow-2xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Customer Impact Matrix
              </h3>
              <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 text-[10px] font-mono">
                Differentiated Blast Radius
              </Badge>
            </div>
            <p className="text-xs text-slate-400">
              One technical degradation affects downstream business tenants differently based on dependency, SLA, and failover state.
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
          <span className="flex items-center gap-1 text-red-400">
            <span className="w-2 h-2 rounded-full bg-red-500" /> Critical
          </span>
          <span className="flex items-center gap-1 text-amber-400">
            <span className="w-2 h-2 rounded-full bg-amber-500" /> High
          </span>
          <span className="flex items-center gap-1 text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-500" /> Moderate
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-slate-500" /> Low
          </span>
        </div>
      </div>

      {/* Path Header Indicator */}
      <div className="hidden lg:grid grid-cols-12 gap-3 px-3 py-1.5 bg-slate-900/60 border border-slate-800/60 rounded-lg text-[10px] font-mono uppercase text-slate-400 tracking-wider">
        <div className="col-span-3">Customer Tenant</div>
        <div className="col-span-1 text-center">→</div>
        <div className="col-span-3">Mission-Critical Application</div>
        <div className="col-span-1 text-center">→</div>
        <div className="col-span-2">Service Dependency & Failover</div>
        <div className="col-span-2 text-right">Impact & Priority</div>
      </div>

      {/* Matrix Pathway Cards */}
      <div className="space-y-2.5">
        {customerImpacts.map((cust) => {
          const isCritical = cust.impactLevel === 'CRITICAL';
          const isHigh = cust.impactLevel === 'HIGH';

          return (
            <div
              key={cust.customerId}
              className={`p-3.5 rounded-lg border transition-all hover:border-slate-600 bg-slate-900/80 ${
                isCritical
                  ? 'border-red-500/40 bg-red-950/10'
                  : isHigh
                  ? 'border-amber-500/30 bg-amber-950/10'
                  : 'border-slate-800'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                {/* Node 1: Customer Tenant */}
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white font-mono">{cust.name}</span>
                    <Badge variant="outline" className="text-[9px] font-mono border-slate-700 text-slate-300">
                      {cust.tier}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono block mt-0.5">
                    SLA: {cust.slaTier}
                  </span>
                </div>

                {/* Arrow 1 */}
                <div className="hidden lg:flex lg:col-span-1 justify-center text-slate-600">
                  <ArrowRight className="w-4 h-4" />
                </div>

                {/* Node 2: Mission-Critical Application */}
                <div className="lg:col-span-3">
                  <span className="text-xs font-semibold text-slate-200 block">
                    {cust.applicationName || 'Core Production Service'}
                  </span>
                  <span className="text-[11px] text-slate-400 block line-clamp-1">
                    {cust.activeDegradation}
                  </span>
                </div>

                {/* Arrow 2 */}
                <div className="hidden lg:flex lg:col-span-1 justify-center text-slate-600">
                  <ArrowRight className="w-4 h-4" />
                </div>

                {/* Node 3: Service Dependency & Failover */}
                <div className="lg:col-span-2">
                  <span className="text-xs font-mono text-cyan-300 block">
                    {cust.primaryService}
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {cust.failoverAvailable ? (
                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Failover Active
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-red-400 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Failover Blocked
                      </span>
                    )}
                  </div>
                </div>

                {/* Node 4: Impact & Prioritization Score */}
                <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-3">
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <span className="text-xs font-mono font-bold text-white">
                        Score: {cust.calculatedPriorityScore}
                      </span>
                      <Badge
                        variant="outline"
                        className={`text-[9px] font-mono px-1.5 py-0.5 ${
                          isCritical
                            ? 'border-red-500 text-red-400 bg-red-500/10'
                            : isHigh
                            ? 'border-amber-500 text-amber-400 bg-amber-500/10'
                            : 'border-cyan-500/50 text-cyan-400'
                        }`}
                      >
                        {cust.impactLevel}
                      </Badge>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                      Loss: {cust.directLossRisk}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setInspectCustomer(cust)}
                      className="h-7 px-2 text-xs text-cyan-300 hover:text-white hover:bg-cyan-950/50 border border-cyan-500/30 gap-1 font-mono"
                      title="Inspect mathematical prioritization derivation"
                    >
                      <HelpCircle className="w-3 h-3" />
                      Why?
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => navigate(`/customers/${cust.customerId}`)}
                      className="h-7 w-7 p-0 text-slate-400 hover:text-white hover:bg-slate-800"
                      title="View Customer Dossier"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Customer Why Modal */}
      {inspectCustomer && (
        <CustomerWhyModal
          customer={inspectCustomer}
          open={Boolean(inspectCustomer)}
          onClose={() => setInspectCustomer(null)}
        />
      )}
    </div>
  );
};

export default CustomerImpactMatrix;
