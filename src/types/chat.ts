export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date | string;
}

export type ModelProvider = 'openai' | 'anthropic';

export interface Model {
  provider: ModelProvider;
  name: string;
  displayName: string;
}

export const AVAILABLE_MODELS: Model[] = [
  { provider: 'openai', name: 'gpt-6.2-sol', displayName: 'GPT-6.2 Sol' },
  { provider: 'openai', name: 'gpt-6-luna', displayName: 'GPT-6 Luna' },
  { provider: 'openai', name: 'gpt-6.1-sol', displayName: 'GPT-6.1 Sol' },
  { provider: 'openai', name: 'gpt-6.1-terra', displayName: 'GPT-6.1 Terra' },
  {
    provider: 'anthropic',
    name: 'claude-sonnet-5-5',
    displayName: 'Claude Sonnet 5.5',
  },
];

export interface Tool {
  name: string;
  displayName: string;
  description: string;
  enabled: boolean;
}

export const AVAILABLE_TOOLS: Tool[] = [
  {
    name: 'web_search',
    displayName: 'Web Search',
    description: 'Search the web for current information',
    enabled: false,
  },
];

export interface ChatRequest {
  messages: Message[];
  model: Model;
  tools: Tool[];
  stream?: boolean;
}

export interface ChatResponse {
  message: Message;
  error?: string;
}
