import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { AnalysisResult } from './components/AnalysisResult';
import { analyzePerspective } from './services/geminiService';
import { AppState, AnalysisStatus } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    status: AnalysisStatus.IDLE,
    input: '',
    result: null,
    error: null,
  });

  const handlePerspectiveShift = async (inputText: string) => {
    setState(prev => ({ ...prev, status: AnalysisStatus.LOADING, input: inputText, error: null, result: null }));
    
    try {
      const data = await analyzePerspective(inputText);
      setState(prev => ({
        ...prev,
        status: AnalysisStatus.SUCCESS,
        result: data,
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        status: AnalysisStatus.ERROR,
        error: err.message || "Something went wrong.",
      }));
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950 text-slate-50 selection:bg-violet-500/30 selection:text-violet-200">
      
      {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-violet-900/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-900/10 blur-[100px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20 flex flex-col items-center">
        
        <Header />
        
        <InputForm 
          onSubmit={handlePerspectiveShift} 
          status={state.status} 
        />

        {state.status === AnalysisStatus.ERROR && (
          <div className="mt-8 p-4 rounded-lg bg-rose-950/30 border border-rose-900/50 text-rose-300 max-w-2xl text-center">
            <p className="font-semibold">Analysis Failed</p>
            <p className="text-sm opacity-80">{state.error}</p>
          </div>
        )}

        {state.status === AnalysisStatus.SUCCESS && state.result && (
          <AnalysisResult result={state.result} />
        )}
        
        <footer className="mt-20 text-slate-600 text-sm text-center">
          <p>Powered by Google Gemini & Google Search</p>
        </footer>
      </div>
    </div>
  );
};

export default App;