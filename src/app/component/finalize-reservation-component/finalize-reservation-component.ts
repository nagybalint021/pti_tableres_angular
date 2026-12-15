import { HttpClient } from '@angular/common/http';
import { Component, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService } from '../../service/ReservationService/reservation-service';
import { CommonModule } from '@angular/common';
import { ReserveRequestDTO } from '../../dto/ReserveRequestDTO/reserve-request-dto';
import { SimpleResponseDTO } from '../../dto/SimpleResponseDTO/simple-response-dto';

@Component({
  imports: [CommonModule],
  selector: 'app-finalize-reservation-component',
  styleUrl: './finalize-reservation-component.css',
  templateUrl: './finalize-reservation-component.html',
})
export class FinalizeReservationComponent {
  message: WritableSignal<string | null>;
  private sent: boolean;

  private http: HttpClient;
  service: ReservationService;

  constructor(http: HttpClient, router: Router, service: ReservationService) {
    this.http = http;
    this.service = service;
    this.message = signal(null);
    this.sent = false;

    if(this.service.restaurant == null || this.service.name == null || this.service.email == null || this.service.person == null || this.service.day == null || this.service.time == null) {
      router.navigate(['']);
    }
  }

  finalize() {
    if(this.sent) {
      alert("You already finalized your reservation.");
    }

    if(!this.sent && this.service.restaurant != null && this.service.name != null && this.service.email != null && this.service.person != null && this.service.day != null && this.service.time != null) {
      this.sent = true;

      this.http.post<SimpleResponseDTO>("http://localhost:8080/restaurant/reserve", new ReserveRequestDTO(this.service.restaurant.id, this.service.name, this.service.email, this.service.person, this.service.day, this.service.time)).subscribe(
        response => {
          if(response.message != "NOK") {
            this.message.set("Successful reservation.");
          } else {
            this.message.set("Error");
          }
        }
      );
    }
  }
}
