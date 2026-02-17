import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { of } from 'rxjs';
import { SearchBarComponent } from './search-bar.component';
import { ProductService } from '../../services/product.service';

describe('SearchBarComponent', () => {
  let component: SearchBarComponent;
  let fixture: ComponentFixture<SearchBarComponent>;
  let productService: jasmine.SpyObj<ProductService>;

  beforeEach(async () => {
    const productServiceSpy = jasmine.createSpyObj('ProductService', ['getProducts']);

    await TestBed.configureTestingModule({
      declarations: [ SearchBarComponent ],
      providers: [
        { provide: ProductService, useValue: productServiceSpy }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchBarComponent);
    component = fixture.componentInstance;
    productService = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;
  });

  it('should debounce search input', fakeAsync(() => {
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input');

    productService.getProducts.and.returnValue(of([]));

    input.value = 'phone';
    input.dispatchEvent(new Event('keyup'));

    tick(500);

    expect(productService.getProducts).toHaveBeenCalledWith('phone');
  }));
});
