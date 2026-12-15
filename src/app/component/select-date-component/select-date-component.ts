import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService } from '../../service/ReservationService/reservation-service';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-select-date-component',
  styleUrl: './select-date-component.css',
  templateUrl: './select-date-component.html',
})
export class SelectDateComponent {
  private router: Router;
  private service: ReservationService;

  constructor(router: Router, service: ReservationService) {
    this.router = router;
    this.service = service;

    if(service.restaurant == null) {
      router.navigate(['']);
    } else if(service.name == null || service.email == null) {
      router.navigate(['userdetails']);
    }
  }

  reserve(form: NgForm) {
    if(form.value.day != "" && form.value.person > 0) {
      this.service.day = form.value.day;
      this.service.person = form.value.person;
      this.router.navigate(['time']);
    }
  }
}
