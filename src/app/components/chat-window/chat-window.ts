import { Component, inject, effect, viewChild, ElementRef } from '@angular/core';
import { ChatService } from '../../services/chat';
import { MessageBubble } from '../message-bubble/message-bubble';
import { ChatInput } from '../chat-input/chat-input';

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [MessageBubble, ChatInput],
  templateUrl: './chat-window.html'
})
export class ChatWindow {

  chatService = inject(ChatService);
  messagesContainer = viewChild<ElementRef>('messagesContainer');

  constructor() {
    effect(() => {
      this.chatService.messages(); // se suscribe al signal
      setTimeout(() => this.scrollToBottom(), 50);
    });
  }

  onMessageSent(content: string) {
    this.chatService.sendMessage(content);
  }

  private scrollToBottom() {
    const container = this.messagesContainer()?.nativeElement;
    if (container) container.scrollTop = container.scrollHeight;
  }
}