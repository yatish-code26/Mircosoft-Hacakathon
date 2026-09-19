import React from 'react';
import { AlertCircle, CheckCircle2, Clock, Globe, Layers, ShieldAlert, ChevronRight } from 'lucide-react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export const IncidentStatusBanner: React.FC = () => {
  const { activeIncident, simulationStatus, startSimulation } = useIncidentIQ();
  const navigate = useNavigate();

  if (!activeIncident) {
    return (
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 shadow-lg relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Question 1: What is happening?
                </span>
                <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 bg-emerald-500/10 text-[10px]">
                  ALL SYSTEMS NOMINAL
                </Badge>
              </div>
              <h1 className="text-xl font-bold text-slate-100 tracking-tight mt-0.5">
                No Active Incidents Detected
              </h1>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                Continuous signal ingestion active across all regions. Telemetry baselines and error thresholds are within nominal tolerance.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
            {simulationStatus === 'IDLE' && (
              <Button
                onClick={startSimulation}
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs gap-1.5 shadow-md shadow-cyan-600/20"
              >
                Simulate Incident Scenario
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-red-500/40 rounded-xl p-5 shadow-2xl relative overflow-hidden">
      {/* Visual Accent Glow */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-amber-500 to-red-500 animate-pulse" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-lg bg-red-500/15 border border-red-500/40 flex items-center justify-center text-red-400 shrink-0 shadow-inner">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Question 1: What is happening?
              </span>
              <Badge className="bg-red-500/20 text-red-400 border-red-500/40 font-mono text-[11px] font-semibold">
                {activeIncident.severity}
              </Badge>
              <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 font-mono text-[11px] font-semibold animate-pulse">
                STATUS: {activeIncident.status}
              </Badge>
              <span className="text-xs font-mono text-slate-400">Ref: {activeIncident.id}</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {activeIncident.title}
            </h1>

            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              <span className="text-slate-400 font-medium">Correlation logic: </span>
              {activeIncident.correlationReason}
            </p>
          </div>
        </div>

        {/* Metadata Details Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex items-center gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-800 text-xs">
          <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-2.5 min-w-[130px]">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-mono">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              Region
            </div>
            <div className="text-slate-200 font-semibold mt-0.5 truncate">
              {activeIncident.region}
            </div>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-2.5 min-w-[130px]">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-mono">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              Started
            </div>
            <div className="text-slate-200 font-semibold mt-0.5 font-mono">
              {activeIncident.startedAt}
            </div>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-2.5 min-w-[170px] col-span-2 sm:col-span-1">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-mono">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              Affected Services
            </div>
            <div className="text-slate-200 font-semibold mt-0.5 truncate text-[11px]">
              {activeIncident.affectedServices.join(', ')}
            </div>
          </div>

          <Button
            size="sm"
            onClick={() => navigate(`/investigations/${activeIncident.id}`)}
            className="col-span-2 sm:col-span-3 lg:col-span-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs gap-1 font-medium shadow-sm h-full py-2.5"
          >
            Investigation
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
