import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TripListing } from './trip-listing/trip-listing.component';
import { Login } from './login/login.component';
import { AuthService } from './services/auth.service';

@Component({
  imports: [RouterOutlet, TripListing, Login],
  selector: 'app-root',
  styleUrl: './app.component.css',
  templateUrl: './app.component.html',
})
export class App {
  auth = inject(AuthService); 
  protected readonly title = signal('travlr-admin');
  
}
