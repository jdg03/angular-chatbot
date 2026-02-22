import { Message } from "./message.model";

export interface Chat {
  id: number;
  title: string;
  preview: string;
  date: string;
  messages: Message[];
  
}