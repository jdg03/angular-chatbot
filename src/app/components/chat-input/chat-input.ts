import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-chat-input',
  standalone: true,
  imports: [FormsModule, NgClass],
  templateUrl: './chat-input.html',
  styleUrl: './chat-input.css',
})
export class ChatInput {

  // output() emite eventos hacia el componente padre
  messageSent = output<string>();

  text = signal('');
  isDisabled = signal(false);

  send() {
    const trimmed = this.text().trim();
    if (!trimmed) return;

    this.messageSent.emit(trimmed);
    this.text.set('');
  }

  onKeyDown(event: KeyboardEvent) {
    // Enter envía, Shift+Enter hace salto de línea
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }

  setDisabled(value: boolean) {
    this.isDisabled.set(value);
  }
}