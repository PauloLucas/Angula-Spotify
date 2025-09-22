import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';

export const guardAtenticateGuard: CanMatchFn = (route, segments) => {
  const router = inject(Router);
  const token = sessionStorage.getItem('token');
  const token_expiry = sessionStorage.getItem('token_expiry');

  // Se não existir token → bloqueia
  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  const expiryTime = Number(token_expiry);

  // Se expirou → bloqueia
  if (Date.now() > expiryTime) {
    router.navigate(['/login']);
    return false;
  }

  // Caso contrário → libera
  return true;
};