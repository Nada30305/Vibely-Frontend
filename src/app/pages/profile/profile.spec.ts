
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Profile } from './profile';

describe('Profile', () => {
  let component: Profile;
  let fixture: ComponentFixture<Profile>;

  beforeEach(async () => {
    sessionStorage.setItem('user', JSON.stringify({
      username: 'TestAdmin',
      email: 'test@gmail.com'
    }));

    await TestBed.configureTestingModule({
      imports: [Profile],
      providers: [
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    sessionStorage.removeItem('user');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load username', () => {
    expect(component.username).toBe('TestAdmin');
  });

  it('should load email', () => {
    expect(component.email).toBe('test@gmail.com');
  });
});
