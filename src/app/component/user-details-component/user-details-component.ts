import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService } from '../../service/ReservationService/reservation-service';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-user-details-component',
  styleUrl: './user-details-component.css',
  templateUrl: './user-details-component.html',
})
export class UserDetailsComponent {
  private router: Router;
  private service: ReservationService;

  constructor(router: Router, service: ReservationService) {
    this.router = router;
    this.service = service;

    if(service.restaurant == null) {
      router.navigate(['']);
    }
  }

  reserve(form: NgForm) {
    if(form.value.name != "" && form.value.email != "") {
      this.service.name = form.value.name;
      this.service.email = form.value.email;
      this.router.navigate(['/date']);
    }
  }
}
