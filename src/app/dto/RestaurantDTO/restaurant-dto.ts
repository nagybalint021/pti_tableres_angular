export class RestaurantDTO {
    id: number;
    name: string;
    capacity: number;
    open: number;
    close: number;

    constructor(id: number, name: string, capacity: number, open: number, close: number) {
        this.id = id;
        this.name = name;
        this.capacity = capacity;
        this.open = open;
        this.close = close;
    }
}
