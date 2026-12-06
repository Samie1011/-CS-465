
import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { TripCard } from '../trip-card/trip-card.component';
import { TripData } from '../services/trip-data.service';
import type { Trip } from '../data/trips';
import { AddTrip } from '../add-trip/add-trip.component';
import { EditTrip } from '../edit-trip/edit-trip.component';

@Component({
  imports: [TripCard, AddTrip, EditTrip],
  selector: 'app-trip-listing',
  styleUrl: './trip-listing.component.css',
  templateUrl: './trip-listing.component.html',
})
export class TripListing implements OnInit {

  trips: Trip[] = [];

selectedTrip: Trip | null = null;

startEditing(trip: Trip): void {
  this.selectedTrip = trip;
}

  private tripData = inject(TripData);
  private cdr = inject(ChangeDetectorRef);

  
ngOnInit(): void {
  this.loadTrips();
}

loadTrips(): void {
  this.tripData.getTrips().subscribe({
    next: (data) => {
      this.trips = data;
      this.cdr.markForCheck();
    },
    error: (error) => {
      console.error('Error loading trips:', error);
    }
  });
}
}
