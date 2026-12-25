# Weather lookup by city or location

A browser app built with JavaScript, jQuery and Bootstrap. Search by city or allow the browser to use your current location to see current conditions from OpenWeather. This version focuses on the search flow. The [extended version](https://github.com/Iammar2005/komplettering-modul-2) adds persistent search history.

## Run locally

1. Obtain an OpenWeather API key for the Current Weather Data API.
2. Create a file named `config.js` next to `index.html` with the following line.

   ```js
   const WEATHER_API_KEY = "YOUR_OPENWEATHER_API_KEY";
   ```

3. Serve the folder on localhost with a tool such as VS Code Live Server.
4. Open the local URL and search for Malmö. To test location search, grant the browser permission when prompted.

## Configuration

The project excludes `config.js` from Git. Keep the key local. Browser code exposes the key to visitors, so a public deployment should send requests through a server that keeps the key private.

## Things to try

- Submit an empty city name and check the validation message.
- Deny location access and use city search instead.
