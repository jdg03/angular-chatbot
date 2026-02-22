import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Sidebar } from '../sidebar/sidebar';
import { Footer } from '../footer/footer';
import { ChatWindow } from '../../chat-window/chat-window';


@Component({
  selector: 'app-main-layout',
  imports: [Navbar, Sidebar, Footer, ChatWindow],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {

}
