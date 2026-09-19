import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  Activity,
  Users,
  Search,
  FileBarChart,
  Settings,
  HelpCircle,
  Menu,
  X,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Server,
  LogOut,
  Info,
  Building2,
} from 'lucide-react';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { WorkflowStepper } from './WorkflowStepper';
import { WhyIncidentIQModal } from './WhyIncidentIQModal';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    session,
    logout,
    switchWorkspace,
    activeIncident,
    simulationStatus,
    simulationStep,
    startSimulation,
    pauseSimulation,
    resumeSimulation,
    resetDemo,
  } = useIncidentIQ();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [whyModalOpen, setWhyModalOpen] = useState(false);

  useEffect(() => {
    document.title = "IncidentIQ — Cloud Incident Intelligence";
  }, [location.pathname]);

  const navItems = [
    {
      path: '/command',
      label: 'Incident Center',
      icon: Activity,
      badge: activeIncident ? 'Active P1' : undefined,
      badgeVariant: 'destructive' as const,
    },
    {
      path: '/customers',
      label: 'Affected Customers',
      icon: Users,
    },
    {
      path: '/investigations',
      label: 'Qwen Investigation',
      icon: Search,
      badge: 'Qwen 3.8',
    },
    {
      path: '/reports',
      label: 'Reports & Audit',
      icon: FileBarChart,
    },
    {
      path: '/settings',
      label: 'Settings',
      icon: Settings,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500/30">
      {/* Top Universal App Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Logo & Product Identity */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 text-white font-bold group-hover:scale-105 transition-transform">
                <ShieldAlert className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-base tracking-tight text-white font-sans">
                    Incident<span className="text-cyan-400">IQ</span>
                  </span>
                  <Badge variant="outline" className="text-[10px] py-0 px-1.5 h-4 border-cyan-500/40 text-cyan-300 font-mono">
                    COMMAND
                  </Badge>
                </div>
                <span className="text-[10px] text-slate-400 font-medium hidden md:inline-block">
                  Cloud Incident Intelligence & Customer Recovery
                </span>
              </div>
            </Link>

            {/* Customer Portal Link */}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => navigate('/portal')}
              className="h-7 text-xs text-indigo-300 hover:text-indigo-200 hover:bg-indigo-950/40 border border-indigo-500/30 px-2.5 gap-1 font-medium hidden sm:flex"
            >
              <Building2 className="w-3.5 h-3.5 text-indigo-400" />
              Customer Portal
            </Button>

            {/* Why IncidentIQ Executive Modal Button */}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setWhyModalOpen(true)}
              className="h-7 text-xs text-cyan-300 hover:text-cyan-200 hover:bg-cyan-950/40 border border-cyan-500/30 px-2.5 gap-1 font-medium hidden sm:flex"
            >
              <Info className="w-3.5 h-3.5" />
              Why IncidentIQ?
            </Button>
          </div>

          {/* Center Simulation Controller Toolbar */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-lg shadow-inner">
            <div className="flex items-center gap-2 pr-2 border-r border-slate-800">
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 font-mono flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    simulationStatus === 'RUNNING'
                      ? 'bg-amber-400 animate-pulse'
                      : simulationStatus === 'COMPLETED'
                      ? 'bg-red-400'
                      : 'bg-emerald-400'
                  }`}
                />
                DEMO: {simulationStatus}
              </span>
              {simulationStatus === 'RUNNING' && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono">
                  Step {simulationStep}/5
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {simulationStatus === 'IDLE' && (
                <Button
                  size="sm"
                  variant="default"
                  onClick={startSimulation}
                  className="h-7 text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-medium px-2.5 gap-1.5 shadow-sm"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Simulate Incident
                </Button>
              )}

              {simulationStatus === 'RUNNING' && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={pauseSimulation}
                  className="h-7 text-xs border-slate-700 hover:bg-slate-800 text-amber-300 font-medium px-2.5 gap-1.5"
                >
                  <Pause className="w-3 h-3" />
                  Pause
                </Button>
              )}

              {simulationStatus === 'PAUSED' && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={resumeSimulation}
                  className="h-7 text-xs border-slate-700 hover:bg-slate-800 text-cyan-300 font-medium px-2.5 gap-1.5"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Resume
                </Button>
              )}

              <Button
                size="sm"
                variant="ghost"
                onClick={resetDemo}
                className="h-7 text-xs text-slate-400 hover:text-slate-100 hover:bg-slate-800 font-medium px-2 gap-1"
                title="Reset demo to pristine baseline state"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Demo
              </Button>
            </div>
          </div>

          {/* Right Workspace & Profile Controls */}
          <div className="flex items-center gap-2.5">
            {/* Regional Heartbeat Indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-xs font-mono">
              <Server className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-300">ap-southeast-1:</span>
              <span className={`font-semibold ${activeIncident ? 'text-red-400' : 'text-emerald-400'}`}>
                {activeIncident ? 'DEGRADED' : 'HEALTHY'}
              </span>
            </div>

            {/* Workspace & User Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-lg border border-slate-800 bg-slate-900/60 hover:bg-slate-800 transition-colors text-left"
                >
                  <div className="w-7 h-7 rounded-md bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300 font-bold text-xs">
                    {session.name.charAt(0)}
                  </div>
                  <div className="hidden xl:flex flex-col">
                    <span className="text-xs font-medium text-slate-200 leading-tight truncate max-w-[130px]">
                      {session.name}
                    </span>
                    <span className="text-[10px] text-slate-400 leading-tight truncate max-w-[130px]">
                      {session.role}
                    </span>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 bg-slate-900 border-slate-800 text-slate-200">
                <DropdownMenuLabel className="text-xs font-medium text-slate-400">
                  Active Workspace
                </DropdownMenuLabel>
                <DropdownMenuItem
                  onClick={() => switchWorkspace('ws-asia-prod')}
                  className={`text-xs cursor-pointer ${
                    session.workspaceId === 'ws-asia-prod' ? 'bg-cyan-500/10 text-cyan-300' : ''
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-400 mr-2" />
                  Microsoft Hackathon (Asia)
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => switchWorkspace('ws-west-staging')}
                  className={`text-xs cursor-pointer ${
                    session.workspaceId === 'ws-west-staging' ? 'bg-cyan-500/10 text-cyan-300' : ''
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-slate-500 mr-2" />
                  Diagnostic Staging (US-West)
                </DropdownMenuItem>

                <DropdownMenuSeparator className="bg-slate-800" />
                <DropdownMenuLabel className="text-xs font-medium text-slate-400">
                  Signed in as
                </DropdownMenuLabel>
                <div className="px-2 py-1 text-xs text-slate-300 font-mono truncate">
                  {session.email}
                </div>

                <DropdownMenuSeparator className="bg-slate-800" />
                <DropdownMenuItem
                  onClick={() => {
                    logout();
                    navigate('/auth');
                  }}
                  className="text-xs text-red-400 hover:text-red-300 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Navigation Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-900"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Secondary Subnav (Desktop) */}
        <div className="hidden lg:block border-t border-slate-900 bg-slate-950/60">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 flex items-center justify-between">
            <nav className="flex items-center space-x-1" aria-label="Main Navigation">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium border-b-2 transition-all ${
                      isActive
                        ? 'border-cyan-500 text-cyan-400 bg-cyan-500/5 font-semibold'
                        : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    {item.badge && (
                      <Badge
                        variant={item.badgeVariant || 'outline'}
                        className={`text-[9px] py-0 px-1.5 h-3.5 ${
                          item.badgeVariant === 'destructive'
                            ? 'bg-red-500/20 text-red-400 border-red-500/30 animate-pulse'
                            : 'border-slate-700 text-slate-300'
                        }`}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Two-Sided Platform Switchers */}
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <Link
                to="/portal"
                className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-medium transition-colors"
              >
                <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>Customer View</span>
              </Link>
              <span className="text-slate-700">|</span>
              <Link
                to="/status"
                className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-medium transition-colors"
              >
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>Public Status</span>
              </Link>
              <span className="text-slate-700">|</span>
              <span className="flex items-center gap-1 font-mono text-[11px] text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                AI: Qwen 3.8 Max Preview
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-slate-950 px-4 pt-3 pb-5 space-y-3">
            {/* Mobile Simulation Controls */}
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>SIMULATION: {simulationStatus}</span>
                {simulationStatus === 'RUNNING' && <span>Step {simulationStep}/5</span>}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {simulationStatus === 'IDLE' && (
                  <Button
                    size="sm"
                    onClick={() => {
                      startSimulation();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-medium"
                  >
                    <Play className="w-3 h-3 mr-1 fill-current" />
                    Simulate
                  </Button>
                )}
                {simulationStatus === 'RUNNING' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={pauseSimulation}
                    className="w-full text-xs text-amber-300 border-slate-700"
                  >
                    <Pause className="w-3 h-3 mr-1" />
                    Pause
                  </Button>
                )}
                {simulationStatus === 'PAUSED' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={resumeSimulation}
                    className="w-full text-xs text-cyan-300 border-slate-700"
                  >
                    <Play className="w-3 h-3 mr-1 fill-current" />
                    Resume
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    resetDemo();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-xs text-slate-400 border-slate-700"
                >
                  <RotateCcw className="w-3 h-3 mr-1" />
                  Reset
                </Button>
              </div>
            </div>

            {/* Mobile Navigation Links */}
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium ${
                      isActive
                        ? 'bg-cyan-500/10 text-cyan-400 font-semibold'
                        : 'text-slate-300 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <Badge variant="outline" className="text-[10px] text-slate-300 border-slate-700">
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Progressive 7-Stage Incident Pipeline Stepper */}
      <WorkflowStepper />

      {/* Main Page Area */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto px-3 sm:px-6 py-5">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-900 bg-slate-950 py-3 text-center text-xs text-slate-400 font-mono">
        IncidentIQ &bull; Microsoft Hackathon 2026 &bull; Architecture: Deterministic Pipeline + Relational Context + Qwen 3.8 Max Preview
      </footer>

      {/* Why IncidentIQ Executive Modal */}
      <WhyIncidentIQModal open={whyModalOpen} onOpenChange={setWhyModalOpen} />
    </div>
  );
};
