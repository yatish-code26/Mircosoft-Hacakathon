import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '@/components/incidentiq/AppLayout';
import { ErrorBoundary } from '@/components/incidentiq/ErrorBoundary';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { CustomerTier, CustomerImpactLevel } from '@/lib/incidentiq/types';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Users,
  Search,
  Filter,
  ExternalLink,
  ShieldAlert,
  Server,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

export const Customers: React.FC = () => {
  const { customerImpacts, activeIncident } = useIncidentIQ();
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState<string>('ALL');
  const [impactFilter, setImpactFilter] = useState<string>('ALL');

  const filteredCustomers = customerImpacts.filter((cust) => {
    const matchesSearch =
      cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cust.primaryService.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cust.affectedRegion.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTier = tierFilter === 'ALL' || cust.tier === tierFilter;
    const matchesImpact = impactFilter === 'ALL' || cust.impactLevel === impactFilter;

    return matchesSearch && matchesTier && matchesImpact;
  });

  return (
    <AppLayout>
      <ErrorBoundary fallbackTitle="Customer Directory encountered an issue.">
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Tenant SLA Directory
                </span>
                <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 text-[10px]">
                  {customerImpacts.length} Monitored Tenants
                </Badge>
              </div>
              <h1 className="text-xl font-bold text-white tracking-tight mt-0.5 flex items-center gap-2">
                <Users className="w-6 h-6 text-cyan-400" />
                Customer Impact & SLA Prioritization Directory
              </h1>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                IncidentIQ dynamically assesses client severity from contract SLAs, financial exposure risk, and real-time dependency status — eliminating arbitrary customer priority assignments.
              </p>
            </div>

            {/* Quick stats pills */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-2 text-xs text-center min-w-[90px]">
                <div className="text-slate-400 text-[10px] uppercase font-mono">Critical SLA</div>
                <div className="font-bold text-red-400 font-mono text-base">
                  {customerImpacts.filter((c) => c.impactLevel === 'CRITICAL').length}
                </div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-2 text-xs text-center min-w-[90px]">
                <div className="text-slate-400 text-[10px] uppercase font-mono">High SLA</div>
                <div className="font-bold text-amber-400 font-mono text-base">
                  {customerImpacts.filter((c) => c.impactLevel === 'HIGH').length}
                </div>
              </div>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                placeholder="Search tenant name, service, or region..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 bg-slate-950 border-slate-800 text-xs text-slate-100 placeholder:text-slate-500 h-9"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <span>Tier:</span>
              </div>
              <select
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500"
              >
                <option value="ALL">All Tiers</option>
                <option value="Enterprise">Enterprise</option>
                <option value="Growth">Growth</option>
                <option value="Standard">Standard</option>
              </select>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 ml-2">
                <span>Impact:</span>
              </div>
              <select
                value={impactFilter}
                onChange={(e) => setImpactFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500"
              >
                <option value="ALL">All Impact Levels</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MODERATE">Moderate</option>
                <option value="LOW">Low</option>
              </select>
            </div>
          </div>

          {/* Customer Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCustomers.map((cust) => (
              <div
                key={cust.customerId}
                className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all shadow-md group"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                        {cust.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400 font-mono">
                        <span>{cust.tier} Tier</span> &bull; <span>{cust.slaTier}</span>
                      </div>
                    </div>

                    <Badge
                      className={`text-[10px] font-mono ${
                        cust.impactLevel === 'CRITICAL'
                          ? 'bg-red-500/20 text-red-400 border-red-500/40'
                          : cust.impactLevel === 'HIGH'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : cust.impactLevel === 'MODERATE'
                          ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      {cust.impactLevel}
                    </Badge>
                  </div>

                  <div className="bg-slate-950/60 rounded-lg p-3 border border-slate-800/80 space-y-1 text-xs">
                    <div className="text-slate-300">
                      <span className="text-slate-400 font-mono text-[10px] uppercase font-semibold">Active Status: </span>
                      {cust.activeDegradation}
                    </div>
                    <div className="pt-1 text-[11px] text-slate-400">
                      <span className="text-cyan-400 font-mono text-[10px] uppercase font-semibold">Why Prioritized: </span>
                      {cust.prioritizationReason}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-400">
                    <div>
                      <span className="text-[10px] uppercase">Service: </span>
                      <span className="text-slate-200">{cust.primaryService}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase">Region: </span>
                      <span className="text-slate-200">{cust.affectedRegion}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase">Priority Score: </span>
                      <span className="text-white font-bold">{cust.calculatedPriorityScore}/100</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase">Direct Risk: </span>
                      <span className="text-red-400 font-semibold">{cust.directLossRisk}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400">
                    Failover: {cust.failoverAvailable ? 'Available' : 'Unavailable'}
                  </span>
                  <Button asChild size="sm" variant="outline" className="h-7 text-xs border-slate-700 hover:bg-slate-800 text-cyan-300">
                    <Link to={`/customers/${cust.customerId}`}>
                      Drill Down
                      <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ErrorBoundary>
    </AppLayout>
  );
};

export default Customers;
