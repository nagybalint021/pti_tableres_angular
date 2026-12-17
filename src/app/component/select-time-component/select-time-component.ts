import { Component, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService } from '../../service/ReservationService/reservation-service';
import { HttpClient } from '@angular/common/http';
import { AvailableTimeRequestDTO } from '../../dto/AvailableTimeRequestDTO/available-time-request-dto';
import { AvailableTimeResponseDTO } from '../../dto/AvailableTimeResponseDTO/available-time-response-dto';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  imports: [FormsModule, CommonModule],
  selector: 'app-select-time-component',
  styleUrl: './select-time-component.css',
  templateUrl: './select-time-component.html',
})
export class SelectTimeComponent {
  availableTimes: WritableSignal<number[]>;
  startTime: number;
  nextTimes: WritableSignal<number[]>;

  private router: Router;
  private service: ReservationService;

  constructor(http: HttpClient, router: Router, service: ReservationService) {
    this.router = router;
    this.service = service;

    this.availableTimes = signal([]);
    this.startTime = 0;
    this.nextTimes = signal([]);

    if(service.restaurant != null && service.day != null && service.person != null) {
      http.post<AvailableTimeResponseDTO>("http://localhost:8080/restaurant/available", new AvailableTimeRequestDTO(service.restaurant.id, service.day, service.person)).subscribe(
        response => {
          this.availableTimes.set(response.timeList);
        }
      );
    } else {
      router.navigate(['']);
    }
  }

  reserve(form: NgForm) {
    if(form.value.startTime != "" && form.value.endTime != "") {
      this.service.startTime = form.value.startTime;
      this.service.endTime = form.value.endTime;
      this.router.navigate(['finalize']);
    }
  }

  changeTime() {
    let times = [];

    for(let hour = (parseInt(this.startTime + "") + 1); hour <= (this.availableTimes()[this.availableTimes().length - 1] + 1); hour++) {
      times.push(hour);

      if(!this.availableTimes().includes(hour)) {
        break;
      }
    }

    this.nextTimes.set(times);
  }
}
