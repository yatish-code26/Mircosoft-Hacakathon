import React from 'react';
import { AppLayout } from '@/components/incidentiq/AppLayout';
import { IncidentStatusBanner } from '@/components/incidentiq/IncidentStatusBanner';
import { WhatWeKnowSection } from '@/components/incidentiq/WhatWeKnowSection';
import { CustomerImpactTable } from '@/components/incidentiq/CustomerImpactTable';
import { RecommendedActionsPanel } from '@/components/incidentiq/RecommendedActionsPanel';
import { InvestigationPanel } from '@/components/incidentiq/InvestigationPanel';
import { IncidentTimeline } from '@/components/incidentiq/IncidentTimeline';
import { ErrorBoundary } from '@/components/incidentiq/ErrorBoundary';

export const IncidentCenter: React.FC = () => {
  return (
    <AppLayout>
      <ErrorBoundary fallbackTitle="Incident Center encountered an error loading operational sections.">
        <div className="space-y-6">
          {/* Question 1: What is happening? */}
          <IncidentStatusBanner />

          {/* Question 2: What do we know? (Observed Signals) */}
          <WhatWeKnowSection />

          {/* Middle 2-Column: Qwen AI Reasoning & Forensic Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <InvestigationPanel />
            <IncidentTimeline />
          </div>

          {/* Question 3: Who is affected? (Customer Impact Table) */}
          <CustomerImpactTable />

          {/* Question 4: What should I do next? (Recommended Actions Panel) */}
          <RecommendedActionsPanel />
        </div>
      </ErrorBoundary>
    </AppLayout>
  );
};

export default IncidentCenter;
