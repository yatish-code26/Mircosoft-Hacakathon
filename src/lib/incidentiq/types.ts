export type SignalType =
  | 'latency'
  | 'error_rate'
  | 'auth_failures'
  | 'service_health'
  | 'customer_reports';

export interface SignalDataPoint {
  timestamp: string;
  value: number;
  unit: string;
  isAnomaly?: boolean;
}

export interface OperationalSignal {
  id: string;
  type: SignalType;
  name: string;
  currentValue: number;
  baselineValue: number;
  unit: string;
  status: 'NORMAL' | 'ELEVATED' | 'CRITICAL';
  isObserved: true;
  region: string;
  service: string;
  recentHistory: SignalDataPoint[];
  observedEvidenceText: string;
}

export type IncidentSeverity = 'P1 - Critical' | 'P2 - High' | 'P3 - Moderate';
export type IncidentStatus = 'INVESTIGATING' | 'IDENTIFIED' | 'MONITORING' | 'RESOLVED';

export interface Incident {
  id: string;
  title: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  region: string;
  affectedServices: string[];
  startedAt: string;
  detectedAt: string;
  correlationReason: string;
  observedSignals: string[];
  evidenceCount: number;
}

export type CustomerTier = 'Enterprise' | 'Growth' | 'Standard';
export type CustomerSLATier = '99.99% Tier-1' | '99.95% Tier-2' | '99.9% Standard';
export type CustomerImpactLevel = 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW';

export interface CustomerImpact {
  customerId: string;
  name: string;
  tier: CustomerTier;
  slaTier: CustomerSLATier;
  primaryService: string;
  affectedRegion: string;
  impactLevel: CustomerImpactLevel;
  activeDegradation: string;
  calculatedPriorityScore: number;
  prioritizationReason: string;
  failoverAvailable: boolean;
  directLossRisk: string;
  supportTicketCount: number;
  draftResponsePrepared: boolean;
  responseApproved: boolean;
  customerDraftResponse?: string;
  applicationName?: string;
  scoreBreakdown?: CustomerScoreBreakdown;
}

export type QwenReasoningState = 'READY' | 'RUNNING' | 'COMPLETED' | 'UNAVAILABLE' | 'FAILED';

export interface InvestigationHypothesis {
  id: string;
  rank: number;
  title: string;
  summary: string;
  confidenceEstimate: number;
  supportingEvidence: string[];
  contradictingEvidence: string[];
  missingEvidence: string[];
  unknowns: string[];
  isConfirmedRootCause: false;
}

export interface Investigation {
  incidentId: string;
  state: QwenReasoningState;
  modelName: 'Qwen 3.8 Max Preview';
  startedAt?: string;
  completedAt?: string;
  hypotheses: InvestigationHypothesis[];
  supportingEvidenceSummary: string[];
  contradictingEvidenceSummary: string[];
  missingEvidenceSummary: string[];
  unknowns: string[];
  disclaimer: string;
  runtimeConfigured: boolean;
  rawErrorMessage?: string;
}

export interface CustomerScoreBreakdown {
  slaTier: CustomerSLATier;
  slaWeight: number;
  slaReason: string;
  financialRiskWeight: number;
  financialRiskReason: string;
  failoverPenalty: number;
  failoverReason: string;
  activeDegradationWeight: number;
  activeDegradationReason: string;
  totalCalculatedScore: number;
  formulaString: string;
}

export interface CorrelationFactor {
  id: string;
  factor: 'Temporal Alignment' | 'Regional Alignment' | 'Service Dependency' | 'Customer Symptom Alignment';
  verified: boolean;
  summary: string;
  detail: string;
  evidenceReference: string;
}

export interface CorrelationChainStep {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  signalName: string;
  service: string;
  region: string;
  observedValue: string;
  baseline: string;
  deviation: string;
  evidenceSource: string;
  timestamp: string;
}

export interface BlastRadiusNode {
  id: string;
  type: 'INCIDENT' | 'REGION' | 'SERVICE' | 'DEPENDENCY' | 'CUSTOMER';
  name: string;
  status: 'CRITICAL' | 'DEGRADED' | 'HEALTHY' | 'ISOLATED';
  metric?: string;
  details: string;
  sla?: string;
  risk?: string;
  parentId?: string;
  children?: string[];
}

export interface UnknownFact {
  id: string;
  category: string;
  title: string;
  detail: string;
  riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  verificationAction: string;
}

export type RecoveryActionCategory = 'VERIFY' | 'WORKAROUND' | 'NOTIFY' | 'ESCALATE' | 'MONITOR';
export type RecoveryActionStatus = 'RECOMMENDATION' | 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED';

export interface RecoveryRecommendation {
  id: string;
  category: RecoveryActionCategory;
  title: string;
  description: string;
  reasoning: string;
  runbookRef: string;
  status: RecoveryActionStatus;
  requiresApproval: boolean;
  actionLabel: string;
  expectedEffect?: string;
  riskLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
  evidenceCitations?: string[];
  approvedBy?: string;
  approvedAt?: string;
}

export interface EngineeringEscalationPackage {
  id: string;
  incidentId: string;
  targetTeam: string;
  summary: string;
  symptoms: string[];
  hypotheses: string[];
  recommendedMitigation: string;
  status: 'DRAFT' | 'APPROVED' | 'REJECTED';
  preparedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  category: 'SIGNAL' | 'CORRELATION' | 'INCIDENT' | 'INVESTIGATION' | 'APPROVAL' | 'ACTION';
  badge?: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  entityType: 'SIGNAL' | 'INCIDENT' | 'INVESTIGATION' | 'RECOMMENDATION' | 'ESCALATION' | 'DEMO' | 'AUTH';
  details: string;
  stateBefore?: string;
  stateAfter?: string;
}

export interface CustomerSupportRequest {
  id: string;
  customerId: string;
  customerName: string;
  applicationName: string;
  problemDescription: string;
  businessImpact: 'Critical' | 'High' | 'Moderate' | 'Low';
  startedAt: string;
  status: 'SUBMITTED' | 'ANALYZING' | 'CORRELATED' | 'STANDALONE' | 'RESOLVED';
  correlatedIncidentId?: string;
  correlatedIncidentTitle?: string;
  affectedRegion?: string;
  affectedService?: string;
  customerConsequence?: string;
  recoveryGuidance?: string;
  submittedAt: string;
  correlationConfidence?: string;
}

export type SimulationStatus = 'IDLE' | 'RUNNING' | 'PAUSED' | 'COMPLETED';
export type SimulationPhase = 0 | 1 | 2 | 3 | 4 | 5;
export type WorkflowStep = 'DETECT' | 'CORRELATE' | 'INVESTIGATE' | 'ASSESS' | 'RECOVER' | 'ESCALATE' | 'APPROVAL';

