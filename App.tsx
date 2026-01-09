import React, { useState } from 'react';
import { TabId } from './types';
import { HomeTab } from './components/HomeTab';
import { ProductManagementTab } from './components/ProductManagementTab';
import { ProjectFunctionsTab } from './components/ProjectFunctionsTab';
import { RealProjectAnalyzerTab } from './components/RealProjectAnalyzerTab';
import { AskQuestionsTab } from './components/AskQuestionsTab';
import { SummaryTab } from './components/SummaryTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(TabId.HOME);

  const renderTab = () => {
    switch (activeTab) {
      case TabId.HOME:
        return <HomeTab onChangeTab={setActiveTab} />;
      case TabId.PRODUCT_MGMT:
        return <ProductManagementTab />;
      case TabId.PROJECT_FUNCTIONS:
        return <ProjectFunctionsTab />;
      case TabId.ANALYZER:
        return <RealProjectAnalyzerTab />;
      case TabId.ASK_AI:
        return <AskQuestionsTab />;
      case TabId.SUMMARY:
        return <SummaryTab />;
      default:
        return <HomeTab onChangeTab={setActiveTab} />;
    }
  };

  const getTabLabel = (id: TabId) => {
    switch (id) {
      case TabId.HOME: return 'Home';
      case TabId.PRODUCT_MGMT: return 'Product Mgmt';
      case TabId.PROJECT_FUNCTIONS: return 'Functions';
      case TabId.ANALYZER: return 'Analyzer';
      case TabId.ASK_AI: return 'Ask Advisor';
      case TabId.SUMMARY: return 'Summary';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-slate-800">
      {/* Header */}
      <header className="bg-brand-900 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-brand-500 p-1.5 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
                </svg>
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">PMBOK Value Architect</h1>
              <p className="text-xs text-brand-200 font-light hidden sm:block">PMBOK Guide 8th Ed. Decision Support</p>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-1">
            {Object.values(TabId).map((id) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  activeTab === id
                    ? 'bg-white text-brand-900 shadow-sm'
                    : 'text-brand-100 hover:bg-brand-800 hover:text-white'
                }`}
              >
                {getTabLabel(id)}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6 mb-20 md:mb-8">
        {renderTab()}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 flex justify-between items-center z-40 pb-safe">
        {Object.values(TabId).map((id) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex flex-col items-center justify-center w-full py-1 ${
              activeTab === id ? 'text-brand-600' : 'text-gray-400'
            }`}
          >
            {getIconForTab(id, activeTab === id)}
            <span className="text-[10px] mt-0.5 font-medium truncate w-full text-center px-0.5">
               {id === TabId.PRODUCT_MGMT ? 'Product' : id === TabId.PROJECT_FUNCTIONS ? 'Functions' : getTabLabel(id)}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function getIconForTab(id: TabId, active: boolean) {
  const className = `w-6 h-6 ${active ? 'fill-current' : 'stroke-current fill-none'}`;
  switch (id) {
    case TabId.HOME:
      return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth={1.5} className={className}><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>;
    case TabId.PRODUCT_MGMT:
      return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth={1.5} className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" /></svg>;
    case TabId.PROJECT_FUNCTIONS:
      return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth={1.5} className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>;
    case TabId.ANALYZER:
      return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth={1.5} className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>;
    case TabId.ASK_AI:
      return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth={1.5} className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>;
    case TabId.SUMMARY:
      return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth={1.5} className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>;
  }
}
