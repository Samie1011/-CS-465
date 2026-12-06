
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TripData } from '../services/trip-data.service';
import type { Trip } from '../data/trips';

@Component({
  selector: 'app-add-trip',
  imports: [FormsModule],
  templateUrl: './add-trip.component.html',
  styleUrl: './add-trip.component.css'
})
export class AddTrip {
  private tripData = inject(TripData);

  @Output() tripAdded = new EventEmitter<void>();

  trip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: 'reef1.jpg',
    description: ''
  };

  message = '';

  onSubmit(): void {
    this.tripData.addTrip(this.trip).subscribe({
      next: () => {
        this.message = 'Trip added successfully!';
        this.tripAdded.emit();
      },
      error: (error) => {
        console.error('Error adding trip:', error);
        this.message = 'Unable to add trip.';
      }
    });
  }
}
