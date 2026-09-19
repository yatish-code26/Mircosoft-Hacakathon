import React from 'react';
import { AppLayout } from '@/components/incidentiq/AppLayout';
import { IncidentStatusBanner } from '@/components/incidentiq/IncidentStatusBanner';
import { WhatWeKnowSection } from '@/components/incidentiq/WhatWeKnowSection';
import { CorrelationChainView } from '@/components/incidentiq/CorrelationChainView';
import { BlastRadiusView } from '@/components/incidentiq/BlastRadiusView';
import { CustomerImpactTable } from '@/components/incidentiq/CustomerImpactTable';
import { RecommendedActionsPanel } from '@/components/incidentiq/RecommendedActionsPanel';
import { InvestigationPanel } from '@/components/incidentiq/InvestigationPanel';
import { IncidentTimeline } from '@/components/incidentiq/IncidentTimeline';
import { ErrorBoundary } from '@/components/incidentiq/ErrorBoundary';
import { useIncidentIQ } from '@/lib/incidentiq/store';

export const IncidentCenter: React.FC = () => {
  const { activeIncident } = useIncidentIQ();

  return (
    <AppLayout>
      <ErrorBoundary fallbackTitle="Incident Center encountered an error loading operational sections.">
        <div className="space-y-6">
          {/* Question 1: What is happening? */}
          <IncidentStatusBanner />

          {/* Question 2: What do we know? (Observed Signals) */}
          <WhatWeKnowSection />

          {/* Correlation Chain (Why Should I Trust This System?) */}
          {activeIncident && <CorrelationChainView />}

          {/* Blast Radius View */}
          {activeIncident && <BlastRadiusView />}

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
