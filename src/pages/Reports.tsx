import React, { useState } from 'react';
import { AppLayout } from '@/components/incidentiq/AppLayout';
import { ErrorBoundary } from '@/components/incidentiq/ErrorBoundary';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  FileBarChart,
  Download,
  Search,
  Filter,
  ShieldCheck,
  Clock,
  Activity,
  CheckCircle2,
  Calendar,
  Layers,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export const Reports: React.FC = () => {
  const { auditLogs, activeIncident, customerImpacts } = useIncidentIQ();
  const [searchTerm, setSearchTerm] = useState('');
  const [entityFilter, setEntityFilter] = useState('ALL');

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.actor.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesEntity = entityFilter === 'ALL' || log.entityType === entityFilter;

    return matchesSearch && matchesEntity;
  });

  const exportAuditCSV = () => {
    const headers = ['Timestamp', 'Actor', 'Action', 'Entity Type', 'Details', 'State Before', 'State After'];
    const rows = filteredLogs.map((l) => [
      `"${l.timestamp}"`,
      `"${l.actor}"`,
      `"${l.action}"`,
      `"${l.entityType}"`,
      `"${l.details.replace(/"/g, '""')}"`,
      `"${l.stateBefore || ''}"`,
      `"${l.stateAfter || ''}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `incidentiq_audit_log_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const regionalData = [
    { name: 'Southeast Asia (ap-southeast-1)', value: activeIncident ? 85 : 5, fill: '#EF4444' },
    { name: 'US East (us-east-1)', value: 5, fill: '#38BDF8' },
    { name: 'EU Central (eu-central-1)', value: 5, fill: '#818CF8' },
    { name: 'US West (us-west-2)', value: 5, fill: '#34D399' },
  ];

  const resolutionTimeData = [
    { name: 'Anomaly Detection', time: 1.2, unit: 'min' },
    { name: 'Cross-Signal Correlation', time: 2.5, unit: 'min' },
    { name: 'Impact Assessment', time: 0.8, unit: 'min' },
    { name: 'Dossier Assembly', time: 0.5, unit: 'min' },
    { name: 'Human Review & Approval', time: 4.0, unit: 'min' },
  ];

  return (
    <AppLayout>
      <ErrorBoundary fallbackTitle="Reports & Audit view encountered an issue.">
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Forensics & Compliance
                </span>
                <Badge variant="outline" className="border-cyan-500/40 text-cyan-300 text-[10px]">
                  Append-Only Immutable Ledger
                </Badge>
              </div>
              <h1 className="text-xl font-bold text-white tracking-tight mt-0.5 flex items-center gap-2">
                <FileBarChart className="w-6 h-6 text-cyan-400" />
                Operational Incident Reports & Audit History
              </h1>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                Inspect end-to-end incident lifecycle records, verified human approvals, and operational MTTR analytics.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <Button
                onClick={exportAuditCSV}
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs gap-1.5 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                Export Audit Log (CSV)
              </Button>
            </div>
          </div>

          {/* Operational Metrics Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Resolution Lifecycle MTTR */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 shadow-md lg:col-span-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  IncidentIQ MTTR & Triage Velocity (Minutes)
                </h3>
                <span className="text-[10px] font-mono text-emerald-400">Total Triage: ~9.0 mins</span>
              </div>

              <div className="h-56 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart data={resolutionTimeData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                    <XAxis type="number" stroke="#64748B" fontSize={11} tickLine={false} />
                    <YAxis type="category" dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} width={150} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '6px', fontSize: '11px', color: '#FFF' }}
                      formatter={(val: unknown) => [`${String(val)} minutes`, 'Elapsed Time']}
                    />
                    <Bar dataKey="time" fill="#06B6D4" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Regional Incident Localization Pie */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 shadow-md">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  Regional Localization
                </h3>
                <span className="text-[10px] font-mono text-slate-400">ap-southeast-1</span>
              </div>

              <div className="h-56 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <PieChart>
                    <Pie
                      data={regionalData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {regionalData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '6px', fontSize: '11px', color: '#FFF' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="text-[11px] text-slate-400 text-center font-mono">
                {activeIncident ? '85% anomaly concentration in Southeast Asia' : 'Normal global traffic distribution'}
              </div>
            </div>
          </div>

          {/* Audit Trail Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  Audited Operational Events & Human Approvals
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Every state transition, recommendation sign-off, and simulation action is recorded with verified actor provenance.
                </p>
              </div>

              <Badge variant="outline" className="border-slate-700 text-slate-300 text-xs font-mono self-start sm:self-auto">
                {filteredLogs.length} Events
              </Badge>
            </div>

            {/* Filter controls */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  placeholder="Search audit actions, actors, or details..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 bg-slate-950 border-slate-800 text-xs text-slate-100 h-9"
                />
              </div>

              <select
                value={entityFilter}
                onChange={(e) => setEntityFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-slate-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 w-full sm:w-auto"
              >
                <option value="ALL">All Entity Types</option>
                <option value="INCIDENT">Incident</option>
                <option value="SIGNAL">Signal</option>
                <option value="INVESTIGATION">Investigation</option>
                <option value="RECOMMENDATION">Recommendation</option>
                <option value="ESCALATION">Escalation</option>
                <option value="DEMO">Demo Controls</option>
                <option value="AUTH">Authentication</option>
              </select>
            </div>

            {/* Audit Log Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-200 border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-mono text-[10px] bg-slate-950/40">
                    <th className="py-2 px-3">Timestamp</th>
                    <th className="py-2 px-3">Actor</th>
                    <th className="py-2 px-3">Action</th>
                    <th className="py-2 px-3">Category</th>
                    <th className="py-2 px-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-2.5 px-3 font-mono text-[11px] text-cyan-400 whitespace-nowrap">
                        {log.timestamp}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-slate-200 whitespace-nowrap">
                        {log.actor}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <Badge variant="outline" className="text-[10px] font-mono border-slate-700 text-slate-300">
                          {log.action}
                        </Badge>
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span className="text-[10px] font-mono text-slate-400 uppercase">
                          {log.entityType}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-300 text-[11px] max-w-lg">
                        {log.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </ErrorBoundary>
    </AppLayout>
  );
};

export default Reports;
