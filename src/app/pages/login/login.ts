
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  isRegister = false;

  username = '';
  email = '';
  password = '';

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  login() {
    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = true;

    this.auth.login(this.email, this.password).subscribe({

      next: (response) => {

        console.log('LOGIN RESPONSE:', response);

        this.isLoading = false;

        if (!response.token || !response.user) {
          this.errorMessage = 'Invalid server response.';
          return;
        }

        sessionStorage.setItem('token', response.token);
        sessionStorage.setItem('user', JSON.stringify(response.user));

        if (response.user.role === 'admin') {
            this.router.navigate(['/admin-dashboard']);
        } else {
            this.router.navigate(['/home']);
        }

      },

      error: (error) => {
        this.isLoading = false;

        console.error('LOGIN ERROR:', error);

        this.errorMessage =
          error.error?.message || 'Login failed. Please try again.';
      }

    });
  }

  register() {
    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = true;

    this.auth.register(
      this.username,
      this.email,
      this.password
    ).subscribe({

      next: (response) => {
        this.isLoading = false;
        this.successMessage = response.message;

        this.username = '';
        this.email = '';
        this.password = '';
        this.isRegister = false;
      },

      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.message || 'Registration failed.';
      }

    });
  }

  showRegister() {
    this.isRegister = true;
    this.clearMessages();
  }

  showLogin() {
    this.isRegister = false;
    this.clearMessages();
  }

  clearMessages() {
    this.errorMessage = '';
    this.successMessage = '';
  }
}
