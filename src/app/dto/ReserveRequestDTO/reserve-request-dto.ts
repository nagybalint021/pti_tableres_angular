export class ReserveRequestDTO {
    restaurantId: number;
    name: string;
    email: string;
    person: number;
    day: Date;
    startTime: number;
    endTime: number;

    constructor(restaurantId: number, name: string, email: string, person: number, day: Date, startTime: number, endTime: number) {
        this.restaurantId = restaurantId;
        this.name = name;
        this.email = email;
        this.person = person;
        this.day = day;
        this.startTime = startTime;
        this.endTime = endTime;
    }
}
