import { Routes } from '@angular/router';
import { WeatherCityComponent } from './weather/weather-city/weather-city.component';
import { WeatherListComponent } from './weather/weather-list/weather-list.component';

export const routes: Routes = [
  { path: 'city/:city', component: WeatherCityComponent },
  { path: '', component: WeatherListComponent },
];
