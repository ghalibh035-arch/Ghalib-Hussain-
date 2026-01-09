import React, { useState } from 'react';
import { ProductStage, ProjectType } from '../types';
import { PROJECT_FUNCTIONS_INFO } from '../constants';

export const RealProjectAnalyzerTab: React.FC = () => {
  const [projectType, setProjectType] = useState<ProjectType>(ProjectType.IT);
  const [stage, setStage] = useState<ProductStage>(ProductStage.INTRODUCTION);
  const [showResult, setShowResult] = useState(false);

  const getAdvice = () => {
    let focus = "";
    let criticalFunctions = [];
    
    // Simple heuristic logic based on PMBOK principles
    if (stage === ProductStage.INTRODUCTION) {
        focus = "Validation and Speed. You need to prove value quickly.";
        criticalFunctions = ["feedback", "work", "direction"];
    } else if (stage === ProductStage.GROWTH) {
        focus = "Scaling and Stability. Managing technical debt while adding features.";
        criticalFunctions = ["resources", "oversight", "expertise"];
    } else if (stage === ProductStage.MATURITY) {
        focus = "Efficiency and Optimization. Cost control becomes key.";
        criticalFunctions = ["oversight", "facilitate"];
    } else {
        focus = "Transition and Closure. Minimizing disruption.";
        criticalFunctions = ["direction", "expertise"];
    }

    if (projectType === ProjectType.CONSTRUCTION && stage === ProductStage.INTRODUCTION) {
        focus += " For construction, 'Introduction' is pre-design/feasibility. Heavy emphasis on regulatory expertise.";
        criticalFunctions.push("expertise");
    }

    return { focus, criticalFunctions };
  };

  const advice = getAdvice();

  return (
    <div className="space-y-6 pb-20">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Real-Life Project Analyzer</h2>
        <p className="text-gray-600">Select your parameters to get tailored advice on value delivery and functions.</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm space-y-6">
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.values(ProjectType).map((t) => (
                    <button
                        key={t}
                        onClick={() => { setProjectType(t); setShowResult(true); }}
                        className={`p-3 rounded-lg text-sm border text-left transition-all ${
                            projectType === t ? 'bg-brand-50 border-brand-500 text-brand-700 font-semibold ring-1 ring-brand-500' : 'bg-white border-gray-200 text-gray-600 hover:border-brand-300'
                        }`}
                    >
                        {t}
                    </button>
                ))}
            </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Lifecycle Stage</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.values(ProductStage).map((s) => (
                    <button
                        key={s}
                        onClick={() => { setStage(s); setShowResult(true); }}
                        className={`p-3 rounded-lg text-sm border text-left transition-all ${
                            stage === s ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold ring-1 ring-emerald-500' : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-300'
                        }`}
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>
      </div>

      {showResult && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-4">
            <div className="bg-gradient-to-r from-brand-900 to-slate-900 text-white p-6 rounded-xl shadow-lg">
                <h3 className="text-lg font-bold mb-2">Strategic Focus</h3>
                <p className="text-xl font-light">{advice.focus}</p>
            </div>

            <h3 className="text-lg font-bold text-gray-900 pl-1">Critical Functions for this Phase</h3>
            <div className="grid gap-4 md:grid-cols-2">
                {PROJECT_FUNCTIONS_INFO.filter(f => advice.criticalFunctions.includes(f.id)).map(f => (
                    <div key={f.id} className="bg-white border-l-4 border-red-500 p-4 rounded-r-xl shadow-sm">
                        <h4 className="font-bold text-gray-900">{f.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{f.description}</p>
                        <div className="mt-3 bg-red-50 p-2 rounded text-xs text-red-800">
                            <strong>Why critical?</strong> {f.missingRisk}
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-sm text-yellow-800">
                <strong>Business Check:</strong> Are the people assigned to these functions empowered to act? 
                If you have a person for "Oversight" but they have no authority, the function is missing.
            </div>
        </div>
      )}
    </div>
  );
};
