import React from 'react';
import { PROJECT_FUNCTIONS_INFO } from '../constants';

export const ProjectFunctionsTab: React.FC = () => {
  return (
    <div className="space-y-6 pb-20">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Functions Associated With Projects</h2>
        <p className="text-gray-600">Focus Area 2.4 • Success comes from <span className="font-bold text-brand-600">functions</span>, not job titles.</p>
      </div>

      <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 text-amber-900 text-sm">
        <strong className="block mb-1">Crucial Concept:</strong>
        One person can perform multiple functions (e.g., a Tech Lead can <em>Perform Work</em> and <em>Apply Expertise</em>). 
        One function can be shared (e.g., <em>Oversight</em> might be shared by the PM and the Sponsor).
      </div>

      <div className="grid gap-6 md:grid-cols-1">
        {PROJECT_FUNCTIONS_INFO.map((func) => (
          <div key={func.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:border-brand-300 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{func.title}</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">{func.description}</p>
            
            <div className="grid sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Who usually does this?</span>
                <p className="text-sm text-gray-600 mt-1">{func.who}</p>
              </div>
              <div>
                 <span className="text-xs font-bold text-red-400 uppercase tracking-wide">Risk if missing</span>
                 <p className="text-sm text-red-700 mt-1 font-medium">{func.missingRisk}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-800 text-white p-6 rounded-xl">
        <h3 className="font-bold text-lg mb-2">Diagnostic Question</h3>
        <p className="text-slate-200 mb-4">Are you struggling with a project right now?</p>
        <p className="text-sm text-slate-300">Look at the list above. Don't ask "Who is the Project Manager?". Ask "Who is providing Oversight?" or "Who is managing Feedback?". Often, the role exists, but the function is being ignored.</p>
      </div>
    </div>
  );
};
