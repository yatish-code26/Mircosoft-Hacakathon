import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  OperationalSignal,
  Incident,
  CustomerImpact,
  Investigation,
  RecoveryRecommendation,
  EngineeringEscalationPackage,
  TimelineEvent,
  AuditEvent,
  SimulationStatus,
  WorkflowStep,
  CorrelationFactor,
  CorrelationChainStep,
  BlastRadiusNode,
  UnknownFact,
  CustomerSupportRequest,
} from './types';
import {
  INITIAL_SIGNALS,
  SIMULATION_SIGNALS_DEGRADED,
  INITIAL_CUSTOMERS,
  DEGRADED_CUSTOMERS,
  SIMULATED_ACTIVE_INCIDENT,
  INITIAL_TIMELINE_EVENTS,
  SIMULATION_TIMELINE_EVENTS,
  INITIAL_RECOVERY_RECOMMENDATIONS,
  INITIAL_ESCALATION_PACKAGE,
  INITIAL_AUDIT_LOGS,
  CORRELATION_FACTORS,
  CORRELATION_CHAIN_STEPS,
  BLAST_RADIUS_NODES,
  SYSTEM_UNKNOWNS,
  INITIAL_SUPPORT_REQUESTS,
} from './seed-data';
import { qwenProvider } from './qwen-provider';

export interface UserSession {
  email: string;
  name: string;
  role: string;
  workspaceId: string;
  workspaceName: string;
  isAuthenticated: boolean;
}

export interface IncidentIQContextType {
  // Auth & Workspace
  session: UserSession;
  login: (email: string) => void;
  signup: (email: string, name: string) => void;
  logout: () => void;
  switchWorkspace: (workspaceId: string) => void;

  // Operational State
  signals: OperationalSignal[];
  activeIncident: Incident | null;
  customerImpacts: CustomerImpact[];
  investigation: Investigation;
  recoveryRecommendations: RecoveryRecommendation[];
  escalationPackage: EngineeringEscalationPackage | null;
  timelineEvents: TimelineEvent[];
  auditLogs: AuditEvent[];

  // Deep Architecture Datasets
  correlationFactors: CorrelationFactor[];
  correlationChain: CorrelationChainStep[];
  blastRadiusNodes: BlastRadiusNode[];
  systemUnknowns: UnknownFact[];

  // Customer Portal & Support Intake
  supportRequests: CustomerSupportRequest[];
  activeCustomerId: string;
  activeCustomer: CustomerImpact;
  setActiveCustomerId: (id: string) => void;
  submitSupportRequest: (data: {
    customerId: string;
    customerName: string;
    applicationName: string;
    problemDescription: string;
    businessImpact: 'Critical' | 'High' | 'Moderate' | 'Low';
    startedAt: string;
  }) => Promise<CustomerSupportRequest>;

  // Workflow & Pipeline
  workflowStep: WorkflowStep;
  setWorkflowStep: (step: WorkflowStep) => void;

  // Simulation controls
  simulationStatus: SimulationStatus;
  simulationStep: number;
  startSimulation: () => void;
  pauseSimulation: () => void;
  resumeSimulation: () => void;
  resetDemo: () => void;
  activateDemoIncident: () => void;

  // Human in the Loop actions
  approveRecommendation: (id: string) => void;
  rejectRecommendation: (id: string) => void;
  approveEscalationPackage: () => void;
  approveCustomerDraft: (customerId: string) => void;
  runQwenInvestigation: () => Promise<void>;
}

const STORAGE_KEY = 'incidentiq_demo_state_v3';

function loadStoredState() {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    }
  } catch (e) {
    // ignore
  }
  return null;
}

const IncidentIQContext = createContext<IncidentIQContextType | undefined>(undefined);

