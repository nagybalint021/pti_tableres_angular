import { Service } from '@angular/core';
import { Restaurant } from '../../model/Restaurant/restaurant';

@Service()
export class ReservationService {
    restaurant: Restaurant | null;
    name: string | null;
    email: string | null;
    person: number | null;
    day: Date | null;
    startTime: number | null;
    endTime: number | null;

    constructor() {
        this.restaurant = null;
        this.name = null;
        this.email = null;
        this.person = null;
        this.day = null;
        this.startTime = null;
        this.endTime = null;
    }
}
