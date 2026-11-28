
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {

  username = signal('Admin');

  activePage = signal('dashboard');

  stats = signal([
    { title: 'Total Users', value: 0, icon: '👥', color: 'purple' },
    { title: 'Total Clubs', value: 0, icon: '🏛️', color: 'pink' },
    { title: 'Total Events', value: 0, icon: '📅', color: 'blue' },
  ]);

  menuItems = [
    { name: 'Dashboard', icon: '📊', page: 'dashboard' },
    { name: 'Users', icon: '👥', page: 'users' },
    { name: 'Clubs', icon: '🏛️', page: 'clubs' },
    { name: 'Events', icon: '📅', page: 'events' },
  ];

  constructor(
    private router: Router,
    private auth: Auth,
    private http: HttpClient
  ) {}

  ngOnInit(): void {

    const user = sessionStorage.getItem('user');

    if (user) {
      const parsedUser = JSON.parse(user);
      this.username.set(parsedUser.username || 'Admin');
    }

    this.loadStats();
  }

  loadStats(): void {

    this.http.get<any>('http://localhost:3000/api/admin/stats')
      .subscribe({

        next: (data) => {

          this.stats.set([
            {
              title: 'Total Users',
              value: data.totalUsers,
              icon: '👥',
              color: 'purple'
            },
            {
              title: 'Total Clubs',
              value: data.totalClubs,
              icon: '🏛️',
              color: 'pink'
            },
            {
              title: 'Total Events',
              value: data.totalEvents,
              icon: '📅',
              color: 'blue'
            }
          ]);

        },

        error: (error) => {
          console.error('Error loading dashboard stats:', error);
        }

      });
  }

  changePage(page: string): void {
    this.activePage.set(page);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
