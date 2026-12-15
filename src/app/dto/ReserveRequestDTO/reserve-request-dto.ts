export class ReserveRequestDTO {
    restaurantId: number;
    name: string;
    email: string;
    person: number;
    day: Date;
    time: number;

    constructor(restaurantId: number, name: string, email: string, person: number, day: Date, time: number) {
        this.restaurantId = restaurantId;
        this.name = name;
        this.email = email;
        this.person = person;
        this.day = day;
        this.time = time;
    }
}
