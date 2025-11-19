import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../../core/ProductsService';
import { CartService } from '../../../core/CartService';
import { Product } from '../../../model/product';
import { DiscountPipe } from '../../shared/discount-pipe';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, DiscountPipe],
  templateUrl: './product-details.html'
})
export class ProductDetailsComponent implements OnInit {
  product?: Product;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private ps: ProductsService,
    private cart: CartService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.ps.getProductById(id).subscribe({
        next: p => { this.product = p; this.loading = false; },
        error: () => { this.loading = false; }
      });
    }
  }

  addToCart() {
    if (this.product) this.cart.addToCart(this.product, 1);
  }
}
