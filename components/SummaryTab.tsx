import React from 'react';

export const SummaryTab: React.FC = () => {
  return (
    <div className="space-y-6 pb-20">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Executive Summary</h2>
        <p className="text-gray-600">Quick reference guide for meetings and decision making.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-brand-500">
          <h3 className="font-bold text-lg text-gray-900 mb-4">Focus Area 2.3: Product Mgmt</h3>
          <ul className="space-y-3">
             <li className="flex items-start gap-2">
                <span className="text-brand-500 font-bold">•</span>
                <span className="text-sm text-gray-700">Projects are temporary; Products are assets.</span>
             </li>
             <li className="flex items-start gap-2">
                <span className="text-brand-500 font-bold">•</span>
                <span className="text-sm text-gray-700">Value > Deliverables. If no one uses it, it's a failure.</span>
             </li>
             <li className="flex items-start gap-2">
                <span className="text-brand-500 font-bold">•</span>
                <span className="text-sm text-gray-700">Adapt project style to the product lifecycle stage.</span>
             </li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-amber-500">
          <h3 className="font-bold text-lg text-gray-900 mb-4">Focus Area 2.4: Functions</h3>
          <ul className="space-y-3">
             <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span className="text-sm text-gray-700">Functions are what needs to happen; Roles are who does it.</span>
             </li>
             <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span className="text-sm text-gray-700">Missing "Oversight" leads to strategic drift.</span>
             </li>
             <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span className="text-sm text-gray-700">Missing "Feedback" leads to market failure.</span>
             </li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl">
        <h3 className="font-bold mb-2">Meeting Cheat Sheet</h3>
        <p className="text-sm text-slate-300 mb-4">Copy these questions for your next steering committee:</p>
        <div className="space-y-2 font-mono text-xs bg-black/30 p-4 rounded-lg">
            <p>1. "Are we optimizing for project completion or product value?"</p>
            <p>2. "Which specific lifecycle stage is this product in, and does our plan reflect that?"</p>
            <p>3. "Do we have clear ownership of the Feedback function, or are we just guessing requirements?"</p>
        </div>
      </div>
    </div>
  );
};
