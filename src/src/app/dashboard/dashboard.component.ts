import { Component, OnInit, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, interval, Observable, Subject } from 'rxjs';
import { switchMap, takeUntil, catchError, startWith } from 'rxjs/operators';

interface DashboardStats {
  products: any[];
  stats: any;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent implements OnInit, OnDestroy {

  stats$!: Observable<DashboardStats>;
  
  private destroy$ = new Subject<void>();

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadDashboard();
    this.setupAutoRefresh();
  }

  private loadDashboard(): void {
    this.stats$ = forkJoin({
      products: this.http.get('/api/products').pipe(
        catchError(() => [])
      ),
      stats: this.http.get('/api/stats').pipe(
        catchError(() => ({ total: 0 }))
      )
    });
  }

  private setupAutoRefresh(): void {
    interval(30000)
      .pipe(
        startWith(0),
        switchMap(() => this.loadData()),
        takeUntil(this.destroy$)
      )
      .subscribe();
  }

  private loadData(): Observable<DashboardStats> {
    return forkJoin({
      products: this.http.get('/api/products').pipe(
        catchError(() => [])
      ),
      stats: this.http.get('/api/stats').pipe(
        catchError(() => ({ total: 0 }))
      )
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
