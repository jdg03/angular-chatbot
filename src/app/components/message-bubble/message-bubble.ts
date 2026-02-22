import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NgClass } from '@angular/common';
import { Message } from '../../models/message.model';

@Component({
  selector: 'app-message-bubble',
  standalone: true,
  imports: [NgClass, DatePipe],
  templateUrl: './message-bubble.html',
  styleUrl: './message-bubble.css',
})
export class MessageBubble {
  // input() es la forma moderna de recibir datos del componente padre
  message = input.required<Message>();
}