import React from 'react';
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
  ShieldAlert,
  Users,
  CheckCircle2,
  XCircle,
  Building,
  ArrowRight,
  TrendingDown,
  Sparkles,
} from 'lucide-react';

interface WhyIncidentIQModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const WhyIncidentIQModal: React.FC<WhyIncidentIQModalProps> = ({
  open,
  onOpenChange,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-slate-900 border-slate-800 text-slate-100">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px] font-mono">
              EXECUTIVE ARCHITECTURE &bull; DIFFERENTIATION
            </Badge>
          </div>
          <DialogTitle className="text-xl font-bold text-white mt-1 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-cyan-400" />
            Why IncidentIQ? The Core Product Insight
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-400">
            Why enterprise cloud platforms need customer-aware incident intelligence rather than raw infrastructure metrics.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 my-2 text-xs">
          {/* Core Differentiation Thesis */}
          <div className="bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-cyan-500/30 p-4 rounded-xl space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase text-cyan-400">
              The Fundamental Problem in Cloud Incident Response:
            </span>
            <h4 className="text-base font-bold text-white tracking-tight">
              One Technical Incident &ne; One Customer Consequence
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Traditional monitoring tools (Datadog, Grafana) detect that a cluster is degraded. Ticketing systems (Jira, ServiceNow) log reactive complaints. Chatbots generate generic text. IncidentIQ links operational telemetry directly to tenant SLA contracts and dependency topologies to answer: <em>Which customer is bleeding money right now, and who needs outreach first?</em>
            </p>
          </div>

          {/* Side-by-Side Comparison on the SAME Incident */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase text-slate-400 font-semibold block">
              Case Study: The Same 504 Timeout Spike in ap-southeast-1
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Customer A: Apex Financial */}
              <div className="bg-slate-950 border border-rose-500/40 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-rose-400" />
                    <span className="font-bold text-slate-100">Apex Financial Technologies</span>
                  </div>
                  <Badge className="bg-rose-500/20 text-rose-300 border-rose-500/40 font-mono text-[10px]">
                    PRIORITY: 98/100
                  </Badge>
                </div>

                <div className="space-y-1 text-[11px] font-mono text-slate-300">
                  <div className="flex justify-between border-b border-slate-800/80 pb-1">
                    <span className="text-slate-400">Application:</span>
                    <span className="text-slate-200">Real-Time Settlement Router</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/80 py-1">
                    <span className="text-slate-400">Contractual SLA:</span>
                    <span className="text-amber-400 font-bold">99.99% Tier-1 (15m breach window)</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/80 py-1">
                    <span className="text-slate-400">Failover Topology:</span>
                    <span className="text-rose-400 font-bold">UNAVAILABLE (100% exposed)</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/80 py-1">
                    <span className="text-slate-400">Financial Exposure:</span>
                    <span className="text-rose-400 font-bold">$12,500 / hr penalty liability</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-slate-400">Verdict:</span>
                    <span className="text-rose-400 font-bold">CRITICAL &bull; Rank #1 Priority</span>
                  </div>
                </div>
              </div>

              {/* Customer B: CloudScale Retail */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-amber-400" />
                    <span className="font-bold text-slate-100">CloudScale Retail Commerce</span>
                  </div>
                  <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 font-mono text-[10px]">
                    PRIORITY: 74/100
                  </Badge>
                </div>

                <div className="space-y-1 text-[11px] font-mono text-slate-300">
                  <div className="flex justify-between border-b border-slate-800/80 pb-1">
                    <span className="text-slate-400">Application:</span>
                    <span className="text-slate-200">Shopper Search Catalog</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/80 py-1">
                    <span className="text-slate-400">Contractual SLA:</span>
                    <span className="text-slate-300 font-bold">99.95% Tier-2 (1-hour window)</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/80 py-1">
                    <span className="text-slate-400">Failover Topology:</span>
                    <span className="text-emerald-400 font-bold">AVAILABLE (Edge cache active)</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/80 py-1">
                    <span className="text-slate-400">Financial Exposure:</span>
                    <span className="text-amber-300 font-bold">$2,400 / hr cart delay</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-slate-400">Verdict:</span>
                    <span className="text-amber-400 font-bold">HIGH &bull; Absorbed by cache</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contrast Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800 space-y-1">
              <span className="text-slate-400 font-mono text-[10px] uppercase block">Not Just Monitoring</span>
              <p className="text-[11px] text-slate-300">
                Doesn't drown the commander in 500 alerts; correlates them into one unified incident.
              </p>
            </div>

            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800 space-y-1">
              <span className="text-slate-400 font-mono text-[10px] uppercase block">Not Just Ticketing</span>
              <p className="text-[11px] text-slate-300">
                Doesn't wait for customers to complain; proactively prioritizes customers before tickets surge.
              </p>
            </div>

            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800 space-y-1">
              <span className="text-slate-400 font-mono text-[10px] uppercase block">Not Fake AI</span>
              <p className="text-[11px] text-slate-300">
                Grounds decisions in real telemetry, deterministic math, and designated Qwen 3.8 Max Preview.
              </p>
            </div>
          </div>
        </div>

        <DialogFooter className="border-t border-slate-800 pt-3">
          <Button onClick={() => onOpenChange(false)} className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs">
            Got It
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
