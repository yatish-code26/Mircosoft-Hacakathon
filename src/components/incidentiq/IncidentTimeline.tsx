import React from 'react';
import {
  Clock,
  Radio,
  AlertTriangle,
  FileCheck2,
  BrainCircuit,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { TimelineEvent } from '@/lib/incidentiq/types';
import { Badge } from '@/components/ui/badge';

export const IncidentTimeline: React.FC = () => {
  const { timelineEvents } = useIncidentIQ();

  const getEventIcon = (category: TimelineEvent['category']) => {
    switch (category) {
      case 'SIGNAL':
        return <Radio className="w-3.5 h-3.5 text-cyan-400" />;
      case 'CORRELATION':
        return <FileCheck2 className="w-3.5 h-3.5 text-blue-400" />;
      case 'INCIDENT':
        return <AlertTriangle className="w-3.5 h-3.5 text-red-400" />;
      case 'INVESTIGATION':
        return <BrainCircuit className="w-3.5 h-3.5 text-indigo-400" />;
      case 'APPROVAL':
        return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />;
      case 'ACTION':
        return <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div className="space-y-0.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
            Chronological Provenance
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-400" />
            Incident Forensic Timeline
          </h3>
        </div>

        <Badge variant="outline" className="text-[10px] font-mono border-slate-700 text-slate-300">
          Persisted Events: {timelineEvents.length}
        </Badge>
      </div>

      {/* Timeline items list */}
      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
        {timelineEvents.map((evt) => (
          <div key={evt.id} className="relative group">
            {/* Timeline bullet node */}
            <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-slate-950 border border-slate-700 flex items-center justify-center shadow-md group-hover:border-cyan-400 transition-colors">
              {getEventIcon(evt.category)}
            </div>

            <div className="bg-slate-950/70 border border-slate-800/80 rounded-lg p-3 space-y-1 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-cyan-400">
                    {evt.timestamp}
                  </span>
                  <span className="text-xs font-semibold text-slate-100">
                    {evt.title}
                  </span>
                </div>

                {evt.badge && (
                  <Badge
                    variant="outline"
                    className="text-[9px] font-mono py-0 px-1.5 border-slate-700 text-slate-300"
                  >
                    {evt.badge}
                  </Badge>
                )}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {evt.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