export const IncidentIQProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const stored = useMemo(() => loadStoredState(), []);

  // Session state
  const [session, setSession] = useState<UserSession>(() => {
    return {
      email: 'commander@incidentiq.internal',
      name: 'Incident Commander',
      role: 'Staff Incident Lead',
      workspaceId: 'ws-asia-prod',
      workspaceName: 'Microsoft Hackathon Command Workspace (Asia)',
      isAuthenticated: true,
    };
  });

  // Data state
  const [signals, setSignals] = useState<OperationalSignal[]>(() => stored?.signals || INITIAL_SIGNALS);
  const [activeIncident, setActiveIncident] = useState<Incident | null>(() =>
    stored && stored.activeIncident !== undefined ? stored.activeIncident : null
  );
  const [customerImpacts, setCustomerImpacts] = useState<CustomerImpact[]>(
    () => stored?.customerImpacts || INITIAL_CUSTOMERS
  );
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(
    () => stored?.timelineEvents || INITIAL_TIMELINE_EVENTS
  );
  const [recoveryRecommendations, setRecoveryRecommendations] = useState<RecoveryRecommendation[]>(
    () => stored?.recoveryRecommendations || INITIAL_RECOVERY_RECOMMENDATIONS
  );
  const [escalationPackage, setEscalationPackage] = useState<EngineeringEscalationPackage | null>(
    () => (stored && stored.escalationPackage !== undefined ? stored.escalationPackage : INITIAL_ESCALATION_PACKAGE)
  );
  const [auditLogs, setAuditLogs] = useState<AuditEvent[]>(() => stored?.auditLogs || INITIAL_AUDIT_LOGS);

  // Customer Portal & Support Intake State
  const [supportRequests, setSupportRequests] = useState<CustomerSupportRequest[]>(
    () => stored?.supportRequests || INITIAL_SUPPORT_REQUESTS
  );
  const [activeCustomerId, setActiveCustomerId] = useState<string>(
    () => stored?.activeCustomerId || 'cust-apex'
  );

  // Investigation state
  const [investigation, setInvestigation] = useState<Investigation>({
    incidentId: '',
    state: qwenProvider.isConfigured() ? 'READY' : 'UNAVAILABLE',
    modelName: 'Qwen 3.8 Max Preview',
    hypotheses: [],
    supportingEvidenceSummary: [],
    contradictingEvidenceSummary: [],
    missingEvidenceSummary: [],
    unknowns: [],
    disclaimer:
      'Qwen 3.8 Max Preview is ready to investigate operational evidence upon incident correlation.',
    runtimeConfigured: qwenProvider.isConfigured(),
  });

  // Deep architecture datasets (persisted reference models)
  const [correlationFactors] = useState<CorrelationFactor[]>(CORRELATION_FACTORS);
  const [correlationChain] = useState<CorrelationChainStep[]>(CORRELATION_CHAIN_STEPS);
  const [blastRadiusNodes] = useState<BlastRadiusNode[]>(BLAST_RADIUS_NODES);
  const [systemUnknowns] = useState<UnknownFact[]>(SYSTEM_UNKNOWNS);

  // Workflow & Pipeline state
  const [workflowStep, setWorkflowStep] = useState<WorkflowStep>(() => stored?.workflowStep || 'DETECT');

  // Simulation state
  const [simulationStatus, setSimulationStatus] = useState<SimulationStatus>(
    () => stored?.simulationStatus || 'IDLE'
  );
  const [simulationStep, setSimulationStep] = useState<number>(() => stored?.simulationStep || 0);

  // Sync state to sessionStorage for seamless cross-page persistence
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        const snapshot = {
          signals,
          activeIncident,
          customerImpacts,
          timelineEvents,
          recoveryRecommendations,
          escalationPackage,
          auditLogs,
          supportRequests,
          activeCustomerId,
          workflowStep,
          simulationStatus,
          simulationStep,
        };
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      }
    } catch (e) {
      // ignore
    }
  }, [
    signals,
    activeIncident,
    customerImpacts,
    timelineEvents,
    recoveryRecommendations,
    escalationPackage,
    auditLogs,
    supportRequests,
    activeCustomerId,
    workflowStep,
    simulationStatus,
    simulationStep,
  ]);

  // Append audit event helper
  const recordAudit = useCallback(
    (action: string, entityType: AuditEvent['entityType'], details: string, stateBefore?: string, stateAfter?: string) => {
      const newEvent: AuditEvent = {
        id: `aud-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
        actor: session.name,
        action,
        entityType,
        details,
        stateBefore,
        stateAfter,
      };
      setAuditLogs((prev) => [newEvent, ...prev]);
    },
    [session.name]
  );

  // Start / Progress Simulation (Phase 1: Signal Anomaly)
  const startSimulation = useCallback(() => {
    if (simulationStatus === 'RUNNING') return;
    setSimulationStatus('RUNNING');
    setSimulationStep(1);
    setWorkflowStep('DETECT');

    // Ingest latency anomaly immediately for Phase 1
    setSignals((prev) =>
      prev.map((s) => {
        if (s.id === 'sig-latency') {
          return {
            ...SIMULATION_SIGNALS_DEGRADED[0],
            currentValue: 185,
            status: 'ELEVATED',
            observedEvidenceText: 'P99 edge ingress latency in ap-southeast-1 rose from 40ms baseline to 185ms (340% elevation).',
          };
        }
        return s;
      })
    );
    setTimelineEvents((prev) => [SIMULATION_TIMELINE_EVENTS[0], ...prev]);

    recordAudit(
      'PHASE_1_SIGNAL_ANOMALY',
      'SIGNAL',
      'Demo Phase 1: P99 Edge Latency anomaly detected (185ms). Workflow entered DETECT stage.'
    );
  }, [simulationStatus, recordAudit]);

  const pauseSimulation = useCallback(() => {
    setSimulationStatus('PAUSED');
    recordAudit('SIMULATION_PAUSED', 'DEMO', `Simulation paused at step ${simulationStep}.`);
  }, [simulationStep, recordAudit]);

  const resumeSimulation = useCallback(() => {
    setSimulationStatus('RUNNING');
    recordAudit('SIMULATION_RESUMED', 'DEMO', `Simulation resumed at step ${simulationStep}.`);
  }, [simulationStep, recordAudit]);

  // Activate standard hackathon incident directly (ensures no blank investigation screen)
  const activateDemoIncident = useCallback(() => {
    setSignals(SIMULATION_SIGNALS_DEGRADED);
    setActiveIncident(SIMULATED_ACTIVE_INCIDENT);
    setCustomerImpacts(DEGRADED_CUSTOMERS);
    setSimulationStatus('COMPLETED');
    setSimulationStep(5);
    setWorkflowStep('INVESTIGATE');
    setTimelineEvents((prev) => [
      SIMULATION_TIMELINE_EVENTS[4],
      SIMULATION_TIMELINE_EVENTS[3],
      SIMULATION_TIMELINE_EVENTS[2],
      SIMULATION_TIMELINE_EVENTS[1],
      SIMULATION_TIMELINE_EVENTS[0],
      ...prev,
    ]);

    recordAudit(
      'DEMO_INCIDENT_ACTIVATED',
      'INCIDENT',
      'Incident INC-SEA-8841 activated into investigation workspace with full telemetry evidence snapshot.'
    );
  }, [recordAudit]);

  // Reset Demo to pristine baseline (Phase 0: System Nominal)
  const resetDemo = useCallback(() => {
    setSignals(INITIAL_SIGNALS);
    setActiveIncident(null);
    setCustomerImpacts(INITIAL_CUSTOMERS);
    setTimelineEvents(INITIAL_TIMELINE_EVENTS);
    setRecoveryRecommendations(INITIAL_RECOVERY_RECOMMENDATIONS);
    setEscalationPackage(INITIAL_ESCALATION_PACKAGE);
    setSimulationStatus('IDLE');
    setSimulationStep(0);
    setWorkflowStep('DETECT');
    setInvestigation({
      incidentId: '',
      state: qwenProvider.isConfigured() ? 'READY' : 'UNAVAILABLE',
      modelName: 'Qwen 3.8 Max Preview',
      hypotheses: [],
      supportingEvidenceSummary: [],
      contradictingEvidenceSummary: [],
      missingEvidenceSummary: [],
      unknowns: [],
      disclaimer: 'Qwen 3.8 Max Preview ready for incident investigation.',
      runtimeConfigured: qwenProvider.isConfigured(),
    });
    setSupportRequests(INITIAL_SUPPORT_REQUESTS);
    setActiveCustomerId('cust-apex');

    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      // ignore
    }

    recordAudit(
      'DEMO_RESET',
      'DEMO',
      'Phase 0: Workspace restored to clean baseline. All systems nominal.'
    );
  }, [recordAudit]);

  // Derived active customer tenant
  const activeCustomer = useMemo(() => {
    return customerImpacts.find((c) => c.customerId === activeCustomerId) || customerImpacts[0];
  }, [customerImpacts, activeCustomerId]);

  // Customer Support Submission with live triage correlation
  const submitSupportRequest = useCallback(
    async (data: {
      customerId: string;
      customerName: string;
      applicationName: string;
      problemDescription: string;
      businessImpact: 'Critical' | 'High' | 'Moderate' | 'Low';
      startedAt: string;
    }): Promise<CustomerSupportRequest> => {
      const isCorrelated = true; // In the demo scenario, customer problem connects to active edge degradation
      const nowTime = new Date().toISOString().substring(11, 19) + ' UTC';
      const matchedCust = customerImpacts.find((c) => c.customerId === data.customerId);

      const newRequest: CustomerSupportRequest = {
        id: `req-${Date.now()}`,
        customerId: data.customerId,
        customerName: data.customerName,
        applicationName: data.applicationName,
        problemDescription: data.problemDescription,
        businessImpact: data.businessImpact,
        startedAt: data.startedAt || nowTime,
        status: isCorrelated ? 'CORRELATED' : 'SUBMITTED',
        correlatedIncidentId: isCorrelated ? 'INC-SEA-8841' : undefined,
        correlatedIncidentTitle: isCorrelated
          ? 'Regional API Degradation — Southeast Asia Edge Ingress'
          : undefined,
        affectedRegion: isCorrelated ? 'ap-southeast-1 (Singapore)' : undefined,
        affectedService: isCorrelated
          ? matchedCust?.primaryService || 'API Gateway → Auth Service → Payment Router'
          : undefined,
        customerConsequence: isCorrelated
          ? (matchedCust?.activeDegradation || 'Elevated P99 timeout rate (+340% latency). Secondary failover required.')
          : undefined,
        recoveryGuidance: isCorrelated
          ? 'Execute Envoy traffic shedding or reroute non-essential traffic to Hong Kong edge cluster.'
          : undefined,
        submittedAt: nowTime,
        correlationConfidence: isCorrelated ? '98% Multi-Signal Match' : undefined,
      };

      // Prepend to support requests
      setSupportRequests((prev) => [newRequest, ...prev]);

      // Update customer ticket count
      setCustomerImpacts((prev) =>
        prev.map((c) =>
          c.customerId === data.customerId
            ? { ...c, supportTicketCount: (c.supportTicketCount || 0) + 1 }
            : c
        )
      );

      // Record audit
      recordAudit(
        'SUPPORT_REQUEST_CORRELATED',
        'INCIDENT',
        `Support ticket ${newRequest.id} from ${data.customerName} correlated to INC-SEA-8841 (98% confidence). Impact: ${data.businessImpact}.`
      );

      // Append to timeline
      setTimelineEvents((prev) => [
        {
          id: `evt-ticket-${Date.now()}`,
          timestamp: nowTime,
          title: `Customer Ticket Correlated: ${data.customerName}`,
          description: `Customer reported: "${data.problemDescription.substring(0, 60)}...". Correlated with ap-southeast-1 edge ingress cluster.`,
          category: 'CORRELATION',
          badge: 'CUSTOMER TICKET',
        },
        ...prev,
      ]);

      return newRequest;
    },
    [customerImpacts, recordAudit]
  );

  // Run Qwen investigation
  const runQwenInvestigation = useCallback(async () => {
    const targetIncident = activeIncident || SIMULATED_ACTIVE_INCIDENT;

    setInvestigation((prev) => ({
      ...prev,
      incidentId: targetIncident.id,
      state: 'RUNNING',
      startedAt: new Date().toISOString(),
    }));

    recordAudit(
      'INVESTIGATION_DISPATCHED',
      'INVESTIGATION',
      `Evidence snapshot dispatched to Qwen 3.8 Max Preview runtime provider for incident ${targetIncident.id}.`
    );

    const result = await qwenProvider.runInvestigation(targetIncident, signals);
    setInvestigation(result);

    recordAudit(
      'INVESTIGATION_COMPLETED',
      'INVESTIGATION',
      `Qwen investigation finished with state: ${result.state}. Provider runtimeConfigured=${result.runtimeConfigured}.`
    );
  }, [activeIncident, signals, recordAudit]);

  // Progressive 5-phase simulation timer effect
  useEffect(() => {
    if (simulationStatus !== 'RUNNING') return;

    const timer = setTimeout(() => {
      setSimulationStep((currentStep) => {
        const nextStep = currentStep + 1;

        if (nextStep === 2) {
          // Phase 2: Multi-Signal Convergence (504 errors surge)
          setWorkflowStep('CORRELATE');
          setSignals((prev) =>
            prev.map((s) => {
              if (s.id === 'sig-latency') return SIMULATION_SIGNALS_DEGRADED[0];
              if (s.id === 'sig-errors') return SIMULATION_SIGNALS_DEGRADED[1];
              return s;
            })
          );
          setTimelineEvents((prev) => [SIMULATION_TIMELINE_EVENTS[1], ...prev]);
          recordAudit(
            'PHASE_2_MULTI_SIGNAL',
            'SIGNAL',
            'Demo Phase 2: HTTP 504 Gateway Timeouts surged to 8.42%. System entered CORRELATE stage.'
          );
        } else if (nextStep === 3) {
          // Phase 3: Dependency Degradation (Auth failures escalate)
          setWorkflowStep('CORRELATE');
          setSignals((prev) =>
            prev.map((s) => {
              if (s.id === 'sig-auth') return SIMULATION_SIGNALS_DEGRADED[2];
              return s;
            })
          );
          setTimelineEvents((prev) => [SIMULATION_TIMELINE_EVENTS[2], ...prev]);
          recordAudit(
            'PHASE_3_DEPENDENCY_DEGRADATION',
            'SIGNAL',
            'Demo Phase 3: Auth token validation failures surged to 184/min from upstream gateway socket timeouts.'
          );
        } else if (nextStep === 4) {
          // Phase 4: Customer Symptoms (Tenant tickets arrive)
          setWorkflowStep('CORRELATE');
          setSignals((prev) =>
            prev.map((s) => {
              if (s.id === 'sig-reports') return SIMULATION_SIGNALS_DEGRADED[4];
              return s;
            })
          );
          setTimelineEvents((prev) => [SIMULATION_TIMELINE_EVENTS[3], ...prev]);
          recordAudit(
            'PHASE_4_CUSTOMER_SYMPTOMS',
            'SIGNAL',
            'Demo Phase 4: 19 customer incident tickets logged citing checkout stalls in ap-southeast-1.'
          );
        } else if (nextStep === 5) {
          // Phase 5: Multi-Signal Correlation confirmed & Incident Declared
          setWorkflowStep('INVESTIGATE');
          setSignals(SIMULATION_SIGNALS_DEGRADED);
          setActiveIncident(SIMULATED_ACTIVE_INCIDENT);
          setCustomerImpacts(DEGRADED_CUSTOMERS);
          setSimulationStatus('COMPLETED');
          setTimelineEvents((prev) => [
            SIMULATION_TIMELINE_EVENTS[4],
            ...prev,
          ]);

          recordAudit(
            'PHASE_5_INCIDENT_DECLARED',
            'INCIDENT',
            'Demo Phase 5: Multi-signal correlation verified. Declared INC-SEA-8841 (P1 - Critical). Dispatched to Investigation.'
          );

          // Trigger investigation
          void runQwenInvestigation();
          return 5;
        }

        return nextStep;
      });
    }, 1800);

    return () => clearTimeout(timer);
  }, [simulationStatus, simulationStep, recordAudit, runQwenInvestigation]);

  // Human actions
  const approveRecommendation = useCallback(
    (id: string) => {
      setRecoveryRecommendations((prev) =>
        prev.map((rec) => {
          if (rec.id === id) {
            recordAudit(
              'RECOMMENDATION_APPROVED',
              'RECOMMENDATION',
              `Human operator approved recommendation: "${rec.title}".`,
              rec.status,
              'APPROVED'
            );
            return {
              ...rec,
              status: 'APPROVED',
              approvedBy: session.name,
              approvedAt: new Date().toISOString().substring(11, 19) + ' UTC',
            };
          }
          return rec;
        })
      );
    },
    [session.name, recordAudit]
  );

  const rejectRecommendation = useCallback(
    (id: string) => {
      setRecoveryRecommendations((prev) =>
        prev.map((rec) => {
          if (rec.id === id) {
            recordAudit(
              'RECOMMENDATION_REJECTED',
              'RECOMMENDATION',
              `Human operator rejected recommendation: "${rec.title}".`,
              rec.status,
              'REJECTED'
            );
            return {
              ...rec,
              status: 'REJECTED',
              approvedBy: session.name,
              approvedAt: new Date().toISOString().substring(11, 19) + ' UTC',
            };
          }
          return rec;
        })
      );
    },
    [session.name, recordAudit]
  );

  const approveEscalationPackage = useCallback(() => {
    if (!escalationPackage) return;
    setEscalationPackage((prev) =>
      prev
        ? {
            ...prev,
            status: 'APPROVED',
            reviewedBy: session.name,
            reviewedAt: new Date().toISOString().substring(11, 19) + ' UTC',
          }
        : null
    );
    recordAudit(
      'ESCALATION_PACKAGE_APPROVED',
      'ESCALATION',
      `Engineering Escalation Package ${escalationPackage.id} approved for transmission to ${escalationPackage.targetTeam}.`
    );
  }, [escalationPackage, session.name, recordAudit]);

  const approveCustomerDraft = useCallback(
    (customerId: string) => {
      setCustomerImpacts((prev) =>
        prev.map((cust) => {
          if (cust.customerId === customerId) {
            recordAudit(
              'CUSTOMER_RESPONSE_APPROVED',
              'RECOMMENDATION',
              `Tailored incident advisory approved for customer: ${cust.name}.`
            );
            return {
              ...cust,
              responseApproved: true,
            };
          }
          return cust;
        })
      );
    },
    [recordAudit]
  );

  const login = useCallback(
    (email: string) => {
      setSession((prev) => ({
        ...prev,
        email,
        isAuthenticated: true,
      }));
      recordAudit('USER_LOGIN', 'AUTH', `User ${email} authenticated successfully.`);
    },
    [recordAudit]
  );

  const signup = useCallback(
    (email: string, name: string) => {
      setSession((prev) => ({
        ...prev,
        email,
        name,
        isAuthenticated: true,
      }));
      recordAudit('USER_SIGNUP', 'AUTH', `New account created for ${name} (${email}).`);
    },
    [recordAudit]
  );

  const logout = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
    recordAudit('USER_LOGOUT', 'AUTH', 'Session ended.');
  }, [recordAudit]);

  const switchWorkspace = useCallback(
    (workspaceId: string) => {
      setSession((prev) => ({
        ...prev,
        workspaceId,
        workspaceName:
          workspaceId === 'ws-asia-prod'
            ? 'Microsoft Hackathon Command Workspace (Asia)'
            : 'Staging Diagnostic Workspace (US-West)',
      }));
      recordAudit('WORKSPACE_SWITCHED', 'DEMO', `Switched active workspace to ${workspaceId}.`);
    },
    [recordAudit]
  );

  const value = useMemo(
    () => ({
      session,
      login,
      signup,
      logout,
      switchWorkspace,
      signals,
      activeIncident,
      customerImpacts,
      investigation,
      recoveryRecommendations,
      escalationPackage,
      timelineEvents,
      auditLogs,
      correlationFactors,
      correlationChain,
      blastRadiusNodes,
      systemUnknowns,
      supportRequests,
      activeCustomerId,
      activeCustomer,
      setActiveCustomerId,
      submitSupportRequest,
      workflowStep,
      setWorkflowStep,
      simulationStatus,
      simulationStep,
      startSimulation,
      pauseSimulation,
      resumeSimulation,
      resetDemo,
      activateDemoIncident,
      approveRecommendation,
      rejectRecommendation,
      approveEscalationPackage,
      approveCustomerDraft,
      runQwenInvestigation,
    }),
    [
      session,
      login,
      signup,
      logout,
      switchWorkspace,
      signals,
      activeIncident,
      customerImpacts,
      investigation,
      recoveryRecommendations,
      escalationPackage,
      timelineEvents,
      auditLogs,
      correlationFactors,
      correlationChain,
      blastRadiusNodes,
      systemUnknowns,
      supportRequests,
      activeCustomerId,
      activeCustomer,
      setActiveCustomerId,
      submitSupportRequest,
      workflowStep,
      simulationStatus,
      simulationStep,
      startSimulation,
      pauseSimulation,
      resumeSimulation,
      resetDemo,
      activateDemoIncident,
      approveRecommendation,
      rejectRecommendation,
      approveEscalationPackage,
      approveCustomerDraft,
      runQwenInvestigation,
    ]
  );

  return <IncidentIQContext.Provider value={value}>{children}</IncidentIQContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useIncidentIQ = () => {
  const context = useContext(IncidentIQContext);
  if (!context) {
    throw new Error('useIncidentIQ must be used within an IncidentIQProvider');
  }
  return context;
};
