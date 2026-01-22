
export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
  SYSTEM = 'system'
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
}

export interface AnalyticsData {
  name: string;
  tokens: number;
  latency: number;
  accuracy: number;
}

export interface Integration {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'pending';
  icon: string;
  type: 'Web' | 'Mobile' | 'Slack' | 'Discord';
}
