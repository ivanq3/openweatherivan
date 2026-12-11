import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { WeatherListComponent } from "./weather-list.component";


describe('Component: WeatherList', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [WeatherListComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
  });
 
  it('should create WeatherListComponent', () => {
    const fixture = TestBed.createComponent(WeatherListComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

});
