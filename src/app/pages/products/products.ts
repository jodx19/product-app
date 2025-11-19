import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../../core/ProductsService';
import { CartService } from '../../../core/CartService';
import { Product } from '../../../model/product';
import { ProductCardComponent } from '../../components/product-card/product-card';
import { PaginationComponent } from '../../components/pagination/pagination';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, PaginationComponent],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  total = 0;
  page = 1;
  limit = 12;

  constructor(private ps: ProductsService, private cart: CartService) {}

  ngOnInit() {
    this.load();
  }

  load(page = 1) {
    this.page = page;
    this.loading = true;
    const skip = (page - 1) * this.limit;
    this.ps.getProducts(this.limit, skip).subscribe({
      next: res => {
        this.products = res.products;
        this.total = res.total;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  onAdd(product: Product) {
    this.cart.addToCart(product, 1);
  }
}
