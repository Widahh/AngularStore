/**
 * CartItem Model
 * Representa un producto dentro del carrito de compras.
 */
export interface CartItem {
  productId: number;
  name: string;
  image: string;
  price: number;
  offerPrice?: number;
  quantity: number;
  size?: string;             // Talla seleccionada
}
