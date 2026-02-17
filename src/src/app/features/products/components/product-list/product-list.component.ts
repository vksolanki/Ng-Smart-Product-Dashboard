import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../../models/product.model';
import { ProductStateService } from '../../services/product-state.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductListComponent {

  @Input() products$!: Observable<Product[]>;

  constructor(private productStateService: ProductStateService) {}

  trackById(index: number, item: Product): number {
    return item.id;
  }

  onProductClick(product: Product): void {
    this.productStateService.selectProduct(product);
  }
}
