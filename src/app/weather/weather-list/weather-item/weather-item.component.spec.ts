import { WeatherItemComponent } from './weather-item.component';
import { TestBed } from '@angular/core/testing';

describe('Component: WeatherItem', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [WeatherItemComponent],
    });
  })

  it('should create the app', () => {
    const fixture = TestBed.createComponent(WeatherItemComponent);
    fixture.componentRef.setInput('weatherItem', { city: 'Belgrade', wind: '3', temp: 17 });
    fixture.detectChanges();
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
 
  it('should create', () => {
    expect(WeatherItemComponent).toBeTruthy();
  });

}); 
