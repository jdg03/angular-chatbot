import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainLayout } from './components/layout/main-layout/main-layout';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MainLayout],
  template: `<app-main-layout />`,
})
export class App {
  protected readonly title = signal('chatbot-app');
}
