import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/incidentiq/AppLayout';
import { ErrorBoundary } from '@/components/incidentiq/ErrorBoundary';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  Users,
  ShieldAlert,
  Server,
  FileText,
  Mail,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
} from 'lucide-react';

export const CustomerDetail: React.FC = () => {
  const { customerId } = useParams<{ customerId: string }>();
  const navigate = useNavigate();
  const { customerImpacts, approveCustomerDraft, activeIncident } = useIncidentIQ();

  const customer = customerImpacts.find((c) => c.customerId === customerId);

  if (!customer) {
    return (
      <AppLayout>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center space-y-4">
          <Users className="w-10 h-10 text-slate-500 mx-auto" />
          <h2 className="text-lg font-bold text-white">Customer Tenant Not Found</h2>
          <p className="text-xs text-slate-400">The requested customer ID does not exist in this workspace.</p>
          <Button asChild size="sm" variant="outline" className="border-slate-700">
            <Link to="/customers">Return to Directory</Link>
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <ErrorBoundary fallbackTitle="Customer Detail view encountered an issue.">
        <div className="space-y-6">
          {/* Back link & Top Bar */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/customers')}
              className="h-8 text-xs border-slate-800 text-slate-300 hover:bg-slate-900 gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Directory
            </Button>
            <span className="text-xs font-mono text-slate-400">Tenant: {customer.customerId}</span>
          </div>

          {/* Hero Header */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 text-[10px] font-mono">
                    {customer.tier} TIER
                  </Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px] font-mono">
                    SLA: {customer.slaTier}
                  </Badge>
                  <Badge
                    className={`text-[10px] font-mono ${
                      customer.impactLevel === 'CRITICAL'
                        ? 'bg-red-500/20 text-red-400 border-red-500/40'
                        : customer.impactLevel === 'HIGH'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    IMPACT: {customer.impactLevel}
                  </Badge>
                </div>
                <h1 className="text-2xl font-bold text-white tracking-tight">{customer.name}</h1>
                <p className="text-xs text-slate-400">
                  Application: <span className="text-cyan-300 font-semibold">{customer.applicationName || 'Core Cloud Workload'}</span> &bull; Primary Routing: <span className="text-slate-200 font-mono">{customer.primaryService}</span> in{' '}
                  <span className="text-slate-200 font-mono">{customer.affectedRegion}</span>
                </p>
              </div>

              {/* Priority score callout */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center min-w-[150px] shadow-inner">
                <span className="text-[10px] font-mono uppercase text-slate-400">Calculated Priority</span>
                <div className="text-3xl font-bold font-mono text-white mt-0.5">
                  {customer.calculatedPriorityScore}
                  <span className="text-xs text-slate-400 font-normal">/100</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono block mt-1">Data-derived SLA weight</span>
              </div>
            </div>
          </div>

          {/* 4-Stage Trace: EVIDENCE -> IMPACT -> PRIORITY -> RESPONSE */}
          <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2 text-cyan-400 font-bold">
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-[10px]">1</span>
              <span>EVIDENCE OBSERVED</span>
            </div>
            <span className="text-slate-600">&rarr;</span>
            <div className="flex items-center gap-2 text-indigo-400 font-bold">
              <span className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center text-[10px]">2</span>
              <span>TOPOLOGY IMPACT</span>
            </div>
            <span className="text-slate-600">&rarr;</span>
            <div className="flex items-center gap-2 text-rose-400 font-bold">
              <span className="w-5 h-5 rounded-full bg-rose-500/20 flex items-center justify-center text-[10px]">3</span>
              <span>PRIORITY SCORING</span>
            </div>
            <span className="text-slate-600">&rarr;</span>
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-[10px]">4</span>
              <span>ADVISORY RESPONSE</span>
            </div>
          </div>

          {/* 2-Column: Impact Breakdown & Communication Advisory */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Why was this customer prioritized? */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
              <div className="pb-2 border-b border-slate-800 flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-cyan-400" />
                  Why Was This Customer Prioritized?
                </h3>
                <span className="text-[10px] font-mono text-slate-400 uppercase">Reasoning Trace</span>
              </div>

              <div className="bg-slate-950/80 rounded-lg p-4 border border-slate-800/80 space-y-3">
                <div className="text-xs text-slate-200 leading-relaxed font-medium">
                  {customer.prioritizationReason}
                </div>

                {customer.scoreBreakdown && (
                  <div className="p-2.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-cyan-300">
                    <span className="text-slate-400 block text-[10px] uppercase">Mathematical Formula:</span>
                    {customer.scoreBreakdown.formulaString}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800 text-xs font-mono">
                  <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-400 text-[10px] uppercase block">Direct Financial Risk</span>
                    <span className="font-bold text-red-400 mt-0.5 block">{customer.directLossRisk}</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-400 text-[10px] uppercase block">Regional Failover</span>
                    <span className="font-medium text-slate-200 mt-0.5 block">
                      {customer.failoverAvailable ? 'Automated Viable' : 'Unavailable (Single Region)'}
                    </span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-400 text-[10px] uppercase block">Support Escalations</span>
                    <span className="font-bold text-slate-200 mt-0.5 block">{customer.supportTicketCount} Tickets</span>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
                    <span className="text-slate-400 text-[10px] uppercase block">Active Degradation</span>
                    <span className="font-medium text-amber-300 mt-0.5 block truncate" title={customer.activeDegradation}>
                      {customer.activeDegradation}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-400 p-3 rounded bg-slate-950/40 border border-slate-800/60">
                <strong className="text-slate-300">Auditable Decision: </strong>
                IncidentIQ evaluates deterministic scoring formulas using stored customer metadata and active telemetry. Prioritization is not hardcoded by brand identity.
              </div>
            </div>

            {/* Right: Tailored Customer Advisory Draft */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg flex flex-col justify-between">
              <div className="space-y-3">
                <div className="pb-2 border-b border-slate-800 flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-indigo-400" />
                    Customer Advisory Draft
                  </h3>
                  <Badge
                    variant="outline"
                    className={`text-[10px] font-mono ${
                      customer.responseApproved
                        ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                        : 'border-amber-500/40 text-amber-300 bg-amber-500/10'
                    }`}
                  >
                    {customer.responseApproved ? 'APPROVED & READY' : 'PENDING HUMAN APPROVAL'}
                  </Badge>
                </div>

                {customer.customerDraftResponse ? (
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
                    {customer.customerDraftResponse}
                  </div>
                ) : (
                  <div className="p-8 text-center text-xs text-slate-400 bg-slate-950/60 rounded-lg border border-slate-800">
                    No tailored communication required for nominal impact.
                  </div>
                )}
              </div>

              {customer.customerDraftResponse && (
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-mono">
                    {customer.responseApproved ? 'Authorized for transmission' : 'Requires Incident Lead sign-off'}
                  </span>

                  {!customer.responseApproved ? (
                    <Button
                      size="sm"
                      onClick={() => approveCustomerDraft(customer.customerId)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium gap-1.5 shadow-sm"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Approve Customer Advisory
                    </Button>
                  ) : (
                    <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Advisory Approved
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </ErrorBoundary>
    </AppLayout>
  );
};

export default CustomerDetail;
