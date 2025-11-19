import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../model/product';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private base = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  // جلب قائمة مع pagination اختياري
  getProducts(limit = 12, skip = 0): Observable<{ products: Product[], total: number }> {
    return this.http.get<{ products: Product[], total: number }>(
      `${this.base}?limit=${limit}&skip=${skip}`
    );
  }

  // جلب منتج واحد
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.base}/${id}`);
  }
}
