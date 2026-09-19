import React from 'react';
import { useNavigate } from 'react-router-dom';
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
  Clock,
} from 'lucide-react';

interface StepMeta {
  key: WorkflowStep;
  label: string;
  icon: React.FC<{ className?: string }>;
  time: string;
  targetId: string;
  description: string;
}

export const WorkflowStepper: React.FC = () => {
  const navigate = useNavigate();
  const { workflowStep, simulationStep, activeIncident, setWorkflowStep } = useIncidentIQ();

  const steps: StepMeta[] = [
    {
      key: 'DETECT',
      label: 'DETECT',
      icon: Radio,
      time: '14:23 UTC',
      targetId: 'section-telemetry',
      description: 'Latency anomaly detected at Singapore edge ingress',
    },
    {
      key: 'CORRELATE',
      label: 'CORRELATE',
      icon: GitMerge,
      time: '14:26 UTC',
      targetId: 'section-correlation',
      description: '4 independent signal families converge in ap-southeast-1',
    },
    {
      key: 'INVESTIGATE',
      label: 'INVESTIGATE',
      icon: Search,
      time: '14:28 UTC',
      targetId: 'section-investigation',
      description: 'Qwen 3.8 Max evidence snapshot formulated',
    },
    {
      key: 'ASSESS',
      label: 'ASSESS',
      icon: Users,
      time: '14:30 UTC',
      targetId: 'section-customer-impact',
      description: 'Customer blast radius ranked by SLA & financial risk',
    },
    {
      key: 'RECOVER',
      label: 'RECOVER',
      icon: Wrench,
      time: '14:32 UTC',
      targetId: 'section-recovery',
      description: 'Targeted upstream Envoy proxy bypass prepared',
    },
    {
      key: 'ESCALATE',
      label: 'ESCALATE',
      icon: FileCode2,
      time: '14:33 UTC',
      targetId: 'section-escalation',
      description: 'Engineering forensic dossier assembled',
    },
    {
      key: 'APPROVAL',
      label: 'APPROVAL',
      icon: CheckCircle2,
      time: '14:34 UTC',
      targetId: 'section-recovery',
      description: 'Human authorization required before execution',
    },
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

  const handleStageClick = (step: StepMeta) => {
    setWorkflowStep(step.key);

    if (step.key === 'INVESTIGATE' && activeIncident) {
      navigate(`/investigations/${activeIncident.id}`);
      return;
    }

    const targetEl = document.getElementById(step.targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full bg-slate-900/90 border-y border-slate-800/80 px-4 py-2 backdrop-blur">
      <div className="max-w-[1600px] mx-auto flex flex-col xl:flex-row xl:items-center justify-between gap-2.5 text-xs">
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
              &bull; Ingestion Phase {simulationStep}/5
            </span>
          )}
          {activeIncident && (
            <span className="text-[10px] font-mono text-rose-400 font-semibold hidden lg:inline">
              &bull; Active {activeIncident.id}
            </span>
          )}
        </div>

        {/* Pipeline Stepper Nodes */}
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-1 xl:pb-0 scrollbar-none">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isCompleted = idx < currentIndex;
            const isCurrent = idx === currentIndex;
            const isPending = idx > currentIndex;

            return (
              <div key={step.key} className="flex items-center gap-1 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStageClick(step)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all font-mono text-[11px] shrink-0 text-left hover:scale-[1.02] cursor-pointer ${
                    isCurrent
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/60 shadow-sm shadow-cyan-500/20 font-bold animate-pulse'
                      : isCompleted
                      ? 'bg-slate-800/80 text-emerald-400 border border-emerald-500/40 hover:bg-slate-800'
                      : 'bg-slate-950/40 text-slate-500 border border-slate-800/60 hover:text-slate-300'
                  }`}
                  title={`${step.label}: ${step.description} (Click to focus section)`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  ) : (
                    <Icon
                      className={`w-3 h-3 shrink-0 ${
                        isCurrent ? 'text-cyan-400' : 'text-slate-600'
                      }`}
                    />
                  )}
                  <span>{step.label}</span>
                  {isCompleted && (
                    <span className="text-[9px] text-emerald-500/70 hidden sm:inline">
                      {step.time}
                    </span>
                  )}
                </button>
                {idx < steps.length - 1 && (
                  <span
                    className={`text-[10px] font-mono select-none ${
                      isCompleted ? 'text-emerald-500/60' : isCurrent ? 'text-cyan-500/60' : 'text-slate-700'
                    }`}
                  >
                    &rarr;
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorkflowStepper;
