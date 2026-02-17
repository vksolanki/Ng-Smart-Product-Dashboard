import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ProductListComponent } from './product-list.component';
import { ProductStateService } from '../../services/product-state.service';
import { Product } from '../../models/product.model';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductListComponent ],
      providers: [ ProductStateService ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
  });

  it('should render products', () => {
    const mockProducts: Product[] = [
      { id: 1, name: 'Phone', price: 100, description: 'A phone' }
    ];
    
    component.products$ = of(mockProducts);

    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Phone');
  });

  it('should use trackBy', () => {
    const product: Product = { id: 1, name: 'Phone', price: 100, description: 'A phone' };
    const result = component.trackById(0, product);
    expect(result).toBe(1);
  });
});
