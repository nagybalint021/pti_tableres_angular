export class AvailableTimeRequestDTO {
    restaurantId: number;
    day: Date;
    person: number;

    constructor(restaurantId: number, day: Date, person: number) {
        this.restaurantId = restaurantId;
        this.day = day;
        this.person = person;
    }
}
