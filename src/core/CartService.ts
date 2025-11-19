import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem } from '../model/cart-item';
import { Product } from '../model/product';

@Injectable({ providedIn: 'root' })
export class CartService {
  private CART_KEY = 'products_app_cart';
  private cartSub = new BehaviorSubject<CartItem[]>(this.loadFromStorage());
  cart$ = this.cartSub.asObservable();

  // عدد العناصر (sum of qty)
  count$ = this.cart$.pipe(map(items => items.reduce((s, i) => s + i.qty, 0)));

  private loadFromStorage(): CartItem[] {
    const raw = localStorage.getItem(this.CART_KEY);
    return raw ? JSON.parse(raw) : [];
  }
  private saveToStorage(items: CartItem[]) {
    localStorage.setItem(this.CART_KEY, JSON.stringify(items));
  }

  getCartSnapshot(): CartItem[] {
    return this.cartSub.value.slice();
  }

  addToCart(product: Product, qty = 1) {
    const items = this.getCartSnapshot();
    const idx = items.findIndex(i => i.product.id === product.id);
    if (idx > -1) {
      const newQty = Math.min(items[idx].qty + qty, product.stock);
      items[idx].qty = newQty;
    } else {
      items.push({ product, qty: Math.min(qty, product.stock) });
    }
    this.cartSub.next(items);
    this.saveToStorage(items);
  }

  updateQty(productId: number, qty: number) {
    const items = this.getCartSnapshot();
    const idx = items.findIndex(i => i.product.id === productId);
    if (idx > -1) {
      items[idx].qty = Math.max(1, Math.min(qty, items[idx].product.stock));
      this.cartSub.next(items);
      this.saveToStorage(items);
    }
  }

  remove(productId: number) {
    const items = this.getCartSnapshot().filter(i => i.product.id !== productId);
    this.cartSub.next(items);
    this.saveToStorage(items);
  }

  clear() {
    this.cartSub.next([]);
    localStorage.removeItem(this.CART_KEY);
  }
}
