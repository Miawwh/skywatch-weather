# 🌤️ SkyWatch Weather

A dynamic and interactive weather dashboard that gives you real-time weather details, powered by the official [OpenWeatherMap API](https://openweathermap.org/). Built with pure Vanilla JavaScript and styled beautifully with Bootstrap 5.

Instead of just searching by city name like standard weather apps, this project gives users **three different ways** to hunt down the weather!

---

## 🚀 Core Features
* **🎯 Dynamic City Suggestion:** Real-time location matching using HTML5 `<datalist>` as you type, fetched from [OpenWeatherMap's Geocoding API](https://openweathermap.org/api/geocoding-api).
* **📍 Auto-Location Detector:** One-click GPS tracking using the native browser Geolocation API.
* **🗺️ Precision Coordinate Search:** Pinpoint exact weather data by entering custom Latitude and Longitude values.
* **🎨 Ambient Dynamic UI:** The dashboard card automatically mutates its background color based on the actual weather condition (Clear, Rain, Clouds, Thunderstorm, Mist, etc.).
* **⏰ Localized Time Translation:** Converts raw Unix timestamps from the API into human-readable local Sunrise, Sunset, and Last Updated times.

---

## 🛠️ Tech Stack
* **HTML5 & CSS3** (Custom structural layouts and dynamic background classes)
* **Bootstrap 5 & Bootstrap Icons** (For the sleek, responsive interface)
* **Vanilla JavaScript** (Async/Await, Native Fetch API, Advanced DOM Manipulation)
* **Data Provider:** [OpenWeatherMap API](https://openweathermap.org/)

---

## 🧠 Behind the Scenes & What I Learned

This project was a massive playground for me to stretch my asynchronous JavaScript muscles. Here’s the cool stuff I learned and experimented with:

### 1. The "Wikipedia Approach" for UX
For the search suggest feature, I intentionally chose the `input` event over `change` to keep the UI snappy and dynamic. I actually inspected Wikipedia's search tab using DevTools to see how they handle dynamic XHR requests on type, and used a similar implementation here to ensure the suggestions load naturally without requiring the user to unfocus the input box.

### 2. State Management via DOM Data Attributes
Since I am using pure Vanilla JS without any frameworks, I had to find a clever way to bridge data between the Geocoding API and the Weather API. I solved this by stringifying JSON coordinate objects and storing them temporarily inside a custom `data-geo` HTML attribute.

### 3. Wrestling with Unix Time & Timezones
[OpenWeatherMap API](https://openweathermap.org/) sends time data in raw Unix seconds and a local timezone offset. I learned how to mathematically align these values using the JavaScript `Date` object and used string slicing (`toUTCString().slice(17, 22)`) to extract the exact time cleanly without heavy external libraries like Moment.js.

---

## 💻 How to Run This Project Locally

1. Clone this repository:
   ```bash
   git clone [https://github.com/Miawwh/skywatch-weather.git](https://github.com/Miawwh/skywatch-weather.git)
