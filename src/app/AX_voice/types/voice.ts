export type OrbState = 'idle' | 'listening' | 'thinking' | 'speaking';
export type VoiceLanguage = 'es' | 'en';
export type VoiceEngine = 'elevenlabs' | 'edge';

export interface VoiceMessage {
  role: 'user' | 'ai';
  content: string;
}

export interface QuotaSnapshot {
  chars_used?: number;
  max_chars?: number;
  available_chars?: number;
  hours_until_reset?: number;
  reset_at?: number;
  exhausted?: boolean;
  used_engine?: VoiceEngine;
}

export type VoiceStreamEvent =
  | { type: 'meta'; used_engine: VoiceEngine }
  | { type: 'audio_chunk'; index: number; text: string; audio_base64: string }
  | ({ type: 'done'; reply: string } & QuotaSnapshot)
  | { type: 'error'; detail: string };
