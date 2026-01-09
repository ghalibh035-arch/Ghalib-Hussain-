import React from 'react';
import { TabId } from '../types';

interface HomeTabProps {
  onChangeTab: (id: TabId) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({ onChangeTab }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <section className="text-center py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Deliver Value, Not Just Tasks.</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Your daily decision support tool based on PMBOK Guide 8th Edition. 
          Focusing on <span className="font-semibold text-brand-600">Product Management (2.3)</span> and <span className="font-semibold text-brand-600">Project Functions (2.4)</span>.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-4">
        <button 
          onClick={() => onChangeTab(TabId.ANALYZER)}
          className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-brand-500 hover:shadow-md transition-shadow text-left group"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors">Solve a Real Problem</h3>
            <span className="text-brand-500">→</span>
          </div>
          <p className="text-gray-500 mt-2">Analyze your current project situation and identify missing functions or value gaps.</p>
        </button>

        <button 
          onClick={() => onChangeTab(TabId.PRODUCT_MGMT)}
          className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-emerald-500 hover:shadow-md transition-shadow text-left group"
        >
           <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">Start Learning</h3>
            <span className="text-emerald-500">→</span>
          </div>
          <p className="text-gray-500 mt-2">Understand Product Life Cycles and how projects fit into the bigger business picture.</p>
        </button>
      </div>

      <div className="bg-brand-50 rounded-2xl p-6 border border-brand-100">
        <h3 className="text-lg font-bold text-brand-900 mb-2">Why This Matters Now?</h3>
        <p className="text-brand-800 mb-4">
          Modern projects aren't just about deadlines. They are about delivering <span className="font-bold">business value</span>. 
          The PMBOK 8th Edition shifts focus from "Outputs" (deliverables) to "Outcomes" (value).
        </p>
        <button 
          onClick={() => onChangeTab(TabId.ASK_AI)}
          className="bg-brand-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-brand-700 transition-colors w-full sm:w-auto"
        >
          Ask the Advisor
        </button>
      </div>
    </div>
  );
};
