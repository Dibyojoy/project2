// Data structures for the application

export interface PerspectiveRequest {
  statement: string;
}

export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}

export interface PerspectiveResponse {
  rawText: string;
  groundingChunks: GroundingChunk[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface AppState {
  status: AnalysisStatus;
  input: string;
  result: PerspectiveResponse | null;
  error: string | null;
}