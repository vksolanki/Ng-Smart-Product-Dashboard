# 📘 Document Name:

# **Smart Product Dashboard – Angular Architecture & Implementation Guide**

---

# 1️⃣ 📁 Exact Folder Structure

```
smart-product-dashboard/
│
├── src/
│   ├── app/
│   │
│   │   ├── core/
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts
│   │   │   ├── services/
│   │   │   │   └── logger.service.ts
│   │   │   └── core.module.ts
│   │   │
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   │   └── loading-spinner/
│   │   │   ├── pipes/
│   │   │   └── shared.module.ts
│   │   │
│   │   ├── features/
│   │   │   └── products/
│   │   │       ├── components/
│   │   │       │   ├── product-list/
│   │   │       │   ├── product-detail/
│   │   │       │   └── search-bar/
│   │   │       │
│   │   │       ├── services/
│   │   │       │   ├── product.service.ts
│   │   │       │   └── product-state.service.ts
│   │   │       │
│   │   │       ├── models/
│   │   │       │   └── product.model.ts
│   │   │       │
│   │   │       ├── products-routing.module.ts
│   │   │       └── products.module.ts
│   │   │
│   │   ├── dashboard/
│   │   │   ├── dashboard.component.ts
│   │   │   ├── dashboard.component.html
│   │   │   └── dashboard.component.scss
│   │   │
│   │   ├── app-routing.module.ts
│   │   ├── app.component.ts
│   │   └── app.module.ts
│   │
│   └── styles.scss
│
└── angular.json
```

---

# 2️⃣ 🧩 Step-by-Step Build Plan

---

## ✅ STEP 1 — Create Angular Project

```bash
ng new smart-product-dashboard --routing --style=scss
cd smart-product-dashboard
```

---

## ✅ STEP 2 — Create Core Module

Purpose:

* Interceptors
* Singleton services

```bash
ng g module core
ng g service core/services/logger
ng g interceptor core/interceptors/auth
```

Register interceptor in `core.module.ts`.

---

## ✅ STEP 3 — Create Shared Module

Purpose:

* Reusable components
* Common pipes

```bash
ng g module shared
ng g component shared/components/loading-spinner
```

Export spinner component.

---

## ✅ STEP 4 — Create Products Feature Module (Lazy Loaded)

```bash
ng g module features/products --route products --module app.module
```

Generate components:

```bash
ng g component features/products/components/product-list
ng g component features/products/components/product-detail
ng g component features/products/components/search-bar
ng g service features/products/services/product
ng g service features/products/services/product-state
```

---

## ✅ STEP 5 — Implement RxJS Search Flow

Inside SearchBar:

* fromEvent
* debounceTime
* distinctUntilChanged
* switchMap
* shareReplay

---

## ✅ STEP 6 — Implement ProductStateService

Use:

* BehaviorSubject
* Observable exposure via `.asObservable()`

---

## ✅ STEP 7 — Add ChangeDetectionStrategy.OnPush

Apply to:

* ProductList
* ProductDetail
* Dashboard

---

## ✅ STEP 8 — Add trackBy Optimization

In product list:

```ts
trackById(index: number, item: Product) {
  return item.id;
}
```

---

## ✅ STEP 9 — Add forkJoin in Dashboard

Combine:

* Products
* Stats

---

## ✅ STEP 10 — Memory Leak Prevention

Use:

* async pipe
* takeUntil pattern for manual subscriptions

---

## ✅ STEP 11 — Auto Refresh Feature

Use:

```ts
interval(30000)
  .pipe(
    switchMap(() => this.loadProducts()),
    takeUntil(this.destroy$)
  )
```

---

# 3️⃣ 🛠 Starter Code Blueprint

---

# 🔹 Product Model

```ts
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}
```

---

# 🔹 Product Service (HTTP Layer)

```ts
@Injectable({ providedIn: 'root' })
export class ProductService {

  constructor(private http: HttpClient) {}

  getProducts(term: string): Observable<Product[]> {
    return this.http
      .get<Product[]>(`/api/products?q=${term}`)
      .pipe(
        shareReplay(1)
      );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`/api/products/${id}`);
  }
}
```

