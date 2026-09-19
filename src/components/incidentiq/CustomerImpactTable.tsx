import React, { useState } from 'react';
import {
  Users,
  AlertOctagon,
  AlertTriangle,
  Info,
  CheckCircle2,
  ExternalLink,
  Mail,
  ShieldCheck,
  ChevronRight,
  Send,
} from 'lucide-react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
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
import { Link } from 'react-router-dom';
import { CustomerWhyModal } from './CustomerWhyModal';

export const CustomerImpactTable: React.FC = () => {
  const { customerImpacts, activeIncident, approveCustomerDraft } = useIncidentIQ();
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerImpact | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [whyModalCust, setWhyModalCust] = useState<CustomerImpact | null>(null);

  const getImpactBadge = (level: CustomerImpact['impactLevel']) => {
    switch (level) {
      case 'CRITICAL':
        return (
          <Badge className="bg-red-500/20 text-red-400 border-red-500/40 text-[10px] font-mono font-bold animate-pulse">
            CRITICAL IMPACT
          </Badge>
        );
      case 'HIGH':
        return (
          <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-[10px] font-mono font-semibold">
            HIGH IMPACT
          </Badge>
        );
      case 'MODERATE':
        return (
          <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/30 text-[10px] font-mono">
            MODERATE
          </Badge>
        );
      case 'LOW':
        return (
          <Badge variant="outline" className="text-slate-400 border-slate-700 text-[10px] font-mono">
            LOW / NOMINAL
          </Badge>
        );
    }
  };

  const handleOpenDraft = (cust: CustomerImpact) => {
    setSelectedCustomer(cust);
    setModalOpen(true);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Question 3: Who is affected?
            </span>
            <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 bg-cyan-500/10 text-[10px]">
              DATA-DERIVED SLA SCORING
            </Badge>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            Customer Impact Assessment & SLA Prioritization
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="ghost" className="h-8 text-xs text-slate-400 hover:text-slate-100">
            <Link to="/customers">
              View All Directory
              <ChevronRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Customer Impact Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-200 border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-mono text-[10px] bg-slate-950/40">
              <th className="py-2.5 px-3">Customer Tenant</th>
              <th className="py-2.5 px-3">Contract SLA / Tier</th>
              <th className="py-2.5 px-3">Assessed Impact</th>
              <th className="py-2.5 px-3">Active Degradation</th>
              <th className="py-2.5 px-3">Priority Score</th>
              <th className="py-2.5 px-3">Why Prioritized?</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-sans">
            {customerImpacts.map((customer) => (
              <tr
                key={customer.customerId}
                className="hover:bg-slate-800/40 transition-colors group"
              >
                {/* Tenant Name */}
                <td className="py-3 px-3 font-semibold text-slate-100 whitespace-nowrap">
                  <div className="flex flex-col">
                    <Link
                      to={`/customers/${customer.customerId}`}
                      className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                    >
                      {customer.name}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 text-slate-400" />
                    </Link>
                    <span className="text-[10px] font-mono text-slate-400">
                      Region: {customer.affectedRegion} &bull; Svc: {customer.primaryService}
                    </span>
                  </div>
                </td>

                {/* Tier / SLA */}
                <td className="py-3 px-3 whitespace-nowrap">
                  <div className="flex flex-col">
                    <span className="font-medium text-slate-300">{customer.tier}</span>
                    <span className="text-[10px] font-mono text-cyan-400">{customer.slaTier}</span>
                  </div>
                </td>

                {/* Assessed Impact Level */}
                <td className="py-3 px-3 whitespace-nowrap">
                  {getImpactBadge(customer.impactLevel)}
                </td>

                {/* Active Degradation */}
                <td className="py-3 px-3 text-slate-300 max-w-xs text-[11px] leading-relaxed">
                  {customer.activeDegradation}
                </td>

                {/* Priority Score */}
                <td className="py-3 px-3 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className="w-10 bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full ${
                          customer.calculatedPriorityScore >= 90
                            ? 'bg-red-500'
                            : customer.calculatedPriorityScore >= 70
                            ? 'bg-amber-500'
                            : customer.calculatedPriorityScore >= 40
                            ? 'bg-yellow-500'
                            : 'bg-emerald-500'
                        }`}
                        style={{ width: `${customer.calculatedPriorityScore}%` }}
                      />
                    </div>
                    <span className="font-mono font-bold text-xs text-slate-100">
                      {customer.calculatedPriorityScore}/100
                    </span>
                  </div>
                </td>

                {/* Why Prioritized explanation (Clickable Formula Audit) */}
                <td className="py-3 px-3 text-[11px] max-w-xs">
                  <button
                    type="button"
                    onClick={() => setWhyModalCust(customer)}
                    className="text-left text-slate-300 hover:text-cyan-300 transition-colors flex items-start gap-1 group/why cursor-pointer"
                    title="Inspect deterministic calculation breakdown"
                  >
                    <span className="line-clamp-2">{customer.prioritizationReason}</span>
                    <Info className="w-3 h-3 text-cyan-400 shrink-0 mt-0.5 opacity-60 group-hover/why:opacity-100" />
                  </button>
                </td>

                {/* Actions */}
                <td className="py-3 px-3 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-1.5">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setWhyModalCust(customer)}
                      className="h-7 text-[11px] text-cyan-300 hover:bg-cyan-950/40 hover:text-cyan-200 px-2"
                      title="Inspect formula breakdown"
                    >
                      Why?
                    </Button>

                    {customer.draftResponsePrepared ? (
                      <Button
                        size="sm"
                        variant={customer.responseApproved ? 'outline' : 'default'}
                        onClick={() => handleOpenDraft(customer)}
                        className={`h-7 text-xs font-medium gap-1.5 ${
                          customer.responseApproved
                            ? 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10'
                            : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-sm'
                        }`}
                      >
                        <Mail className="w-3 h-3" />
                        {customer.responseApproved ? 'Approved' : 'Review Draft'}
                      </Button>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-mono">Nominal</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Customer Communication Review Dialog */}
      {selectedCustomer && (
        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent className="max-w-2xl bg-slate-900 border-slate-800 text-slate-100">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 text-[10px] font-mono uppercase">
                  Human-in-the-Loop Approval
                </Badge>
                <span className="text-xs font-mono text-slate-400">
                  Tenant: {selectedCustomer.name}
                </span>
              </div>
              <DialogTitle className="text-lg font-bold text-white mt-1">
                Customer Incident Notification Draft
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400">
                Review tailored customer advisory before manual authorization. IncidentIQ does not automatically transmit communications without explicit human approval.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 my-2">
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto">
                {selectedCustomer.customerDraftResponse}
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-950/60 p-3 rounded-lg border border-slate-800/60">
                <div>
                  <span className="text-slate-400 font-mono text-[10px] uppercase">Contractual SLA Penalty Risk:</span>
                  <div className="font-semibold text-red-400 mt-0.5">{selectedCustomer.directLossRisk}</div>
                </div>
                <div>
                  <span className="text-slate-400 font-mono text-[10px] uppercase">Failover Viability:</span>
                  <div className="font-semibold text-slate-200 mt-0.5">
                    {selectedCustomer.failoverAvailable ? 'Available (Secondary US-West Route)' : 'None (Single-Region Transit)'}
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter className="flex items-center justify-between sm:justify-between border-t border-slate-800 pt-3">
              <span className="text-[11px] text-slate-400 font-mono">
                Status: {selectedCustomer.responseApproved ? 'APPROVED & READY' : 'PENDING HUMAN APPROVAL'}
              </span>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setModalOpen(false)}
                  className="border-slate-700 text-slate-300"
                >
                  Close
                </Button>

                {!selectedCustomer.responseApproved && (
                  <Button
                    size="sm"
                    onClick={() => {
                      approveCustomerDraft(selectedCustomer.customerId);
                      setModalOpen(false);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium gap-1.5 shadow-md"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Approve Notification
                  </Button>
                )}
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Why This Customer Formula Audit Modal */}
      <CustomerWhyModal
        customer={whyModalCust}
        open={Boolean(whyModalCust)}
        onOpenChange={(open) => !open && setWhyModalCust(null)}
      />
    </div>
  );
};
