
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AdminDashboard } from './admin-dashboard';
import { Auth } from '../../services/auth';

describe('AdminDashboard', () => {
  let component: AdminDashboard;
  let fixture: ComponentFixture<AdminDashboard>;

  let logoutCalled = false;
  let navigateCalled = false;
  let navigationPath: any;

  const routerMock = {
    navigate: (path: any) => {
      navigateCalled = true;
      navigationPath = path;
      return Promise.resolve(true);
    }
  };

  const authMock = {
    logout: () => {
      logoutCalled = true;
    }
  };

  beforeEach(async () => {
    logoutCalled = false;
    navigateCalled = false;
    navigationPath = null;

    await TestBed.configureTestingModule({
      imports: [AdminDashboard],
      providers: [
        { provide: Router, useValue: routerMock },
        { provide: Auth, useValue: authMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have dashboard as default page', () => {
    expect(component.activePage).toBe('dashboard');
  });

  it('should change page', () => {
    component.changePage('users');
    expect(component.activePage).toBe('users');
  });

  it('should have 4 statistics', () => {
    expect(component.stats.length).toBe(4);
  });

  it('should have 5 menu items', () => {
    expect(component.menuItems.length).toBe(5);
  });

  it('should logout and navigate to login', () => {
    component.logout();

    expect(logoutCalled).toBe(true);
    expect(navigateCalled).toBe(true);
    expect(navigationPath).toEqual(['/login']);
  });
});
