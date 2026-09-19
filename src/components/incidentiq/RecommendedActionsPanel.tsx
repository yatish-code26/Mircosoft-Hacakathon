import React, { useState } from 'react';
import {
  Wrench,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  FileCode2,
  ExternalLink,
  ChevronRight,
  AlertTriangle,
  Send,
  BookOpen,
  Eye,
} from 'lucide-react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { RecoveryRecommendation } from '@/lib/incidentiq/types';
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

export const RecommendedActionsPanel: React.FC = () => {
  const {
    recoveryRecommendations,
    escalationPackage,
    approveRecommendation,
    rejectRecommendation,
    approveEscalationPackage,
    activeIncident,
  } = useIncidentIQ();

  const [escalationModalOpen, setEscalationModalOpen] = useState(false);

  const getCategoryBadge = (category: RecoveryRecommendation['category']) => {
    switch (category) {
      case 'VERIFY':
        return <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[9px] font-mono">VERIFY</Badge>;
      case 'WORKAROUND':
        return <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-[9px] font-mono">WORKAROUND</Badge>;
      case 'NOTIFY':
        return <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/40 text-[9px] font-mono">NOTIFY</Badge>;
      case 'ESCALATE':
        return <Badge className="bg-red-500/20 text-red-300 border-red-500/40 text-[9px] font-mono">ESCALATE</Badge>;
      case 'MONITOR':
        return <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[9px] font-mono">MONITOR</Badge>;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Question 4: What should I do next?
            </span>
            <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 bg-cyan-500/10 text-[10px]">
              RECOMMENDATIONS &bull; HUMAN IN THE LOOP
            </Badge>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-amber-400" />
            Recommended Recovery Actions & Escalation
          </h3>
        </div>

        {escalationPackage && (
          <Button
            size="sm"
            onClick={() => setEscalationModalOpen(true)}
            className="h-8 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-medium gap-1.5 shadow-sm"
          >
            <FileCode2 className="w-3.5 h-3.5" />
            View Engineering Escalation Package
          </Button>
        )}
      </div>

      {/* Safety Notice (Phase 5 requirement) */}
      <div className="bg-slate-950/60 border border-slate-800 p-2.5 rounded-lg text-xs text-slate-300 flex items-start gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <span className="leading-tight">
          <strong className="text-white">Safety boundary: </strong>
          All items are explicitly labeled <strong className="text-cyan-400">RECOMMENDATION</strong>. IncidentIQ never modifies production infrastructure or dispatches external communications automatically without verified human approval.
        </span>
      </div>

      {/* Action Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {recoveryRecommendations.map((action) => {
          const isApproved = action.status === 'APPROVED';
          const isRejected = action.status === 'REJECTED';
          const isPending = action.status === 'PENDING_APPROVAL';

          return (
            <div
              key={action.id}
              className={`border rounded-xl p-4 flex flex-col justify-between space-y-3 transition-all ${
                isApproved
                  ? 'bg-slate-950/80 border-emerald-500/30'
                  : isRejected
                  ? 'bg-slate-950/60 border-slate-800 opacity-60'
                  : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {getCategoryBadge(action.category)}
                    <Badge variant="outline" className="text-[9px] font-mono border-amber-500/30 text-amber-300">
                      RECOMMENDATION
                    </Badge>
                  </div>

                  <span
                    className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded ${
                      isApproved
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : isRejected
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-amber-500/20 text-amber-300 animate-pulse'
                    }`}
                  >
                    {action.status.replace('_', ' ')}
                  </span>
                </div>

                <h4 className="text-sm font-semibold text-slate-100 leading-snug">
                  {action.title}
                </h4>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {action.description}
                </p>

                <div className="text-[11px] text-slate-400 bg-slate-900/60 p-2 rounded border border-slate-800/80 space-y-1">
                  <div>
                    <span className="text-cyan-400 font-mono text-[10px] uppercase font-semibold">Reasoning: </span>
                    {action.reasoning}
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                    <BookOpen className="w-3 h-3 text-slate-400" />
                    {action.runbookRef}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                <div className="text-[10px] font-mono text-slate-400">
                  {action.approvedBy && `By: ${action.approvedBy} (${action.approvedAt})`}
                </div>

                <div className="flex items-center gap-2">
                  {isPending && (
                    <>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => rejectRecommendation(action.id)}
                        className="h-7 text-xs text-red-400 hover:bg-red-950/30 hover:text-red-300 px-2"
                      >
                        <XCircle className="w-3.5 h-3.5 mr-1" />
                        Reject
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => approveRecommendation(action.id)}
                        className="h-7 text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-3 gap-1 shadow-sm"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approve Action
                      </Button>
                    </>
                  )}

                  {isApproved && (
                    <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Approved for Execution
                    </span>
                  )}

                  {isRejected && (
                    <span className="text-xs font-medium text-red-400 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" />
                      Action Rejected
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Engineering Escalation Package Modal */}
      {escalationPackage && (
        <Dialog open={escalationModalOpen} onOpenChange={setEscalationModalOpen}>
          <DialogContent className="max-w-3xl bg-slate-900 border-slate-800 text-slate-100">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Badge className="bg-red-500/20 text-red-300 border-red-500/40 text-[10px] font-mono">
                  ESCALATION PACKAGE &bull; {escalationPackage.id}
                </Badge>
                <span className="text-xs font-mono text-slate-400">
                  Target: {escalationPackage.targetTeam}
                </span>
              </div>
              <DialogTitle className="text-lg font-bold text-white mt-1">
                Engineering Incident Escalation Dossier
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400">
                Packaged forensic evidence, observed symptoms, and runbook mitigations prepared for Tier-3 on-call SREs.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3.5 my-2 text-xs">
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1">
                <span className="font-mono text-[10px] uppercase text-cyan-400 font-semibold">Incident Summary</span>
                <p className="text-slate-200 leading-relaxed">{escalationPackage.summary}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1.5">
                  <span className="font-mono text-[10px] uppercase text-amber-400 font-semibold">
                    Observed Forensic Symptoms:
                  </span>
                  <ul className="list-disc list-inside text-slate-300 space-y-1">
                    {escalationPackage.symptoms.map((s, idx) => (
                      <li key={idx} className="leading-snug">{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1.5">
                  <span className="font-mono text-[10px] uppercase text-indigo-400 font-semibold">
                    Investigation Hypotheses:
                  </span>
                  <ul className="list-disc list-inside text-slate-300 space-y-1">
                    {escalationPackage.hypotheses.map((h, idx) => (
                      <li key={idx} className="leading-snug">{h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-slate-950 border border-emerald-500/30 rounded-lg p-3 space-y-1">
                <span className="font-mono text-[10px] uppercase text-emerald-400 font-semibold">
                  Recommended Immediate Mitigation:
                </span>
                <p className="text-slate-200 leading-relaxed font-mono text-[11px]">
                  {escalationPackage.recommendedMitigation}
                </p>
              </div>
            </div>

            <DialogFooter className="flex items-center justify-between sm:justify-between border-t border-slate-800 pt-3">
              <span className="text-[11px] font-mono text-slate-400">
                Status: {escalationPackage.status} {escalationPackage.reviewedBy && `by ${escalationPackage.reviewedBy}`}
              </span>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEscalationModalOpen(false)}
                  className="border-slate-700 text-slate-300"
                >
                  Dismiss
                </Button>

                {escalationPackage.status === 'DRAFT' && (
                  <Button
                    size="sm"
                    onClick={() => {
                      approveEscalationPackage();
                      setEscalationModalOpen(false);
                    }}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium gap-1.5 shadow-md"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Approve Escalation Dossier
                  </Button>
                )}
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};
