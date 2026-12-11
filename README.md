# Openweathermap by Ivan M. - test assignment

https://openweatherivan.web.app/

Openweathermap (openweatherivan) by Ivan M. project is using openweathermap.org API to display a list of 5 European cities (you can choose the ones you prefer) as SinglePageApplication. As requested on the main screen is displayed city name, wind strength and current temperature for each of the 5 cities. By clicking on each city, a forecast temperature by hour can be viewed for the next 48hours. UI is very simple and is using Angular Material, combined with flex. Order of cities displayed can be changed by drag and drop (Material) (currently a bit buggy styling).

Components:
 - WeatherCity - displays temperature by hour for selected city
 - WeatherList - displays list of 5 (hardcoded) cities (no search, adding or removing cities available at this point)
 - - Weatheritem - just somewhat styled looks for each city from WeatherList component

No services currently in use, the task is simple, but this could reduce number of API calls.

API calls:
- Inital API call is GET bulk for 5 cities (later found out that it counts as 5 API calls), then hourly for selected city is another onecall. Check openweathermap API docs for more info. This can be further improved by just using onecall for each city. Errors are not handled at this moment (this is the first thing that will be added).

Angular router is used for handling navigation. A very simple use case, please view it in code (app-routing.module.ts.

No guards nor injectors were used in this project.

### Automatically generated  
This project uses Angular 22. Use Node.js 22.22.3 or newer on the Node 22 release line, Node.js 24.15.0 or newer on the Node 24 release line, or Node.js 26 or newer.

## Development server

Run `npm ci` to install dependencies. Create `src/environments/environment.ts` with the following configuration:

```ts
export const environment = {
  production: false,
  openWeatherMapAPIKey: '',
};
```

Set `openWeatherMapAPIKey` to your OpenWeather key for live requests. Run `npm start` and open `http://localhost:4200/`. The app reloads when source files change.

## Build

Run `npm run build` to build the project into `dist/openweathermap`. For a production build, create `src/environments/environment.prod.ts` with the same fields and set `production` to `true`, then run `npm run build -- --configuration production`.

## Running unit tests

Run `npm test -- --watch=false` to execute the unit tests with [Vitest](https://vitest.dev/). Run `npm run lint` to check the TypeScript source.

## Running end-to-end tests

Run `npx playwright install chromium` once, then run `npm run e2e`. The browser test uses mocked OpenWeather responses, so it can run with an empty API key.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI README](https://github.com/angular/angular-cli/blob/master/README.md).
