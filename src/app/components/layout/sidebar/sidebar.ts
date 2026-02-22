import { Component, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { ChatService } from '../../../services/chat';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgClass],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

  chatService = inject(ChatService);
  isCollapsed = signal(false);

  // ID del chat sobre el que el mouse está encima (para mostrar la X)
  hoveredChatId = signal<number | null>(null);

  toggleSidebar() {
    this.isCollapsed.update(v => !v);
  }

  onNewChat() {
    this.chatService.createNewChat();
  }

  onSelectChat(id: number) {
    this.chatService.selectChat(id);
  }

  onDeleteChat(event: MouseEvent, id: number) {
    event.stopPropagation(); // evita que también se seleccione el chat al borrar
    this.chatService.deleteChat(id);
  }
}