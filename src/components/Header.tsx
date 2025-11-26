import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="mb-12 text-center relative z-10">
      <div className="inline-block p-3 rounded-full bg-violet-900/20 mb-4 border border-violet-500/30">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
        </svg>
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-300 via-indigo-300 to-slate-200 mb-4">
        The Perspective Shifter
      </h1>
      <p className="text-slate-400 max-w-2xl mx-auto text-lg">
        Combat cognitive bias. We use AI and real-time search to act as your constructive 
        <span className="text-violet-400 font-semibold"> Devil's Advocate</span>.
      </p>
    </header>
  );
};