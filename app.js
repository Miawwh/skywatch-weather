const inputLocation = document.querySelector("#input-location");
const optionState = document.querySelector("#state-options");
const searchButton = document.querySelector("#searchButton");
const locationButton = document.querySelector("#btn-geo-location");
const inputLatiude = document.querySelector("#input-lat");
const inputLongitude = document.querySelector("#input-lon");
const searchCoord = document.querySelector("#btn-search-coord");
const cardWeather = document.querySelector("#weather-result");

const appid = "e6d08d02759564ef1933d755a7498380";

inputLocation.addEventListener("input", async () => {
  if (inputLocation.value.trim() === "" || inputLocation.value.length > 12)
    return;

  const keywordLocation = inputLocation.value.trim();
  const params = { q: keywordLocation, limit: 10, appid: appid };
  const queryString = new URLSearchParams(params).toString();

  try {
    const res = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?${queryString}`,
    );

    if (!res.ok) {
      throw new Error("Failed to fetch location data");
    }

    const dataResponLocation = await res.json();
    locationOption(dataResponLocation);
  } catch (error) {
    console.log("Error fetching location:", error);
  }
});

const locationOption = (dataRes) => {
  optionState.innerHTML = "";
  for (let data of dataRes) {
    const newOption = document.createElement("option");

    const dataValue = {
      name: data.name,
      state: data.state || "",
      country: data.country,
      lat: data.lat,
      lon: data.lon,
    };
    newOption.setAttribute("data-geo", JSON.stringify(dataValue));
    newOption.setAttribute(
      "value",
      `${data.name}, ${data.state ? data.state + ", " : ""}${data.country}`,
    );
    optionState.append(newOption);
  }
};

searchButton.addEventListener("click", () => {
  const keywordInput = inputLocation.value.trim();

  const datalistOptions = document.querySelectorAll("#state-options option");
  let targetOption = null;

  for (const currentOption of datalistOptions) {
    if (currentOption.value === keywordInput) {
      targetOption = currentOption;
      break;
    }
  }

  if (targetOption) {
    const geoDataString = targetOption.getAttribute("data-geo");
    const targetLocation = JSON.parse(geoDataString);

    searchWeather(targetLocation);
  }
  return;
});

const searchWeather = async (dataLocation) => {
  const params = {
    lat: dataLocation.lat,
    lon: dataLocation.lon,
    appid: appid,
    units: "metric",
  };
  const queryString = new URLSearchParams(params).toString();

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?${queryString}`,
    );
    if (!res.ok) {
      throw new Error("Failed to fetch weather data location");
    }
    const resData = await res.json();

    weatherResult(resData);
  } catch (error) {
    console.log("Failed fetch data weather", error);
  }
};

locationButton.addEventListener("click", getLocation);

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error);
  } else {
    console.log("error location");
  }
}

function success(position) {
  const dataCurerntLocation = {
    lat: position.coords.latitude,
    lon: position.coords.longitude,
  };

  searchWeather(dataCurerntLocation);
}

function error() {
  console.log("Failed to take data location");
}

searchCoord.addEventListener("click", () => {
  if (inputLatiude.value === "" && inputLongitude.value === "") {
    return;
  }
  const dataCoord = {
    lat: inputLatiude.value,
    lon: inputLongitude.value,
  };

  searchWeather(dataCoord);
});

