import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { DatePipe, Location } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

const cityCoordinates: Readonly<Record<string, readonly [number, number] | undefined>> = {
  Belgrade: [44.8, 20.47],
  Nis: [43.32, 21.9],
  Munich: [48.14, 11.58],
  London: [51.51, -0.13],
  Madrid: [40.49, -3.68],
};

@Component({
  imports: [DatePipe, MatButtonModule, MatCardModule],
  selector: 'app-weather-city',
  templateUrl: './weather-city.component.html',
  styleUrls: ['./weather-city.component.css']
})
export class WeatherCityComponent implements OnInit {
  // mat-slider
  title = 'Weather Hourly'; 
  disabled = false;
  invert = false;
  thumbLabel = false;
  value = 0;
  vertical = false;

  // @Input() weatherItem : weatherModel;
  readonly cityHour = signal('');
  readonly cityHourly = signal<{ dt: number; temp: number }[]>([]);

  constructor(private _location: Location, private activatedRoute: ActivatedRoute, private http: HttpClient ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((p) => {
      const city = Object.hasOwn(cityCoordinates, p.city) ? p.city : 'Belgrade';
      this.cityHour.set(city);
      const coordinates = cityCoordinates[city];
      if (!coordinates) return;
      const [lat, lon] = coordinates;
      const url = `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&appid=${environment.openWeatherMapAPIKey}&units=metric&exclude=daily,alerts,minutely`;
      
      this.http.get<{ hourly: { dt: number; temp: number }[] }>(url)
        .pipe(
          map((resData) => {
            return resData.hourly;
          })
        )
        .subscribe((resData) => {
          this.cityHourly.set(resData.slice(0, 48).map(({ dt, temp }) => ({
            dt: dt * 1000,
            temp: Math.round(temp),
          })));
      });
    })
  }

  goHome() {
    this._location.back();
  }

}
