import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError } from 'rxjs';

/**
 * NewsletterService
 * Gestiona la suscripción al newsletter.
 */
@Injectable({ providedIn: 'root' })
export class NewsletterService {

  private readonly API = '/api/newsletter';

  constructor(private http: HttpClient) {}

  /**
   * Suscribe un email al newsletter.
   */
  subscribe(data: { email: string; name?: string }): Observable<any> {
    return this.http.post(this.API, data).pipe(
      catchError(err => {
        console.error('Error suscribiendo al newsletter:', err);
        throw err;
      })
    );
  }
}
