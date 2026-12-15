import { Routes } from '@angular/router';
import { SelectRestaurantComponent } from './component/select-restaurant-component/select-restaurant-component';
import { UserDetailsComponent } from './component/user-details-component/user-details-component';
import { SelectDateComponent } from './component/select-date-component/select-date-component';
import { SelectTimeComponent } from './component/select-time-component/select-time-component';
import { FinalizeReservationComponent } from './component/finalize-reservation-component/finalize-reservation-component';

export const routes: Routes = [
    {path: '', component: SelectRestaurantComponent},
    {path: 'userdetails', component: UserDetailsComponent},
    {path: 'date', component: SelectDateComponent},
    {path: 'time', component: SelectTimeComponent},
    {path: 'finalize', component: FinalizeReservationComponent}
];
