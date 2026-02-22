import { Injectable, signal, computed } from '@angular/core';
import { Message } from '../models/message.model';
import { Chat } from '../models/chat.model';

@Injectable({ providedIn: 'root' })
export class ChatService {

  // Lista de todos los chats
  chats = signal<Chat[]>([
    {
      id: 1,
      title: 'Consulta sobre Angular',
      preview: '¿Cómo funciona el routing?',
      date: 'Hoy',
      messages: [
        { id: 1, role: 'user', content: '¿Cómo funciona el routing?', timestamp: new Date() },
        { id: 2, role: 'bot', content: 'El routing en Angular permite navegar entre vistas sin recargar la página.', timestamp: new Date() }
      ]
    },
    {
      id: 2,
      title: 'Ayuda con Tailwind',
      preview: 'Quiero centrar un div...',
      date: 'Hoy',
      messages: [
        { id: 1, role: 'user', content: 'Quiero centrar un div...', timestamp: new Date() },
        { id: 2, role: 'bot', content: 'Usa flex items-center justify-center en el contenedor padre.', timestamp: new Date() }
      ]
    },
    {
      id: 3,
      title: 'Integración de API REST',
      preview: '¿Cómo uso HttpClient?',
      date: 'Ayer',
      messages: []
    },
  ]);

  // ID del chat actualmente seleccionado (null = ninguno)
  activeChatId = signal<number | null>(null);

  // El chat activo completo, calculado automáticamente
  activeChat = computed(() =>
    this.chats().find(c => c.id === this.activeChatId()) ?? null
  );

  // Los mensajes del chat activo
  messages = computed(() => this.activeChat()?.messages ?? []);

  // Indicador "escribiendo..."
  isTyping = signal(false);

  private nextChatId = 10;
  private nextMessageId = 100;

  // ─── Seleccionar un chat ───────────────────────────────────
  selectChat(id: number) {
    this.activeChatId.set(id);
  }

  // ─── Crear nuevo chat ──────────────────────────────────────
  createNewChat() {
    const newChat: Chat = {
      id: this.nextChatId++,
      title: 'Nuevo chat',
      preview: 'Sin mensajes aún',
      date: 'Hoy',
      messages: []
    };

    this.chats.update(list => [newChat, ...list]);
    this.activeChatId.set(newChat.id);  // seleccionarlo automáticamente
  }

  // ─── Eliminar un chat ──────────────────────────────────────
  deleteChat(id: number) {
    this.chats.update(list => list.filter(c => c.id !== id));

    // Si el chat eliminado era el activo, deseleccionar
    if (this.activeChatId() === id) {
      const remaining = this.chats();
      this.activeChatId.set(remaining.length > 0 ? remaining[0].id : null);
    }
  }

  // ─── Enviar mensaje ────────────────────────────────────────
  sendMessage(content: string) {
    const chatId = this.activeChatId();
    if (chatId === null) return;

    const userMessage: Message = {
      id: this.nextMessageId++,
      role: 'user',
      content,
      timestamp: new Date()
    };

    this.addMessageToChat(chatId, userMessage);
    this.isTyping.set(true);

    // Actualizar título si es el primer mensaje
    const chat = this.activeChat();
    if (chat && chat.messages.length <= 1) {
      this.updateChatTitle(chatId, content);
    }

    // 👇 Aquí reemplazarás esto por tu llamada HTTP real
    setTimeout(() => {
      const botMessage: Message = {
        id: this.nextMessageId++,
        role: 'bot',
        content: this.getMockResponse(content),
        timestamp: new Date()
      };
      this.addMessageToChat(chatId, botMessage);
      this.isTyping.set(false);
    }, 1500);
  }

  // ─── Helpers privados ──────────────────────────────────────
  private addMessageToChat(chatId: number, message: Message) {
    this.chats.update(list =>
      list.map(chat => {
        if (chat.id !== chatId) return chat;
        const updated = [...chat.messages, message];
        return {
          ...chat,
          messages: updated,
          preview: message.content.slice(0, 40) + (message.content.length > 40 ? '...' : '')
        };
      })
    );
  }

  private updateChatTitle(chatId: number, firstMessage: string) {
    const title = firstMessage.length > 30
      ? firstMessage.slice(0, 30) + '...'
      : firstMessage;

    this.chats.update(list =>
      list.map(chat => chat.id === chatId ? { ...chat, title } : chat)
    );
  }

  private getMockResponse(userMessage: string): string {
    const responses = [
      '¡Buena pregunta! Déjame pensar en eso...',
      'Entiendo lo que me dices. Aquí va mi respuesta.',
      'Claro, puedo ayudarte con eso.',
      'Interesante. Basándome en lo que me dices...',
      'Eso es algo que puedo explicarte fácilmente.'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
}