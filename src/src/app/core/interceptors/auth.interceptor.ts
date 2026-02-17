import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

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
