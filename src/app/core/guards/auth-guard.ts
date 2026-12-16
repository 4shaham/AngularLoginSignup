import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route:any, state) => {
  const router = inject(Router);
  const isLoggedIn = localStorage.getItem('token');


  if (isLoggedIn) {
    return true;
  }

  router.navigate(['/login']);

  return false;
};
