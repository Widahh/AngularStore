import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError } from 'rxjs';

/**
 * ContactService
 * Gestiona el envío de formularios de contacto al servidor.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {

  private readonly API = '/api/contact';

  constructor(private http: HttpClient) {}

  /**
   * Envía los datos del formulario de contacto.
   */
  sendContact(data: { name: string; email: string; subject: string; message: string }): Observable<any> {
    return this.http.post(this.API, data).pipe(
      catchError(err => {
        console.error('Error enviando contacto:', err);
        throw err;
      })
    );
  }
}
