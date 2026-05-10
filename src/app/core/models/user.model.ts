/**
 * User Model
 * Representa un usuario registrado en la tienda.
 */
export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;        // No se envía en respuestas del server
  createdAt?: string;
}

/**
 * Login Request
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Register Request
 */
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}
