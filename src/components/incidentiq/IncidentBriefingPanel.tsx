import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ShieldAlert,
  Clock,
  Server,
  Layers,
  Users,
  CheckCircle2,
  ExternalLink,
  Wrench,
  AlertTriangle,
} from 'lucide-react';

export const IncidentBriefingPanel: React.FC = () => {
  const navigate = useNavigate();
  const { activeIncident, customerImpacts, simulationStep, workflowStep } = useIncidentIQ();

  const isIncidentActive = Boolean(activeIncident);
  const criticalCustomers = customerImpacts.filter((c) => c.severity === 'CRITICAL');

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between shadow-2xl h-[460px]">
      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5 mb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert
              className={`w-4 h-4 ${isIncidentActive ? 'text-red-400' : 'text-emerald-400'}`}
            />
            <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
              Incident Intelligence
            </h3>
          </div>
          <Badge
            variant="outline"
            className={`text-[10px] font-mono px-2 py-0.5 ${
              isIncidentActive
                ? 'border-red-500/50 text-red-400 bg-red-500/10 animate-pulse'
                : 'border-emerald-500/50 text-emerald-400 bg-emerald-500/10'
            }`}
          >
            {isIncidentActive ? 'ACTIVE SEV-1' : 'ALL NOMINAL'}
          </Badge>
        </div>

        {/* Intelligence Briefing Details */}
        {isIncidentActive ? (
          <div className="space-y-2.5 text-xs font-mono">
            {/* Incident Identifier */}
            <div className="bg-slate-900/80 border border-slate-800 p-2 rounded-lg">
              <span className="text-[10px] text-slate-500 uppercase block">Active Incident</span>
              <span className="text-red-300 font-bold text-sm block">INC-SEA-8841</span>
              <span className="text-slate-300 text-[11px] block mt-0.5">
                Southeast Asia Edge Ingress Degradation
              </span>
            </div>

            {/* Region & Detection Time */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-900/80 border border-slate-800 p-2 rounded-lg">
                <span className="text-[10px] text-slate-500 uppercase block">Region</span>
                <span className="text-white font-semibold">ap-southeast-1</span>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-2 rounded-lg">
                <span className="text-[10px] text-slate-500 uppercase block">Detected At</span>
                <span className="text-white font-semibold">14:28:12 UTC</span>
              </div>
            </div>

            {/* Affected Services */}
            <div className="bg-slate-900/80 border border-slate-800 p-2 rounded-lg">
              <span className="text-[10px] text-slate-500 uppercase block mb-1">
                Affected Services (3)
              </span>
              <div className="flex flex-wrap gap-1">
                <span className="px-1.5 py-0.5 rounded bg-red-500/10 border border-red-500/30 text-red-300 text-[10px]">
                  API Gateway
                </span>
                <span className="px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px]">
                  Auth Service
                </span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[10px]">
                  Payment Router
                </span>
              </div>
            </div>

            {/* Correlation & Evidence Alignment */}
            <div className="bg-slate-900/80 border border-slate-800 p-2 rounded-lg">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Signal Convergence:</span>
                <span className="text-cyan-300 font-semibold">4 Signal Families</span>
              </div>
              <div className="flex items-center justify-between text-[11px] mt-1">
                <span className="text-slate-400">Evidence Alignment:</span>
                <span className="text-emerald-400 font-semibold">Strong (Verified)</span>
              </div>
            </div>

            {/* Customer Blast Summary */}
            <div className="bg-slate-900/80 border border-slate-800 p-2 rounded-lg">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Customer Blast Radius:</span>
                <span className="text-amber-400 font-semibold">
                  {customerImpacts.length} Affected ({criticalCustomers.length} Critical)
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] mt-1">
                <span className="text-slate-400">Financial Exposure:</span>
                <span className="text-red-400 font-bold">$142,500/hr</span>
              </div>
            </div>
          </div>
        ) : (
          /* Nominal Intelligence State */
          <div className="space-y-3 py-6 text-center text-xs text-slate-400">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-white font-semibold block text-sm">System Baseline Nominal</span>
              <p className="text-[11px] text-slate-400 mt-1 max-w-[220px] mx-auto">
                No active cross-signal convergence or anomaly clusters detected in telemetry feeds.
              </p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-2.5 rounded-lg text-left text-[11px] font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Active Watchdog:</span>
                <span className="text-cyan-300">Continuous</span>
              </div>
              <div className="flex justify-between text-slate-400 mt-1">
                <span>Cross-Region Quorum:</span>
                <span className="text-emerald-400">6/6 Healthy</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="border-t border-slate-800/80 pt-3 space-y-2">
        {isIncidentActive ? (
          <>
            <Button
              size="sm"
              onClick={() => navigate(`/investigations/${activeIncident.id}`)}
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium gap-1.5 shadow-md shadow-cyan-600/20"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open Full Investigation Workspace
            </Button>
            <div className="text-[10px] font-mono text-amber-400 text-center flex items-center justify-center gap-1">
              <AlertTriangle className="w-3 h-3 text-amber-400" />
              Next Action: Human Approval Required
            </div>
          </>
        ) : (
          <div className="text-[10px] font-mono text-slate-500 text-center">
            Monitoring active • Ready for simulation trigger
          </div>
        )}
      </div>
    </div>
  );
};

export default IncidentBriefingPanel;
