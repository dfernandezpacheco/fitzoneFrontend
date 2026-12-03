import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = sessionStorage.getItem('token');
  const esBackend = req.url.startsWith('http://localhost:8081/');
  const esRutaPublica =
    req.url.endsWith('/auth/login') ||
    req.url.endsWith('/auth/registro') ||
    (req.method === 'GET' && req.url.endsWith('/planes'));

  if (token && esBackend && !esRutaPublica) {
    const reqConToken = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
    return next(reqConToken);
  }

  return next(req);
};
