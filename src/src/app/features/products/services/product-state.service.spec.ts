import { TestBed } from '@angular/core/testing';
import { ProductStateService } from './product-state.service';
import { Product } from '../models/product.model';

describe('ProductStateService', () => {
  let service: ProductStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductStateService);
  });

  it('should emit selected product', (done) => {
    const product: Product = { id: 1, name: 'Phone', price: 100, description: 'A phone' };

    service.selectedProduct$.subscribe(value => {
      if (value) {
        expect(value).toEqual(product);
        done();
      }
    });

    service.selectProduct(product);
  });

  it('should clear selection', (done) => {
    const product: Product = { id: 1, name: 'Phone', price: 100, description: 'A phone' };
    
    service.selectProduct(product);
    service.clearSelection();

    service.selectedProduct$.subscribe(value => {
      expect(value).toBeNull();
      done();
    });
  });
});
