import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIncidentIQ } from '@/lib/incidentiq/store';
import { ShieldAlert, LogIn, UserPlus, Server, CheckCircle2, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const { session, login, signup } = useIncidentIQ();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [selectedWorkspace, setSelectedWorkspace] = useState('ws-asia-prod');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password.');
      return;
    }

    if (isSignUp) {
      if (!name) {
        toast.error('Please enter your full name.');
        return;
      }
      signup(email, name);
      toast.success(`Welcome to IncidentIQ, ${name}!`);
    } else {
      login(email);
      toast.success(`Welcome back, ${email}!`);
    }

    navigate('/command');
  };

  const handleQuickDemoSignIn = () => {
    login('commander@incidentiq.internal');
    toast.success('Signed in as Incident Commander (Demo Session).');
    navigate('/command');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 selection:bg-cyan-500/30">
      <div className="max-w-md w-full space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center mx-auto shadow-xl shadow-cyan-500/20 text-white">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Incident<span className="text-cyan-400">IQ</span>
          </h1>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            AI-Powered Cloud Incident Intelligence & Customer Recovery Command Center
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5">
          <div className="flex border-b border-slate-800 pb-3">
            <button
              type="button"
              onClick={() => setIsSignUp(false)}
              className={`flex-1 text-center pb-2 text-xs font-semibold border-b-2 transition-colors ${
                !isSignUp
                  ? 'border-cyan-500 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setIsSignUp(true)}
              className={`flex-1 text-center pb-2 text-xs font-semibold border-b-2 transition-colors ${
                isSignUp
                  ? 'border-cyan-500 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {isSignUp && (
              <div>
                <label className="text-slate-300 font-medium block mb-1">Full Name</label>
                <Input
                  type="text"
                  placeholder="e.g. Yatish Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-slate-950 border-slate-800 text-xs h-9 text-slate-100 placeholder:text-slate-500"
                />
              </div>
            )}

            <div>
              <label className="text-slate-300 font-medium block mb-1">Work Email</label>
              <Input
                type="email"
                placeholder="commander@incidentiq.internal"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-950 border-slate-800 text-xs h-9 text-slate-100 placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Password</label>
              <Input
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-slate-950 border-slate-800 text-xs h-9 text-slate-100 placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Target Demo Workspace</label>
              <select
                value={selectedWorkspace}
                onChange={(e) => setSelectedWorkspace(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-md px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500"
              >
                <option value="ws-asia-prod">Microsoft Hackathon Workspace (Asia ap-southeast-1)</option>
                <option value="ws-west-staging">Diagnostic Staging Workspace (US-West us-west-2)</option>
              </select>
            </div>

            <Button
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs h-9 gap-1.5 shadow-md shadow-cyan-600/20 mt-2"
            >
              {isSignUp ? <UserPlus className="w-3.5 h-3.5" /> : <LogIn className="w-3.5 h-3.5" />}
              {isSignUp ? 'Create Isolated Workspace' : 'Sign In to Command Center'}
            </Button>
          </form>

          {/* Quick Demo Sign In Button */}
          <div className="pt-3 border-t border-slate-800/80">
            <Button
              variant="outline"
              onClick={handleQuickDemoSignIn}
              className="w-full border-slate-700 hover:bg-slate-800 text-slate-300 text-xs font-medium h-9 gap-2"
            >
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              1-Click Demo Login (Incident Commander)
            </Button>
            <span className="text-[10px] text-slate-500 block text-center mt-1.5 font-mono">
              Demo bypass &bull; Instant workspace restore
            </span>
          </div>
        </div>

        {/* Security / Isolation note */}
        <div className="text-center text-xs text-slate-500 font-mono">
          Each account operates within an isolated tenant workspace with RLS protection.
        </div>
      </div>
    </div>
  );
};

export default Auth;
