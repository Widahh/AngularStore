/**
 * Product Model
 * Representa un producto de calzado en la tienda.
 */
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  offerPrice?: number;       // Precio con descuento (opcional)
  image: string;             // Ruta a la imagen del producto
  category: string;          // 'zapatillas', 'botas', 'sandalias', 'mocasines', 'deportivas', 'elegantes'
  familia: string;           // 'hombre', 'mujer', 'infantil', 'deportivo'
  stock: number;
  featured: boolean;         // Producto destacado para el home
}
