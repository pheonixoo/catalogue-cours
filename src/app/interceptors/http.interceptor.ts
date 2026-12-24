import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Requête HTTP :', req.method, req.url);

  return next(req).pipe(
    catchError((error) => {
      console.error('Erreur HTTP :', error.status, error.message);
      return throwError(() => error);
    })
  );
};