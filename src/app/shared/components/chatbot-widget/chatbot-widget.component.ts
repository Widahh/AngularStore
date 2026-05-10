import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ChatbotService, ChatMessage } from '../../../core/services/chatbot.service';

/**
 * ChatbotWidgetComponent
 * Widget flotante de chat con el bot de ShoeVault.
 * - FAB bottom-right para abrir/cerrar
 * - Panel de mensajes con historial
 * - Typing indicator animado
 * - Resize desde esquina superior izquierda (drag)
 * - Persiste dimensiones en localStorage
 * - No cubre el footer
 */
@Component({
  selector: 'app-chatbot-widget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot-widget.component.html',
  styleUrls: ['./chatbot-widget.component.scss']
})
export class ChatbotWidgetComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;
  @ViewChild('messageInput') messageInput!: ElementRef;

  isOpen = false;
  messages: ChatMessage[] = [];
  isTyping = false;
  userMessage = '';

  /** Dimensiones del panel */
  panelWidth = 360;
  panelHeight = 480;

  private subs: Subscription[] = [];
  private shouldScroll = false;

  constructor(private chatbotService: ChatbotService) {}

  ngOnInit(): void {
    // Cargar dimensiones guardadas
    this.panelWidth = parseInt(localStorage.getItem('chatbot-width') || '360', 10);
    this.panelHeight = parseInt(localStorage.getItem('chatbot-height') || '480', 10);

    // Suscribirse a mensajes y typing
    this.subs.push(
      this.chatbotService.messages$.subscribe(msgs => {
        this.messages = msgs;
        this.shouldScroll = true;
      }),
      this.chatbotService.typing$.subscribe(t => {
        this.isTyping = t;
        this.shouldScroll = true;
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  /** Abrir/cerrar el chatbot */
  toggleChat(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      setTimeout(() => this.messageInput?.nativeElement?.focus(), 200);
    }
  }

  /** Enviar mensaje */
  sendMessage(): void {
    if (!this.userMessage.trim()) return;
    this.chatbotService.sendMessage(this.userMessage.trim());
    this.userMessage = '';
  }

  /** Enviar con Enter */
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  /** Scroll al final de los mensajes */
  private scrollToBottom(): void {
    try {
      if (this.messagesContainer) {
        const el = this.messagesContainer.nativeElement;
        el.scrollTop = el.scrollHeight;
      }
    } catch {}
  }

  /** Inicio de resize */
  onResizeStart(event: MouseEvent): void {
    event.preventDefault();
    const startX = event.clientX;
    const startY = event.clientY;
    const startW = this.panelWidth;
    const startH = this.panelHeight;

    const onMove = (e: MouseEvent) => {
      // Resize desde esquina superior izquierda:
      // Mover a la izquierda = más ancho, mover arriba = más alto
      this.panelWidth = Math.max(300, Math.min(600, startW - (e.clientX - startX)));
      this.panelHeight = Math.max(350, Math.min(700, startH - (e.clientY - startY)));
    };

    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      localStorage.setItem('chatbot-width', String(this.panelWidth));
      localStorage.setItem('chatbot-height', String(this.panelHeight));
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }
}
