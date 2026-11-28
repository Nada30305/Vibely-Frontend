
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Club {
  id?: number;
  name: string;
  description: string;
  category: string;
  icon?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClubService {

  private apiUrl = 'http://localhost:3000/api/clubs';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token =
      sessionStorage.getItem('token') ||
      localStorage.getItem('token');

    let headers = new HttpHeaders();

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  getClubs(): Observable<Club[]> {
    return this.http.get<Club[]>(this.apiUrl, {
      headers: this.getHeaders()
    });
  }

  createClub(club: Club): Observable<any> {
    return this.http.post(this.apiUrl, club, {
      headers: this.getHeaders()
    });
  }

  updateClub(id: number, club: Club): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, club, {
      headers: this.getHeaders()
    });
  }

  deleteClub(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.getHeaders()
    });
  }
}
