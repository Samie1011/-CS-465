
import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { Trip } from '../data/trips';

@Service()
export class TripData {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:3000/api/trips';

  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiUrl);
  }
  
  addTrip(trip: Trip): Observable<Trip> {
  return this.http.post<Trip>(this.apiUrl, trip);
}

updateTrip(trip: Trip): Observable<Trip> {
  return this.http.put<Trip>(
    `${this.apiUrl}/${trip.code}`,
    trip
  );
}

}
