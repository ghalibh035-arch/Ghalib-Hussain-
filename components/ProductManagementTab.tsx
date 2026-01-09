import React, { useState } from 'react';
import { PRODUCT_LIFECYCLE_INFO } from '../constants';

export const ProductManagementTab: React.FC = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>('intro');

  const toggle = (id: string) => setExpandedSection(expandedSection === id ? null : id);

  return (
    <div className="space-y-6 pb-20">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Management Considerations</h2>
        <p className="text-gray-600">Focus Area 2.3 • Integrating people, data, processes, and systems to deliver value.</p>
      </div>

      <div className="space-y-4">
        {/* Section 1: Definition */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
          <button onClick={() => toggle('def')} className="w-full flex justify-between items-center p-5 text-left bg-gray-50 hover:bg-gray-100 transition-colors">
            <span className="font-bold text-lg text-gray-800">What is Product Management?</span>
            <span className={`transform transition-transform ${expandedSection === 'def' ? 'rotate-180' : ''}`}>▼</span>
          </button>
          {expandedSection === 'def' && (
            <div className="p-5 border-t border-gray-100">
              <p className="mb-4 text-gray-700">
                It's not just "building stuff". It's the practice of guiding a product through its entire life cycle to maximize business value.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <h4 className="font-semibold text-blue-900 text-sm uppercase mb-1">Real Life Example</h4>
                <p className="text-blue-800 text-sm">
                  A bank doesn't just "run a mobile app project". They manage the "Mobile Banking Product". 
                  Project A might add Zelle integration (Growth). Project B might update security (Maturity). 
                  The product persists; projects come and go.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Section 2: Product vs Project */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
          <button onClick={() => toggle('diff')} className="w-full flex justify-between items-center p-5 text-left bg-gray-50 hover:bg-gray-100 transition-colors">
            <span className="font-bold text-lg text-gray-800">Product vs. Project vs. Program</span>
            <span className={`transform transition-transform ${expandedSection === 'diff' ? 'rotate-180' : ''}`}>▼</span>
          </button>
          {expandedSection === 'diff' && (
            <div className="p-5 border-t border-gray-100">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="bg-emerald-50 p-4 rounded-lg">
                  <h4 className="font-bold text-emerald-800 mb-2">Product</h4>
                  <p className="text-sm text-emerald-900">Enduring asset. Delivers value over time. Has a lifecycle.</p>
                  <p className="text-xs text-emerald-700 mt-2 italic">Ex: CRM System, iPhone, Consulting Service.</p>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg">
                  <h4 className="font-bold text-amber-800 mb-2">Project</h4>
                  <p className="text-sm text-amber-900">Temporary endeavor. Creates or improves a product.</p>
                  <p className="text-xs text-amber-700 mt-2 italic">Ex: "Launch V2.0", "Migrate to Cloud".</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-bold text-purple-800 mb-2">Program</h4>
                  <p className="text-sm text-purple-900">Group of related projects managed together for benefits.</p>
                  <p className="text-xs text-purple-700 mt-2 italic">Ex: Digital Transformation Program.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Section 3: Lifecycle */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
          <button onClick={() => toggle('lifecycle')} className="w-full flex justify-between items-center p-5 text-left bg-gray-50 hover:bg-gray-100 transition-colors">
            <span className="font-bold text-lg text-gray-800">The Product Life Cycle</span>
            <span className={`transform transition-transform ${expandedSection === 'lifecycle' ? 'rotate-180' : ''}`}>▼</span>
          </button>
          {expandedSection === 'lifecycle' && (
            <div className="p-5 border-t border-gray-100 space-y-4">
              <p className="text-gray-600 text-sm">Projects serve different purposes depending on where the product is in its life.</p>
              {PRODUCT_LIFECYCLE_INFO.map((stage) => (
                <div key={stage.stage} className="border-l-4 border-brand-300 pl-4 py-1">
                  <h5 className="font-bold text-gray-900">{stage.stage}</h5>
                  <p className="text-sm text-gray-600 mt-1">{stage.description}</p>
                  <div className="mt-2 flex items-start gap-2">
                    <span className="text-xs bg-brand-100 text-brand-800 px-2 py-0.5 rounded font-mono">PROJECT GOAL</span>
                    <p className="text-xs text-brand-900">{stage.projectFocus}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

         {/* Section 4: Key Takeaways */}
         <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
          <button onClick={() => toggle('takeaways')} className="w-full flex justify-between items-center p-5 text-left bg-gray-50 hover:bg-gray-100 transition-colors">
            <span className="font-bold text-lg text-gray-800">Key Takeaways for Decision Makers</span>
            <span className={`transform transition-transform ${expandedSection === 'takeaways' ? 'rotate-180' : ''}`}>▼</span>
          </button>
          {expandedSection === 'takeaways' && (
            <div className="p-5 border-t border-gray-100">
              <ul className="list-disc list-outside ml-4 space-y-2 text-gray-700">
                <li><strong className="text-gray-900">Stop measuring success by completion.</strong> Measure success by adoption, usage, and value realized.</li>
                <li><strong className="text-gray-900">Plan for the whole life.</strong> Don't just budget for the build; budget for the run, maintain, and retire phases.</li>
                <li><strong className="text-gray-900">Feedback loops are critical.</strong> If your project takes 6 months to deliver anything, you are guessing, not managing.</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
