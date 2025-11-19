import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// نموذج المنتج داخل الكارت
export interface CartItem {
  product: {
    id: number;
    name: string;
    price: number;
  };
  qty: number;
}

@Injectable({
  providedIn: 'root' // يجعل الخدمة متاحة في المشروع كله
})
export class CartService {
  // BehaviorSubject لعمل Observable للكارت
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();

  constructor() {}

  // إضافة منتج للكارت
  addToCart(product: { id: number; name: string; price: number }, qty: number = 1) {
    const items = this.cartSubject.getValue();
    const existing = items.find(i => i.product.id === product.id);

    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ product, qty });
    }

    this.cartSubject.next([...items]); // تحديث الـ Observable
  }

  // إزالة منتج من الكارت
  removeFromCart(productId: number) {
    const items = this.cartSubject.getValue().filter(i => i.product.id !== productId);
    this.cartSubject.next(items);
  }

  // مسح الكارت بالكامل
  clear() {
    this.cartSubject.next([]);
  }

  // تحديث كمية منتج معين
  updateQty(productId: number, qty: number) {
    const items = this.cartSubject.getValue();
    const item = items.find(i => i.product.id === productId);
    if (item) {
      item.qty = qty;
      this.cartSubject.next([...items]);
    }
  }
}
