import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const loginProtectGuardGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isLoggedIn = localStorage.getItem('token');
  const NoAuthPath=["login","signup"]
  const isPath=NoAuthPath.find((val:any)=>val==route.url[0].path)
  console.log(isPath,"login",route.url[0].path)
  if(isPath && isLoggedIn){
       router.navigate(['/']);
       return false;
  }
  return true;
};
