import React, { useState, useEffect, useRef } from 'react';
import { AnalysisStatus } from '../types';

interface InputFormProps {
  onSubmit: (text: string) => void;
  status: AnalysisStatus;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, status }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [text]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && status !== AnalysisStatus.LOADING) {
      onSubmit(text);
    }
  };

  const isLoading = status === AnalysisStatus.LOADING;

  return (
    <div className="w-full max-w-3xl mx-auto relative z-20">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl opacity-50 blur group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-slate-900 rounded-2xl border border-slate-800 p-2">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="E.g., 'I believe remote work destroys company culture' or 'I plan to invest all my savings in this one tech stock...'"
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 p-4 min-h-[120px] outline-none resize-none text-lg leading-relaxed rounded-xl focus:bg-slate-800/50 transition-colors"
            disabled={isLoading}
          />
          
          <div className="flex justify-between items-center px-4 pb-2 pt-2 border-t border-slate-800/50 mt-2">
            <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
              Challenge your assumptions
            </span>
            <button
              type="submit"
              disabled={!text.trim() || isLoading}
              className={`
                px-6 py-2.5 rounded-xl font-semibold text-white transition-all duration-300 flex items-center gap-2
                ${!text.trim() || isLoading 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-500/25 active:scale-95'
                }
              `}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Searching & Analyzing...</span>
                </>
              ) : (
                <>
                  <span>Shift Perspective</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};