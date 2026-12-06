
import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  inject
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { TripData } from '../services/trip-data.service';
import type { Trip } from '../data/trips';

@Component({
  selector: 'app-edit-trip',
  imports: [FormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTrip implements OnChanges {
  private tripData = inject(TripData);

  @Input() trip!: Trip;
  @Output() tripUpdated = new EventEmitter<void>();

  editedTrip!: Trip;
  errorMessage = '';

  ngOnChanges(): void {
    if (this.trip) {
      this.editedTrip = { ...this.trip };
      this.errorMessage = '';
    }
  }

  onSubmit(): void {
    this.tripData.updateTrip(this.editedTrip).subscribe({
      next: () => {
        this.tripUpdated.emit();
      },
      error: (error) => {
        console.error('Error updating trip:', error);
        this.errorMessage = 'Unable to update trip.';
      }
    });
  }
}
