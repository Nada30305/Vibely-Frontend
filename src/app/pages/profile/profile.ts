
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {

  username = '';
  email = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const user = sessionStorage.getItem('user');

    if (user) {
      const userData = JSON.parse(user);

      this.username = userData.username;
      this.email = userData.email;
    } else {
      this.router.navigate(['/login']);
    }
  }

  editProfile(): void {
    console.log('Edit profile clicked');
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }
}
