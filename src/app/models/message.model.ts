export type MessageRole = 'user' | 'bot';

export interface Message {
  id: number;
  role: MessageRole;   
  content: string;     
  timestamp: Date;     
}

