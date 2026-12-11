import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { WeatherItemComponent } from './weather-item/weather-item.component';

import { weatherModel } from '../weather.model';

interface CityWeather {
  name: string;
  wind: { speed: number };
  main: { temp: number };
  coord: { lat: number; lon: number };
}

@Component({
  imports: [DragDropModule, WeatherItemComponent],
  selector: 'app-weather-list',
  templateUrl: './weather-list.component.html',
  styleUrls: ['./weather-list.component.css']
})
export class WeatherListComponent implements OnInit, OnDestroy {

  private httpSub?: Subscription;

  constructor(private http: HttpClient, private router: Router) {}

  readonly weatherList = signal<weatherModel[]>([]);

  // cities ids : 792680,787657,2867714,2643743,6359304

  getWeatherList() {
    const url = `https://api.openweathermap.org/data/2.5/group?id=792680,787657,2867714,2643743,6359304&appid=${environment.openWeatherMapAPIKey}&units=metric`;
    this.httpSub = this.http.get<{ list: CityWeather[] }>(url).subscribe(({ list }) => {
      this.weatherList.set(list.map(({ name, wind, main, coord }) => ({
        city: name,
        wind: Math.round(wind.speed).toString(),
        temp: Math.round(main.temp),
        lat: coord.lat,
        lon: coord.lon,
      })));
    });
  }

  ngOnInit() {
    this.getWeatherList();
  }
  
  onCityWeather(weatherItem: weatherModel) {
    this.router.navigate(['/','city',weatherItem.city]);
  }

  drop(event: CdkDragDrop<weatherModel[]>) {
    const items = this.weatherList().slice();
    moveItemInArray(items, event.previousIndex, event.currentIndex);
    this.weatherList.set(items);
  }
  
  ngOnDestroy() {
    this.httpSub?.unsubscribe();
  }
}
