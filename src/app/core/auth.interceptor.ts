import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

//   intercept(req: HttpRequest<any>, next: HttpHandler) {

//     const token = localStorage.getItem('token');
  
//     // 👇 auth endpoints skip karo
//     if (
//       token &&
//       !req.url.includes('/login') &&
//       !req.url.includes('/register')
//     ) {
//       req = req.clone({
//         setHeaders: {
//           Authorization: `Bearer ${token}`
//         }
//       });
//     }
  
//     return next.handle(req);
//   }

// }  
intercept(req: HttpRequest<any>, next: HttpHandler) {

  // 🔥 LOGIN & REGISTER KO COMPLETELY BYPASS KARO
  if (
    req.url.includes('/api/auth/login') ||
    req.url.includes('/api/auth/register')
  ) {
    return next.handle(req);
  }

  const token = localStorage.getItem('token');

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next.handle(req);
}
}
