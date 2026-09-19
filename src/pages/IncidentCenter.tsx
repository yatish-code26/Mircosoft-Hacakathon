import React from 'react';
import { AppLayout } from '@/components/incidentiq/AppLayout';
import { IncidentStatusBanner } from '@/components/incidentiq/IncidentStatusBanner';
import { TelemetryStreamPanel } from '@/components/incidentiq/TelemetryStreamPanel';
import { LiveIncidentMap } from '@/components/incidentiq/LiveIncidentMap';
import { IncidentBriefingPanel } from '@/components/incidentiq/IncidentBriefingPanel';
import { CorrelationChainView } from '@/components/incidentiq/CorrelationChainView';
import { BlastRadiusView } from '@/components/incidentiq/BlastRadiusView';
import { WhatWeKnowSection } from '@/components/incidentiq/WhatWeKnowSection';
import { CustomerImpactMatrix } from '@/components/incidentiq/CustomerImpactMatrix';
import { CloudIntelligenceGraph } from '@/components/incidentiq/CloudIntelligenceGraph';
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
          {/* Question 1: What is happening? Top Banner */}
          <IncidentStatusBanner />

          {/* PRIMARY HERO: 3-Pillar Enterprise Command Center Deck */}
          <div id="section-telemetry" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left: Signal Telemetry Ingress */}
            <div className="lg:col-span-3">
              <TelemetryStreamPanel />
            </div>

            {/* Centerpiece Hero: Live Incident Map & Regional Topology */}
            <div className="lg:col-span-6">
              <LiveIncidentMap />
            </div>

            {/* Right: Compact Incident Intelligence Briefing */}
            <div className="lg:col-span-3">
              <IncidentBriefingPanel />
            </div>
          </div>

          {/* SECONDARY DECK: Cross-Signal Correlation & Blast Radius Topology */}
          {activeIncident && (
            <div id="section-correlation" className="space-y-6">
              <CorrelationChainView />
              <BlastRadiusView />
            </div>
          )}

          {/* Detailed Sensor Telemetry (What We Know) */}
          <WhatWeKnowSection />

          {/* Focused Qwen Reasoning & Forensic Timeline */}
          <div id="section-investigation" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <InvestigationPanel />
            <IncidentTimeline />
          </div>

          {/* TERTIARY DECK: Visual Customer Impact Matrix (Customer -> App -> Dependency -> Impact) */}
          <div id="section-customer-impact">
            <CustomerImpactMatrix />
          </div>

          {/* Cloud Intelligence Architecture Visualization */}
          <div id="section-cloud-intelligence">
            <CloudIntelligenceGraph />
          </div>

          {/* Action & Recovery Decision Workspace */}
          <div id="section-recovery">
            <RecommendedActionsPanel />
          </div>
        </div>
      </ErrorBoundary>
    </AppLayout>
  );
};

export default IncidentCenter;
