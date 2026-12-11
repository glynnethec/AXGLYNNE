export type CodeModeTrace = {
  id: string;
  title: string;
  status: 'running' | 'success' | 'error';
  code?: string;
  mcpConnectors?: string[];
  outputSummary?: string;
  durationMs?: number;
};

export type ChatAttachment = {
  name: string;
  size: number;
  type: string;
  content: string;
};

export type ChatMessage = {
  role: 'user' | 'ai';
  content: string;
  traces?: CodeModeTrace[];
  attachments?: ChatAttachment[];
  codeModeUsed?: boolean;
};

export type ChatStreamEvent =
  | { type: 'status'; label: string }
  | { type: 'trace'; trace: CodeModeTrace }
  | { type: 'delta'; text: string }
  | { type: 'error'; message: string }
  | { type: 'done' };
