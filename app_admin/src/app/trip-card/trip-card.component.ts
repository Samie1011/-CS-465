import { Component, Input } from '@angular/core';
import { Trip } from '../data/trips';

@Component({
  imports: [],
  selector: 'app-trip-card',
  styleUrl: './trip-card.component.css',
  templateUrl: './trip-card.component.html',
})
export class TripCard {
  @Input() trip!: Trip;
}
