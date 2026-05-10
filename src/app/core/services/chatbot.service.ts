import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, catchError, delay } from 'rxjs';

/** Mensaje del chatbot */
export interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

/**
 * ChatbotService
 * Gestiona la comunicación con el chatbot.
 * Envía mensajes al servidor y mantiene el historial.
 */
@Injectable({ providedIn: 'root' })
export class ChatbotService {

  private readonly API = '/api/chatbot';

  /** Historial de mensajes */
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([
    { text: '¡Hola! Soy el asistente de ShoeVault. ¿En qué puedo ayudarte?', sender: 'bot', timestamp: new Date() }
  ]);
  messages$ = this.messagesSubject.asObservable();

  /** Estado de escritura del bot */
  private typingSubject = new BehaviorSubject<boolean>(false);
  typing$ = this.typingSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Envía un mensaje del usuario y obtiene respuesta del bot.
   */
  sendMessage(text: string): void {
    // Añadir mensaje del usuario
    const userMsg: ChatMessage = { text, sender: 'user', timestamp: new Date() };
    this.addMessage(userMsg);
    this.typingSubject.next(true);

    // Enviar al servidor
    this.http.post<{ reply: string }>(this.API, { message: text }).pipe(
      catchError(() => {
        // Fallback: respuesta local
        return of({ reply: this.getLocalReply(text) });
      })
    ).subscribe(res => {
      setTimeout(() => {
        this.typingSubject.next(false);
        const botMsg: ChatMessage = { text: res.reply, sender: 'bot', timestamp: new Date() };
        this.addMessage(botMsg);
      }, 800 + Math.random() * 700);
    });
  }

  /** Limpia el historial */
  clearMessages(): void {
    this.messagesSubject.next([
      { text: '¡Hola! Soy el asistente de ShoeVault. ¿En qué puedo ayudarte?', sender: 'bot', timestamp: new Date() }
    ]);
  }

  private addMessage(msg: ChatMessage): void {
    const current = this.messagesSubject.value;
    this.messagesSubject.next([...current, msg]);
  }

  /** Respuestas locales basadas en keywords */
  private getLocalReply(text: string): string {
    const lower = text.toLowerCase();
    if (lower.includes('envío') || lower.includes('envio'))
      return 'Ofrecemos envío gratuito en pedidos superiores a 50€. El tiempo de entrega es de 2-5 días laborables.';
    if (lower.includes('devol'))
      return 'Aceptamos devoluciones en los 30 días posteriores a la compra. El producto debe estar sin usar y en su embalaje original.';
    if (lower.includes('talla') || lower.includes('tamaño'))
      return 'Te recomendamos consultar nuestra guía de tallas en cada producto. Si tienes dudas, elige media talla más.';
    if (lower.includes('pago'))
      return 'Aceptamos Visa, Mastercard, PayPal y transferencia bancaria. Todos los pagos son seguros y encriptados.';
    if (lower.includes('descuento') || lower.includes('oferta') || lower.includes('cupón'))
      return '¡Usa el código SNEAK5 en el checkout para obtener un 5% de descuento en tu compra!';
    if (lower.includes('horario') || lower.includes('hora'))
      return 'Nuestra tienda online está disponible 24/7. El servicio de atención al cliente funciona de lunes a viernes de 9:00 a 18:00.';
    if (lower.includes('hola') || lower.includes('buenas'))
      return '¡Hola! ¿En qué puedo ayudarte hoy? Puedo informarte sobre envíos, devoluciones, tallas, pagos y mucho más.';
    return 'Gracias por tu mensaje. Para consultas más específicas, puedes visitar nuestra sección de contacto o enviar un email a info@shoevault.com.';
  }
}
