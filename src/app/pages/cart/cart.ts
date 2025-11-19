import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // <-- لاستعمال routerLink لو تحب
import { CartService } from '../../../core/CartService';
import { Observable, firstValueFrom } from 'rxjs';
import { CartItem } from '../../../model/cart-item';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule], // <-- أضفنا RouterModule
  templateUrl: './cart.html'
})
export class CartComponent {
  cart$!: Observable<CartItem[]>;

  constructor(private cart: CartService) {
    this.cart$ = this.cart.cart$;
  }

  inc(item: CartItem) {
    const newQty = item.qty + 1;
    this.cart.updateQty(item.product.id, newQty);
  }

  dec(item: CartItem) {
    const newQty = item.qty - 1;
    this.cart.updateQty(item.product.id, newQty);
  }

  remove(id: number) {
    this.cart.remove(id); 
  }

  clear() {
    this.cart.clear();
  }

  
  async checkout() {
    const items = await firstValueFrom(this.cart$);
    if (!items || items.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    alert('✅ Checkout successful! Thank you for your purchase.');
    this.cart.clear();
  }
}
