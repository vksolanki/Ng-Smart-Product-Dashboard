import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductStateService {

  private selectedProductSubject =
    new BehaviorSubject<Product | null>(null);

  selectedProduct$: Observable<Product | null> =
    this.selectedProductSubject.asObservable();

  selectProduct(product: Product): void {
    this.selectedProductSubject.next(product);
  }

  clearSelection(): void {
    this.selectedProductSubject.next(null);
  }
}
