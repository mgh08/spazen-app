import { Injectable, computed, signal, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from './http.service';
import { 
  Cart, 
  CartItem, 
  Purchase, 
  PurchaseItem,
  Coupon,
  Currency 
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly http = inject(HttpService);
  
  // Estado del carrito
  private readonly cartItems = signal<CartItem[]>([]);
  private readonly appliedCoupon = signal<Coupon | null>(null);
  
  // Constantes para cálculos
  private readonly TAX_RATE = 0.19; // IVA 19%
  private readonly currency: Currency = 'COP';

  // Computed values
  readonly items = computed(() => this.cartItems());
  readonly itemCount = computed(() => 
    this.cartItems().reduce((sum, item) => sum + item.qty, 0)
  );
  readonly subtotal = computed(() => 
    this.cartItems().reduce((sum, item) => sum + (item.price * item.qty), 0)
  );
  readonly discount = computed(() => {
    const coupon = this.appliedCoupon();
    if (!coupon) return 0;
    
    const subtotal = this.subtotal();
    if (coupon.minimumAmount && subtotal < coupon.minimumAmount) {
      return 0;
    }
    
    return coupon.type === 'percentage' 
      ? subtotal * (coupon.value / 100)
      : coupon.value;
  });
  readonly taxes = computed(() => {
    const taxableAmount = this.subtotal() - this.discount();
    return Math.max(0, taxableAmount * this.TAX_RATE);
  });
  readonly total = computed(() => 
    this.subtotal() - this.discount() + this.taxes()
  );

  readonly cart = computed<Cart>(() => ({
    items: this.items(),
    subtotal: this.subtotal(),
    taxes: this.taxes(),
    discount: this.discount(),
    couponCode: this.appliedCoupon()?.code,
    total: this.total(),
    currency: this.currency
  }));

  constructor() {
    this.loadCartFromStorage();
  }

  /**
   * Añade un item al carrito
   */
  addItem(item: Omit<CartItem, 'qty'>, quantity = 1): void {
    const currentItems = this.cartItems();
    const existingItemIndex = currentItems.findIndex(
      i => i.type === item.type && i.refId === item.refId
    );

    if (existingItemIndex >= 0) {
      // Actualizar cantidad del item existente
      const updatedItems = [...currentItems];
      updatedItems[existingItemIndex] = {
        ...updatedItems[existingItemIndex],
        qty: updatedItems[existingItemIndex].qty + quantity
      };
      this.cartItems.set(updatedItems);
    } else {
      // Añadir nuevo item
      this.cartItems.set([...currentItems, { ...item, qty: quantity }]);
    }

    this.saveCartToStorage();
  }

  /**
   * Actualiza la cantidad de un item
   */
  updateItemQuantity(type: string, refId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(type, refId);
      return;
    }

    const currentItems = this.cartItems();
    const updatedItems = currentItems.map(item =>
      item.type === type && item.refId === refId
        ? { ...item, qty: quantity }
        : item
    );

    this.cartItems.set(updatedItems);
    this.saveCartToStorage();
  }

  /**
   * Elimina un item del carrito
   */
  removeItem(type: string, refId: string): void {
    const currentItems = this.cartItems();
    const updatedItems = currentItems.filter(
      item => !(item.type === type && item.refId === refId)
    );

    this.cartItems.set(updatedItems);
    this.saveCartToStorage();
  }

  /**
   * Limpia el carrito
   */
  clearCart(): void {
    this.cartItems.set([]);
    this.appliedCoupon.set(null);
    this.saveCartToStorage();
  }

  /**
   * Aplica un cupón de descuento
   */
  applyCoupon(couponCode: string): Observable<Coupon> {
    return new Observable(observer => {
      this.http.get<Coupon>(`/coupons/${couponCode}`).subscribe({
        next: (coupon) => {
          if (!coupon.isActive) {
            observer.error(new Error('El cupón no está activo'));
            return;
          }

          if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
            observer.error(new Error('El cupón ha expirado'));
            return;
          }

          if (coupon.minimumAmount && this.subtotal() < coupon.minimumAmount) {
            observer.error(new Error(`Monto mínimo requerido: $${coupon.minimumAmount.toLocaleString()}`));
            return;
          }

          this.appliedCoupon.set(coupon);
          this.saveCartToStorage();
          observer.next(coupon);
          observer.complete();
        },
        error: () => {
          observer.error(new Error('Cupón no válido'));
        }
      });
    });
  }

  /**
   * Remueve el cupón aplicado
   */
  removeCoupon(): void {
    this.appliedCoupon.set(null);
    this.saveCartToStorage();
  }

  /**
   * Procesa el checkout
   */
  checkout(paymentData?: unknown): Observable<Purchase> {
    const cartData = this.cart();
    const checkoutData = {
      ...cartData,
      paymentData
    };

    return new Observable(observer => {
      this.http.post<Purchase>('/checkout/create-session', checkoutData).subscribe({
        next: (purchase) => {
          // Limpiar carrito después de compra exitosa
          if (purchase.status === 'succeeded') {
            this.clearCart();
          }
          observer.next(purchase);
          observer.complete();
        },
        error: (error) => {
          observer.error(error);
        }
      });
    });
  }

  /**
   * Simula el pago (para modo mock)
   */
  simulatePayment(): Observable<Purchase> {
    const cartData = this.cart();
    
    return new Observable(observer => {
      // Simular delay de procesamiento
      setTimeout(() => {
        const purchaseItems: PurchaseItem[] = cartData.items.map(item => ({
          type: item.type,
          refId: item.refId,
          name: item.name,
          qty: item.qty,
          unitPrice: item.price,
          total: item.price * item.qty
        }));

        const purchase: Purchase = {
          id: `purchase_${Date.now()}`,
          userId: 'current_user',
          items: purchaseItems,
          subtotal: cartData.subtotal,
          taxes: cartData.taxes,
          discount: cartData.discount,
          total: cartData.total,
          currency: cartData.currency,
          status: 'succeeded',
          paymentMethod: 'simulation',
          paymentId: `sim_${Date.now()}`,
          couponCode: cartData.couponCode,
          createdAt: new Date(),
          updatedAt: new Date()
        };

        this.clearCart();
        observer.next(purchase);
        observer.complete();
      }, 2000);
    });
  }

  /**
   * Verifica si un item específico está en el carrito
   */
  hasItem(type: string, refId: string): boolean {
    return this.cartItems().some(item => item.type === type && item.refId === refId);
  }

  /**
   * Obtiene la cantidad de un item específico
   */
  getItemQuantity(type: string, refId: string): number {
    const item = this.cartItems().find(item => item.type === type && item.refId === refId);
    return item?.qty || 0;
  }

  /**
   * Guarda el carrito en localStorage
   */
  private saveCartToStorage(): void {
    const cartState = {
      items: this.cartItems(),
      appliedCoupon: this.appliedCoupon()
    };
    localStorage.setItem('spazen_cart', JSON.stringify(cartState));
  }

  /**
   * Carga el carrito desde localStorage
   */
  private loadCartFromStorage(): void {
    try {
      const savedCart = localStorage.getItem('spazen_cart');
      if (savedCart) {
        const { items, appliedCoupon } = JSON.parse(savedCart);
        this.cartItems.set(items || []);
        this.appliedCoupon.set(appliedCoupon || null);
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error);
      this.cartItems.set([]);
      this.appliedCoupon.set(null);
    }
  }
}