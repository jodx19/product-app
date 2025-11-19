import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CartService } from '../../core/cartService';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css']
})
export class CheckoutComponent implements OnInit, OnDestroy {
  form: FormGroup;
  cart$;
  total = 0;
  showSuccess = false;
  private sub!: Subscription;

  constructor(private cartService: CartService, private fb: FormBuilder) {
    this.cart$ = this.cartService.cart$;

    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required, Validators.minLength(5)]],
      payment: ['card', Validators.required]
    });
  }

  ngOnInit() {
    this.sub = this.cart$.subscribe(items => {
      this.total = items.reduce((sum, it) => sum + it.product.price * it.qty, 0);
    });
  }

  get f() {
    return this.form.controls;
  }

  submit() {
    if (this.form.invalid) {
      alert('Please fill in all fields correctly before proceeding.');
      return;
    }

    this.showSuccess = true;
    this.cartService.clear();
    this.form.reset();
    setTimeout(() => (this.showSuccess = false), 3000);
  }

  ngOnDestroy() {
    if (this.sub) this.sub.unsubscribe();
  }
}
