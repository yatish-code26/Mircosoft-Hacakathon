import React from 'react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { WorkflowStep } from '@/lib/incidentiq/types';
import { Badge } from '@/components/ui/badge';
import {
  Radio,
  GitMerge,
  Search,
  Users,
  Wrench,
  FileCode2,
  CheckCircle2,
} from 'lucide-react';

export const WorkflowStepper: React.FC = () => {
  const { workflowStep, simulationStep, activeIncident } = useIncidentIQ();

  const steps: { key: WorkflowStep; label: string; icon: React.FC<{ className?: string }> }[] = [
    { key: 'DETECT', label: 'DETECT', icon: Radio },
    { key: 'CORRELATE', label: 'CORRELATE', icon: GitMerge },
    { key: 'INVESTIGATE', label: 'INVESTIGATE', icon: Search },
    { key: 'ASSESS', label: 'ASSESS', icon: Users },
    { key: 'RECOVER', label: 'RECOVER', icon: Wrench },
    { key: 'ESCALATE', label: 'ESCALATE', icon: FileCode2 },
    { key: 'APPROVAL', label: 'APPROVAL', icon: CheckCircle2 },
  ];

  const getStepIndex = (step: WorkflowStep): number => {
    switch (step) {
      case 'DETECT':
        return 0;
      case 'CORRELATE':
        return 1;
      case 'INVESTIGATE':
        return 2;
      case 'ASSESS':
        return 3;
      case 'RECOVER':
        return 4;
      case 'ESCALATE':
        return 5;
      case 'APPROVAL':
        return 6;
      default:
        return 0;
    }
  };

  const currentIndex = getStepIndex(workflowStep);

  return (
    <div className="w-full bg-slate-900/90 border-y border-slate-800/80 px-4 py-2.5 backdrop-blur">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        {/* Left: Workflow Stage Badge */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">
            Incident Response Pipeline:
          </span>
          <Badge
            variant="outline"
            className="font-mono text-[10px] border-cyan-500/40 bg-cyan-500/10 text-cyan-300 font-semibold"
          >
            STAGE {currentIndex + 1}/7: {workflowStep}
          </Badge>
          {simulationStep > 0 && simulationStep < 5 && (
            <span className="text-[10px] font-mono text-amber-300 animate-pulse hidden sm:inline">
              &bull; Simulating Ingestion Phase {simulationStep}/5
            </span>
          )}
          {activeIncident && (
            <span className="text-[10px] font-mono text-rose-400 font-semibold hidden lg:inline">
              &bull; Active {activeIncident.id}
            </span>
          )}
        </div>

        {/* Pipeline Stepper Nodes */}
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isCompleted = idx < currentIndex;
            const isCurrent = idx === currentIndex;
            const isPending = idx > currentIndex;

            return (
              <React.Fragment key={step.key}>
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all font-mono text-[11px] shrink-0 ${
                    isCurrent
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20 font-bold animate-pulse'
                      : isCompleted
                      ? 'bg-slate-800/60 text-emerald-400 border border-emerald-500/30'
                      : 'bg-slate-950/40 text-slate-500 border border-slate-800/60'
                  }`}
                >
                  <Icon
                    className={`w-3 h-3 ${
                      isCurrent ? 'text-cyan-400' : isCompleted ? 'text-emerald-400' : 'text-slate-600'
                    }`}
                  />
                  <span>{step.label}</span>
                </div>
                {idx < steps.length - 1 && (
                  <span
                    className={`text-[10px] font-mono select-none ${
                      isCompleted ? 'text-emerald-500/60' : isCurrent ? 'text-cyan-500/60' : 'text-slate-700'
                    }`}
                  >
                    &rarr;
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