---

# 🔹 Product State Service (State Management via RxJS)

```ts
@Injectable({ providedIn: 'root' })
export class ProductStateService {

  private selectedProductSubject =
    new BehaviorSubject<Product | null>(null);

  selectedProduct$ =
    this.selectedProductSubject.asObservable();

  selectProduct(product: Product) {
    this.selectedProductSubject.next(product);
  }
}
```

---

# 🔹 Search Component (RxJS Heavy Logic)

```ts
@Component({
  selector: 'app-search-bar',
  template: `<input #searchInput type="text" />`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchBarComponent implements AfterViewInit {

  @ViewChild('searchInput') input!: ElementRef;

  products$!: Observable<Product[]>;

  constructor(private productService: ProductService) {}

  ngAfterViewInit() {
    this.products$ = fromEvent(this.input.nativeElement, 'keyup')
      .pipe(
        map((e: any) => e.target.value),
        debounceTime(500),
        distinctUntilChanged(),
        switchMap(term =>
          this.productService.getProducts(term)
        ),
        catchError(() => of([]))
      );
  }
}
```

---

# 🔹 Product List Component

```ts
@Component({
  selector: 'app-product-list',
  template: `
    <div *ngFor="let product of products$ | async; trackBy: trackById">
      {{ product.name }} - {{ product.price }}
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductListComponent {

  @Input() products$!: Observable<Product[]>;

  trackById(index: number, item: Product) {
    return item.id;
  }
}
```

---

# 🔹 Dashboard Component (forkJoin Example)

```ts
@Component({
  selector: 'app-dashboard',
  template: `
    <div *ngIf="stats$ | async as stats">
      Total: {{ stats.total }}
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {

  stats$ = forkJoin({
    products: this.http.get('/api/products'),
    stats: this.http.get('/api/stats')
  });

  constructor(private http: HttpClient) {}
}
```

---

# 🔹 Auth Interceptor

```ts
@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler) {

    const cloned = req.clone({
      setHeaders: {
        Authorization: 'Bearer fake-token'
      }
    });

    return next.handle(cloned).pipe(
      catchError(error => {
        console.error(error);
        return throwError(() => error);
      })
    );
  }
}
```

---

# 🎯 After Completing This Project You Should Be Able To Explain

* Why switchMap over mergeMap
* Why OnPush improves performance
* How DI hierarchy works
* Why BehaviorSubject for state
* How shareReplay prevents duplicate HTTP
* How async pipe prevents memory leaks
* What happens if service provided in lazy module
* Why trackBy improves rendering

---

# 🚀 Final Outcome

This small project demonstrates:

* Real RxJS mastery
* Angular performance awareness
* Clean architecture separation
* Production-ready patterns
* Interview-level depth

---
You're absolutely right — the architecture guide is missing the **Angular testing setup and strategy**, which is critical for production readiness and interviews.

Angular’s default testing stack is:

* **Jasmine** → test framework
* **Karma** → test runner
* Angular **TestBed** → testing utilities
* RxJS marble testing (optional but powerful)

Below is the missing **complete testing section** for your document.

---

# 4️⃣ 🧪 Angular Testing Architecture (Production-Ready Setup)

---

# 📁 Add Testing Structure

Update your folder structure to reflect test coverage:

```
products/
│
├── components/
│   ├── product-list/
│   │   ├── product-list.component.ts
│   │   └── product-list.component.spec.ts
│   │
│   ├── product-detail/
│   │   └── product-detail.component.spec.ts
│   │
│   └── search-bar/
│       └── search-bar.component.spec.ts
│
├── services/
│   ├── product.service.spec.ts
│   └── product-state.service.spec.ts
│
core/
│
├── interceptors/
│   └── auth.interceptor.spec.ts
```

---

# ✅ What Should Be Tested?

### 1️⃣ Component Tests

* Rendering
* ChangeDetectionStrategy.OnPush behavior
* Input/Output bindings
* Async pipe rendering
* trackBy behavior

### 2️⃣ Service Tests

* HTTP calls
* BehaviorSubject state changes
* shareReplay caching
* Error handling

### 3️⃣ Interceptor Tests

* Header injection
* Error propagation

---

# 🧪 STEP 1 — Testing ProductService (HTTP Mocking)

Use Angular’s `HttpClientTestingModule`.

```ts
describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });

    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should fetch products', () => {
    const mockProducts = [{ id: 1, name: 'Phone', price: 100 }];

    service.getProducts('ph').subscribe(products => {
      expect(products.length).toBe(1);
      expect(products).toEqual(mockProducts);
    });

    const req = httpMock.expectOne('/api/products?q=ph');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });

  afterEach(() => {
    httpMock.verify();
  });
});
```

---

# 🧪 STEP 2 — Testing ProductStateService (BehaviorSubject)

```ts
describe('ProductStateService', () => {
  let service: ProductStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductStateService);
  });

  it('should emit selected product', (done) => {
    const product = { id: 1, name: 'Phone', price: 100 };

    service.selectedProduct$.subscribe(value => {
      if (value) {
        expect(value).toEqual(product);
        done();
      }
    });

    service.selectProduct(product);
  });
});
```

---

# 🧪 STEP 3 — Testing SearchBar (RxJS + DOM Event)

```ts
it('should debounce search input', fakeAsync(() => {
  const fixture = TestBed.createComponent(SearchBarComponent);
  const component = fixture.componentInstance;
  const input = fixture.nativeElement.querySelector('input');

  spyOn(component['productService'], 'getProducts')
    .and.returnValue(of([]));

  input.value = 'phone';
  input.dispatchEvent(new Event('keyup'));

  tick(500);

  expect(component['productService']
    .getProducts).toHaveBeenCalledWith('phone');
}));
```

---

# 🧪 STEP 4 — Testing OnPush Component

```ts
it('should render products', () => {
  const fixture = TestBed.createComponent(ProductListComponent);
  const component = fixture.componentInstance;

  component.products$ = of([
    { id: 1, name: 'Phone', price: 100 }
  ]);

  fixture.detectChanges();

  const compiled = fixture.nativeElement;
  expect(compiled.textContent).toContain('Phone');
});
```

---

# 🧪 STEP 5 — Testing AuthInterceptor

```ts
describe('AuthInterceptor', () => {
  let httpMock: HttpTestingController;
  let httpClient: HttpClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
      ]
    });

    httpMock = TestBed.inject(HttpTestingController);
    httpClient = TestBed.inject(HttpClient);
  });

  it('should add Authorization header', () => {
    httpClient.get('/api/test').subscribe();

    const req = httpMock.expectOne('/api/test');
    expect(req.request.headers.has('Authorization')).toBeTrue();
  });
});
```

---

# 🔬 Optional Advanced: Marble Testing (RxJS)

For advanced RxJS testing, you can use marble diagrams via:

* **RxJS** `TestScheduler`

Example for debounced search logic:

```ts
it('should debounce values', () => {
  const testScheduler = new TestScheduler((actual, expected) => {
    expect(actual).toEqual(expected);
  });

  testScheduler.run(({ cold, expectObservable }) => {
    const source = cold('-a--b----c|');
    const expected =     '------b----c|';

    expectObservable(
      source.pipe(debounceTime(3))
    ).toBe(expected);
  });
});
```

---

# 🎯 Testing Coverage Goal

For a production-grade project:

| Layer        | Coverage Goal     |
| ------------ | ----------------- |
| Services     | 90%+              |
| Components   | 80%+              |
| Interceptors | 100%              |
| RxJS flows   | Behavior verified |

Run coverage:

```bash
ng test --code-coverage
```

Coverage report:

```
/coverage/index.html
```

---

# 🚀 What Interviewers Expect You To Explain

* Difference between unit vs integration tests
* Why HttpTestingController instead of spying HttpClient
* fakeAsync vs async vs done()
* How to test OnPush components
* How to test Observables
* Why interceptors must be tested
* When to use marble testing

---

# 🏁 Final Architecture Now Includes

✅ Feature modules
✅ Lazy loading
✅ RxJS state
✅ Performance optimizations
✅ Interceptors
✅ Full testing strategy

---
