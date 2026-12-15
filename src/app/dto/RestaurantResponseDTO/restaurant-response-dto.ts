import { RestaurantDTO } from "../RestaurantDTO/restaurant-dto";

export class RestaurantResponseDTO {
    restaurants: RestaurantDTO[];

    constructor(restaurants: RestaurantDTO[]) {
        this.restaurants = restaurants;
    }
}
