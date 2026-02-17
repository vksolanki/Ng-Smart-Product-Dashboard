import { Component, OnInit, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Product } from '../../models/product.model';
import { ProductStateService } from '../../services/product-state.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductDetailComponent implements OnInit, OnDestroy {

  selectedProduct$!: Observable<Product | null>;
  
  private destroy$ = new Subject<void>();

  constructor(private productStateService: ProductStateService) {}

  ngOnInit(): void {
    this.selectedProduct$ = this.productStateService.selectedProduct$
      .pipe(takeUntil(this.destroy$));
  }

  clearSelection(): void {
    this.productStateService.clearSelection();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
