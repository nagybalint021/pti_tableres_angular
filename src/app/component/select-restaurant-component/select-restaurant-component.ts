import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, signal, WritableSignal } from '@angular/core';
import { RestaurantResponseDTO } from '../../dto/RestaurantResponseDTO/restaurant-response-dto';
import { Restaurant } from '../../model/Restaurant/restaurant';
import { Router } from '@angular/router';
import { ReservationService } from '../../service/ReservationService/reservation-service';

@Component({
  imports: [CommonModule],
  selector: 'app-select-restaurant-component',
  styleUrl: './select-restaurant-component.css',
  templateUrl: './select-restaurant-component.html',
})
export class SelectRestaurantComponent {
  restaurants: WritableSignal<Restaurant[] | null>;

  private http: HttpClient;
  private router: Router;
  private service: ReservationService;

  constructor(http: HttpClient, router: Router, service: ReservationService) {
    this.http = http;
    this.router = router;
    this.service = service;
    this.restaurants = signal(null);
    this.http.get<RestaurantResponseDTO>("http://localhost:8080/restaurant/all").subscribe(
      response => {
        this.restaurants.set(response.restaurants);
      }
    );
  }

  reserve(restaurant: Restaurant) {
    this.service.restaurant = restaurant;
    this.router.navigate(['/userdetails']);
  }
}
