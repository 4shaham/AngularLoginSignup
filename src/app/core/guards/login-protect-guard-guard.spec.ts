import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { loginProtectGuardGuard } from './login-protect-guard-guard';

describe('loginProtectGuardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => loginProtectGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
