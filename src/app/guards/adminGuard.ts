import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);

  const userData = sessionStorage.getItem('user');

  if (!userData) {
    router.navigate(['/login']);
    return false;
  }

  try {
    const user = JSON.parse(userData);

    if (user.role === 'admin') {
      return true;
    }

    router.navigate(['/home']);
    return false;

  } catch {
    router.navigate(['/login']);
    return false;
  }
};