function weatherResult(dataCurrent) {
  if (cardWeather.childElementCount > 0) {
    cardWeather.innerHTML = "";
  }

  cardWeather.classList.add(changeColorBackgroundCard(dataCurrent));

  const cardBody = document.createElement("div");
  cardBody.classList.add("card-body", "p-4");
  cardWeather.append(cardBody);

  const headerBody = document.createElement("div");
  headerBody.classList.add("text-center", "mb-4");
  cardBody.append(headerBody);

  const badgeMain = document.createElement("span");
  badgeMain.classList.add(
    "badge",
    "rounded-pill",
    "bg-light",
    "text-dark",
    "mb-3",
  );
  badgeMain.textContent = dataCurrent.weather[0].main;
  headerBody.append(badgeMain);

  const h2Header = document.createElement("h2");
  h2Header.classList.add("fw-bold", "mb-1");
  h2Header.innerText = dataCurrent.name;
  headerBody.append(h2Header);

  const headerCountry = document.createElement("p");
  headerCountry.classList.add("text-white-50", "mb-0");
  headerCountry.innerText = dataCurrent.sys.country;
  headerBody.append(headerCountry);

  const temperatureBody = document.createElement("div");
  temperatureBody.classList.add(
    "d-flex",
    "align-items-center",
    "justify-content-center",
    "gap-3",
    "mb-3",
  );
  cardBody.append(temperatureBody);

  const weatherIcon = document.createElement("img");
  weatherIcon.setAttribute(
    "src",
    `https://openweathermap.org/img/wn/${dataCurrent.weather[0].icon}.png`,
  );
  weatherIcon.setAttribute(
    "alt",
    `weather icon ${dataCurrent.weather[0].description} `,
  );
  temperatureBody.append(weatherIcon);

  const divTemperature = document.createElement("div");
  temperatureBody.append(divTemperature);

  const h1DisplayTemperature = document.createElement("h1");
  h1DisplayTemperature.classList.add("display-2", "fw-bold", "mb-0");
  h1DisplayTemperature.innerText = `${Math.floor(dataCurrent.main.temp)}°C`;
  divTemperature.append(h1DisplayTemperature);

  const paraDesc = document.createElement("p");
  paraDesc.classList.add("text-capitalize", "text-white-50", "mb-0");
  paraDesc.innerText = dataCurrent.weather[0].description;
  divTemperature.append(paraDesc);

  const sectionFeelLikes = document.createElement("div");
  sectionFeelLikes.classList.add("text-center", "mb-4");
  cardBody.append(sectionFeelLikes);

  const textFeelLikes = document.createElement("small");
  textFeelLikes.classList.add("text-white-50", "d-block");
  textFeelLikes.innerText = "Feels Like";
  sectionFeelLikes.append(textFeelLikes);

  const feelsLike = document.createElement("span");
  feelsLike.classList.add("fs-5", "fw-semibold");
  feelsLike.innerText = `${Math.floor(dataCurrent.main.feels_like)}°C`;
  sectionFeelLikes.append(feelsLike);

  const line = document.createElement("hr");
  line.classList.add("border-light");
  cardBody.append(line);

  const mainInfoBody = document.createElement("div");
  mainInfoBody.classList.add("row", "text-center", "g-3");
  cardBody.append(mainInfoBody);

  const divHumidity = document.createElement("div");
  divHumidity.classList.add("col-4");
  mainInfoBody.append(divHumidity);

  const titleHumidity = document.createElement("small");
  titleHumidity.classList.add("text-white-50", "d-block");
  titleHumidity.innerText = "Humidity";
  divHumidity.append(titleHumidity);

  const percentHumidity = document.createElement("span");
  percentHumidity.classList.add("fw-semibold");
  percentHumidity.innerText = `${dataCurrent.main.humidity}%`;
  divHumidity.append(percentHumidity);

  const divWind = document.createElement("div");
  divWind.classList.add("col-4");
  mainInfoBody.append(divWind);

  const titleWind = document.createElement("small");
  titleWind.classList.add("text-white-50", "d-block");
  titleWind.innerText = "Wind";
  divWind.append(titleWind);

  const speedWind = document.createElement("span");
  speedWind.classList.add("fw-semibold");
  speedWind.innerText = `${dataCurrent.wind.speed} m/s`;
  divWind.append(speedWind);

  const divVisibility = document.createElement("div");
  divVisibility.classList.add("col-4");
  mainInfoBody.append(divVisibility);

  const titleVisibility = document.createElement("small");
  titleVisibility.classList.add("text-white-50", "d-block");
  titleVisibility.innerText = "Visibility";
  divVisibility.append(titleVisibility);

  const maxVisibility = document.createElement("span");
  maxVisibility.classList.add("fw-semibold");
  maxVisibility.innerText = `${dataCurrent.visibility / 1000} Km`;
  divVisibility.append(maxVisibility);

  const line2 = document.createElement("hr");
  line2.classList.add("border-light");
  cardBody.append(line2);

  const secondaryInfoBody = document.createElement("div");
  secondaryInfoBody.classList.add("row", "text-center", "g-3");
  cardBody.append(secondaryInfoBody);

  const divPressure = document.createElement("div");
  divPressure.classList.add("col-4");
  secondaryInfoBody.append(divPressure);

  const titlePressure = document.createElement("small");
  titlePressure.classList.add("text-white-50", "d-block");
  titlePressure.innerText = "Pressure";
  divPressure.append(titlePressure);

  const resPressure = document.createElement("span");
  resPressure.classList.add("fw-semibold");
  resPressure.innerText = `${dataCurrent.main.pressure} hPa`;
  divPressure.append(resPressure);

  const divResClouds = document.createElement("div");
  divResClouds.classList.add("col-4");
  secondaryInfoBody.append(divResClouds);

  const titleResClouds = document.createElement("small");
  titleResClouds.classList.add("text-white-50", "d-block");
  titleResClouds.innerText = "Clouds";
  divResClouds.append(titleResClouds);

  const infoResClouds = document.createElement("span");
  infoResClouds.classList.add("fw-semibold");
  infoResClouds.innerText = `${dataCurrent.clouds.all}%`;
  divResClouds.append(infoResClouds);

  const divResGust = document.createElement("div");
  divResGust.classList.add("col-4");
  secondaryInfoBody.append(divResGust);

  const titleGust = document.createElement("small");
  titleGust.classList.add("text-white-50", "d-block");
  titleGust.innerText = "Gust";
  divResGust.append(titleGust);

  const maxResGust = document.createElement("span");
  maxResGust.classList.add("fw-semibold");
  maxResGust.innerText = `${dataCurrent.wind.gust} m/s`;
  divResGust.append(maxResGust);

  const line3 = document.createElement("hr");
  line3.classList.add("border-light");
  cardBody.append(line3);

  const timeDiv = document.createElement("div");
  timeDiv.classList.add("row", "text-center", "g-3");
  cardBody.append(timeDiv);

  const divSunrise = document.createElement("div");
  divSunrise.classList.add("col-6");
  timeDiv.append(divSunrise);

  const titleSunrise = document.createElement("small");
  titleSunrise.classList.add("text-white-50", "d-block");
  titleSunrise.innerText = "Sunrise";
  divSunrise.append(titleSunrise);

  const timSunrise = document.createElement("span");
  timSunrise.classList.add("fw-semibold");
  timSunrise.innerText = formatTime(
    dataCurrent.sys.sunrise,
    dataCurrent.timezone,
  );
  divSunrise.append(timSunrise);

  const divSunset = document.createElement("div");
  divSunset.classList.add("col-6");
  timeDiv.append(divSunset);

  const titleSunset = document.createElement("small");
  titleSunset.classList.add("text-white-50", "d-block");
  titleSunset.innerText = "Sunset";
  divSunset.append(titleSunset);

  const timeSunset = document.createElement("span");
  timeSunset.classList.add("fw-semibold");
  timeSunset.innerText = formatTime(
    dataCurrent.sys.sunset,
    dataCurrent.timezone,
  );
  divSunset.append(timeSunset);

  const line4 = document.createElement("hr");
  cardBody.append(line4);

  const divLastUpdate = document.createElement("div");
  divLastUpdate.classList.add("text-center");
  cardBody.append(divLastUpdate);

  const titleLastUpdate = document.createElement("small");
  titleLastUpdate.classList.add("text-white-50", "d-block");
  titleLastUpdate.innerText = "Last Updated";
  divLastUpdate.append(titleLastUpdate);

  const timeLastUpdate = document.createElement("span");
  timeLastUpdate.classList.add("fw-semibold");
  timeLastUpdate.innerText = formatTime(dataCurrent.dt, dataCurrent.timezone);
  divLastUpdate.append(timeLastUpdate);
}

function formatTime(unixTime, timezone) {
  const date = new Date((unixTime + timezone) * 1000);

  return date.toUTCString().slice(17, 22);
}

function changeColorBackgroundCard(dataWeather) {
  switch (dataWeather.weather[0].main) {
    case "Clear": {
      return "bg-Clear";
    }
    case "Clouds": {
      return "bg-Clouds";
    }
    case "Rain": {
      return "bg-Rain";
    }
    case "Drizzle": {
      return "bg-Drizzle";
    }
    case "Thunderstorm": {
      return "bg-Thunderstorm";
    }
    case "Snow": {
      return "bg-Snow";
    }
    case "Mist": {
      return "bg-Mist";
    }
    case "Fog": {
      return "bg-Fog";
    }
    case "Haze": {
      return "bg-Haze";
    }
    case "Smoke": {
      return "bg-Smoke";
    }
    case "Dust": {
      return "bg-Dust";
    }
    case "Sand": {
      return "bg-Sand";
    }
    case "Ash": {
      return "bg-Ash";
    }
    case "Squall": {
      return "bg-Squall";
    }
    case "Tornado": {
      return "bg-Tornado";
    }
    default: {
      return "bg-Default";
    }
  }
}
