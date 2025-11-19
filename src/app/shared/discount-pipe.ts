import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
  name: 'discount',
  standalone: true
})
export class DiscountPipe implements PipeTransform {
  transform(price: number, discountPercentage?: number): string {
    if (!discountPercentage) return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
    const after = +(price * (1 - discountPercentage / 100)).toFixed(2);
    const before = price;
    return `${new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'}).format(after)} (Before: ${new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'}).format(before)})`;
  }
}
