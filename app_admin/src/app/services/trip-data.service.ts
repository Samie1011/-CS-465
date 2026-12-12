
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { Trip } from '../data/trips';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class TripData {

  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  private readonly apiUrl = 'http://localhost:3000/api/trips';

  // GET all trips
  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiUrl);
  }

  // POST a new trip
  addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(
      this.apiUrl,
      trip,
      this.authOptions()
    );
  }

  // PUT updated trip information
  updateTrip(trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.apiUrl}/${trip.code}`,
      trip,
      this.authOptions()
    );
  }

  // Attach JWT to protected requests
  private authOptions(): { headers: HttpHeaders } {
    const token = this.auth.getToken();

    return {
      headers: new HttpHeaders(
        token ? { Authorization: `Bearer ${token}` } : {}
      )
    };
  }
}
