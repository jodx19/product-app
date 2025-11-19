import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../model/product';
import { DiscountPipe } from '../../shared/discount-pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, DiscountPipe],
  templateUrl: './product-card.html'
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() addToCart = new EventEmitter<Product>();

  add() {
    this.addToCart.emit(this.product);
  }
}
