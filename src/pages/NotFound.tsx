import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.warn(
      "404 Route: User accessed non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-100 font-sans p-6">
      <div className="text-center max-w-md bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-2xl">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 font-mono font-bold text-xl mb-4">
          404
        </div>
        <h1 className="text-xl font-bold text-white mb-2 tracking-tight">Route Not Found</h1>
        <p className="text-xs text-slate-400 mb-6">
          The requested path <span className="font-mono text-cyan-400">{location.pathname}</span> does not exist within the IncidentIQ incident intelligence command center.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium transition-colors shadow-md shadow-cyan-600/20"
        >
          Return to Incident Center
        </a>
      </div>
    </div>
  );
};

export default NotFound;
