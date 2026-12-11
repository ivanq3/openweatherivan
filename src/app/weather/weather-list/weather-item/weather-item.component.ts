import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { weatherModel } from '../../weather.model';

@Component({
  imports: [MatCardModule],
  selector: 'app-weather-item',
  templateUrl: './weather-item.component.html',
  styleUrls: ['./weather-item.component.css'],
})
export class WeatherItemComponent {

  @Input({ required: true }) weatherItem!: weatherModel;

}
