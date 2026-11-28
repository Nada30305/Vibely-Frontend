
import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClubService, Club } from '../../services/club';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  // CLUBS SIGNAL
  clubs = signal<Club[]>([]);

  // LOADING SIGNAL
  isLoading = signal(false);

  // SEARCH SIGNAL
  searchText = signal('');

  // CATEGORY SIGNAL
  selectedCategory = signal('All');

  categories = [
    'All',
    'Technology',
    'Sports',
    'Arts',
    'Science',
    'Culture',
    'Other'
  ];

  // CREATE CLUB SIGNAL
  showClubForm = signal(false);

  newClub: Club = {
    name: '',
    description: '',
    category: '',
    icon: '🎓'
  };

  // FILTERED CLUBS
  filteredClubs = computed(() => {

    const search = this.searchText().toLowerCase();
    const category = this.selectedCategory();

    return this.clubs().filter((club) => {

      const matchesSearch =
        club.name.toLowerCase().includes(search) ||
        club.description.toLowerCase().includes(search) ||
        club.category.toLowerCase().includes(search);

      const matchesCategory =
        category === 'All' ||
        club.category.toLowerCase() === category.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  });

  constructor(
    private clubService: ClubService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadClubs();
  }

  // GET CLUBS
  loadClubs(): void {

    this.isLoading.set(true);

    console.log('Loading clubs...');

    this.clubService.getClubs().subscribe({

      next: (data: Club[]) => {

        console.log('API DATA:', data);

        this.clubs.set(Array.isArray(data) ? data : []);

        console.log('CLUBS ARRAY:', this.clubs());
        console.log('CLUBS LENGTH:', this.clubs().length);

        this.isLoading.set(false);
      },

      error: (error) => {

        console.error('Error loading clubs:', error);

        this.clubs.set([]);
        this.isLoading.set(false);
      }
    });
  }

  // SEARCH
  onSearchChange(value: string): void {
    this.searchText.set(value);
  }

  // SELECT CATEGORY
  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  // SHOW CREATE FORM
  openClubForm(): void {
    this.showClubForm.set(true);
  }

  // CREATE CLUB
  createClub(): void {

    if (
      !this.newClub.name.trim() ||
      !this.newClub.description.trim() ||
      !this.newClub.category.trim()
    ) {
      alert('Please fill in all required fields.');
      return;
    }

    const club: Club = {
      name: this.newClub.name.trim(),
      description: this.newClub.description.trim(),
      category: this.newClub.category,
      icon: this.newClub.icon || '🎓'
    };

    this.clubService.createClub(club).subscribe({

      next: (response) => {

        console.log('Club created:', response);

        alert('Club created successfully!');

        this.newClub = {
          name: '',
          description: '',
          category: '',
          icon: '🎓'
        };

        this.showClubForm.set(false);

        this.loadClubs();
      },

      error: (error) => {

        console.error('Error creating club:', error);

        alert(
          error.error?.message ||
          'Unable to create club. Please try again.'
        );
      }
    });
  }

  // LOGOUT
  logout(): void {

    sessionStorage.removeItem('token');
    localStorage.removeItem('token');

    this.router.navigate(['/login']);
  }
}
