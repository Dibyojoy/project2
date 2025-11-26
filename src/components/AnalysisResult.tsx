import React from 'react';
import { PerspectiveResponse } from '../types';

interface AnalysisResultProps {
  result: PerspectiveResponse;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result }) => {
  // Simple markdown parsing to separate sections based on # Headers
  const sections = result.rawText.split(/(?=# The )/g).filter(s => s.trim().length > 0);
  
  // Helper to format text content (bolding, lists)
  const formatContent = (text: string) => {
    // Remove the header line
    const content = text.replace(/^# The .*$/m, '').trim();
    
    return content.split('\n').map((line, idx) => {
      // Bold handling: **text**
      const parts = line.split(/(\*\*.*?\*\*)/g);
      
      const formattedLine = parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i} className="text-indigo-300 font-bold">{part.slice(2, -2)}</strong>;
        }
        return part;
      });

      // List handling
      if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
        return (
          <li key={idx} className="ml-4 mb-2 pl-2 border-l-2 border-slate-700 text-slate-300">
            {formattedLine}
          </li>
        );
      }
      
      // Numbered list
      if (/^\d+\./.test(line.trim())) {
         return (
          <div key={idx} className="mb-3 pl-4 relative">
             <span className="absolute left-0 top-0 font-bold text-slate-500 text-sm">{line.trim().split('.')[0]}.</span>
             <p className="text-slate-300">{formattedLine.slice(line.indexOf('.') + 1)}</p>
          </div>
         );
      }

      // Empty lines
      if (!line.trim()) return <div key={idx} className="h-3" />;

      return <p key={idx} className="mb-3 text-slate-300 leading-relaxed">{formattedLine}</p>;
    });
  };

  const getSectionIcon = (title: string) => {
    if (title.includes('Mirror')) return (
      <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
    );
    if (title.includes('Challenge')) return (
      <svg className="w-6 h-6 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
    );
    if (title.includes('Synthesis')) return (
      <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
    );
    return null;
  };

  const getSectionColor = (title: string) => {
    if (title.includes('Mirror')) return 'border-emerald-500/20 bg-emerald-900/10';
    if (title.includes('Challenge')) return 'border-rose-500/20 bg-rose-900/10';
    if (title.includes('Synthesis')) return 'border-indigo-500/20 bg-indigo-900/10';
    return 'border-slate-800 bg-slate-900/50';
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {sections.map((section, idx) => {
        const titleMatch = section.match(/^# (The .*)$/m);
        const title = titleMatch ? titleMatch[1] : 'Analysis';
        
        return (
          <div key={idx} className={`rounded-2xl border p-6 md:p-8 backdrop-blur-sm ${getSectionColor(title)} transition-all duration-500 hover:bg-opacity-20`}>
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/5">
              {getSectionIcon(title)}
              <h2 className="text-2xl font-bold tracking-tight text-slate-100">{title}</h2>
            </div>
            <div className="text-lg">
              {formatContent(section)}
            </div>
          </div>
        );
      })}

      {/* Sources Section */}
      {result.groundingChunks && result.groundingChunks.length > 0 && (
        <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-6 mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            Evidence & Sources
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.groundingChunks.map((chunk, i) => {
              if (!chunk.web?.uri) return null;
              return (
                <a 
                  key={i} 
                  href={chunk.web.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3 rounded-lg bg-slate-950/50 hover:bg-slate-800 border border-slate-800/50 hover:border-violet-500/30 transition-all group"
                >
                  <div className="bg-slate-800 rounded p-1.5 group-hover:bg-violet-900/30 transition-colors">
                    <svg className="w-4 h-4 text-slate-400 group-hover:text-violet-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-300 truncate group-hover:text-violet-200">{chunk.web.title || "External Source"}</p>
                    <p className="text-xs text-slate-500 truncate">{chunk.web.uri}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};