import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, tap, catchError } from 'rxjs';
import { User, LoginRequest, RegisterRequest } from '../models/user.model';

/**
 * AuthService
 * Gestiona la autenticación de usuarios: login, logout, registro,
 * recuperación de contraseña y estado de sesión.
 * Usa BehaviorSubject para estado reactivo y localStorage para persistencia.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly API = '/api';

  /** Usuario actual (null si no logueado) */
  private currentUserSubject = new BehaviorSubject<User | null>(this.getStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  /** Estado de login */
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.getStoredLoginState());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  /** Evento para abrir el modal de login desde cualquier componente */
  private openLoginModalSubject = new BehaviorSubject<boolean>(false);
  openLoginModal$ = this.openLoginModalSubject.asObservable();

  /** Evento para abrir el modal de logout */
  private openLogoutModalSubject = new BehaviorSubject<boolean>(false);
  openLogoutModal$ = this.openLogoutModalSubject.asObservable();

  constructor(private http: HttpClient) {}

  // ───────── Getters sincronos ─────────

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  get isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  // ───────── Login ─────────

  /**
   * Inicia sesión con email y contraseña.
   * Persiste el usuario en localStorage.
   */
  login(credentials: LoginRequest): Observable<User> {
    return this.http.post<User>(`${this.API}/../login`, credentials).pipe(
      tap(user => this.setSession(user)),
      catchError(err => {
        console.error('Error en login:', err);
        throw err;
      })
    );
  }

  // ───────── Logout ─────────

  /** Cierra la sesión y limpia localStorage */
  logout(): Observable<any> {
    return this.http.post(`${this.API}/../logout`, {}).pipe(
      tap(() => this.clearSession()),
      catchError(() => {
        // Limpiar sesión incluso si el server falla
        this.clearSession();
        return of(null);
      })
    );
  }

  // ───────── Registro ─────────

  /** Registra un nuevo usuario y hace autologin */
  register(data: RegisterRequest): Observable<User> {
    return this.http.post<User>(`${this.API}/register`, data).pipe(
      tap(user => this.setSession(user)),
      catchError(err => {
        console.error('Error en registro:', err);
        throw err;
      })
    );
  }

  // ───────── Recuperar contraseña ─────────

  recoverPassword(email: string): Observable<any> {
    return this.http.post(`${this.API}/recover-password`, { email });
  }

  // ───────── Estado del usuario ─────────

  getUserStatus(email: string): Observable<any> {
    return this.http.get(`${this.API}/user-status/${email}`);
  }

  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${this.API}/current-user`);
  }

  // ───────── Modales ─────────

  /** Solicita abrir/cerrar el modal de login */
  triggerLoginModal(open: boolean): void {
    this.openLoginModalSubject.next(open);
  }

  /** Solicita abrir/cerrar el modal de logout */
  triggerLogoutModal(open: boolean): void {
    this.openLogoutModalSubject.next(open);
  }

  // ───────── Helpers privados ─────────

  /** Guarda la sesión del usuario */
  private setSession(user: User): void {
    this.currentUserSubject.next(user);
    this.isLoggedInSubject.next(true);
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('isLoggedIn', 'true');
  }

  /** Limpia la sesión */
  private clearSession(): void {
    this.currentUserSubject.next(null);
    this.isLoggedInSubject.next(false);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isLoggedIn');
  }

  /** Obtiene el usuario almacenado en localStorage */
  private getStoredUser(): User | null {
    try {
      const stored = localStorage.getItem('currentUser');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }

  /** Obtiene el estado de login de localStorage */
  private getStoredLoginState(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}
