# Weather App

A simple weather app built with Node.js, Express and Handlebars. Search for a country or city to view its coordinates and current temperature.

## Features

- Country and city search
- Latitude and longitude
- Current temperature in Celsius
- Loading indicator and error messages
- Responsive layout with a local sky background

## Run locally

Requires Node.js 20.6 or later.

```bash
npm install
```

Copy `.env.example` to `.env`, then enter your Mapbox access token and WeatherAPI key:

```text
MAPBOX_TOKEN=your_mapbox_token
WEATHER_API_KEY=your_weatherapi_key
```

Start the application:

```bash
npm start
```

Open http://localhost:3000 and search for a place such as `germany`, `syria` or `Cairo`.

## Structure

```text
src/app.js                 Express server and routes
src/tools/geocode.js       Location lookup
src/tools/forecastFile.js  Current temperature lookup
Temp1/views/               Handlebars views
Temp1/partials/            Shared page elements
public/                    Styles, browser JavaScript and images
```

Location data is provided by Mapbox. Current weather is provided by WeatherAPI.
