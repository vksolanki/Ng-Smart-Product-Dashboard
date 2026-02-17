import { Component, AfterViewInit, ViewChild, ElementRef, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { fromEvent, Observable, of, Subject } from 'rxjs';
import { map, debounceTime, distinctUntilChanged, switchMap, catchError, takeUntil } from 'rxjs/operators';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchBarComponent implements AfterViewInit, OnDestroy {

  @ViewChild('searchInput') input!: ElementRef;

  products$!: Observable<Product[]>;
  
  private destroy$ = new Subject<void>();

  constructor(private productService: ProductService) {}

  ngAfterViewInit(): void {
    this.products$ = fromEvent(this.input.nativeElement, 'keyup')
      .pipe(
        map((e: any) => e.target.value),
        debounceTime(500),
        distinctUntilChanged(),
        switchMap(term =>
          this.productService.getProducts(term)
        ),
        catchError(() => of([])),
        takeUntil(this.destroy$)
      );
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
