const apiKey = "fe1f57fd10f84af5b0f120629252810";
const searchInput = document.querySelector(".form-control");
const findBtn = document.querySelector(".btn-info");
const weatherBoxes = document.querySelectorAll(".weather-card");

let weatherData = [];

async function getWeather(city = "Cairo") {
  try {
    const url = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`;
    const response = await fetch(url);

    if (!response.ok) throw new Error("Failed to fetch weather data.");

    const data = await response.json();
    weatherData.push(data);
    displayWeather(data);
  } catch (error) {
    console.error("Error fetching weather:", error);
    weatherBoxes[0].innerHTML = `<p class="text-danger">City not found!</p>`;
  }
}

function displayWeather(data) {
  const { name } = data.location;
  const forecastDays = data.forecast.forecastday;
  const current = data.current;

  // Format today's date
  const today = new Date(forecastDays[0].date);
  const dayName = today.toLocaleDateString("en-US", { weekday: "long" });
  const dateStr = today.toLocaleDateString("en-US", { day: "numeric", month: "long" });

  // === BOX 1 - Today ===
  weatherBoxes[0].innerHTML = `
    <div class="p-3 text-white">
      <div class="d-flex justify-content-between">
        <span>${dayName}</span>
        <span>${dateStr}</span>
      </div>
      <h4 class="mt-2">${name}</h4>
      <h1 class="fw-bold display-3">${current.temp_c}°C</h1>
      <div class="d-flex align-items-center justify-content-start gap-2">
        <img src="https:${current.condition.icon}" width="45" alt="">
        <span>${current.condition.text}</span>
      </div>
      <div class="d-flex justify-content-around mt-3 small">
        <span><i class="bi bi-droplet"></i> ${current.humidity}%</span>
        <span><i class="bi bi-wind"></i> ${current.wind_kph} km/h</span>
        <span><i class="bi bi-compass"></i> ${current.wind_dir}</span>
      </div>
    </div>
  `;

  // === BOX 2 - Tomorrow ===
  const createBoxHTML = (dayData, title) => {
    const date = new Date(dayData.date);
    const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
    const icon = dayData.day.condition.icon;
    const condition = dayData.day.condition.text;
    const maxTemp = dayData.day.maxtemp_c;
    const minTemp = dayData.day.mintemp_c;

    return `
      <div class="text-center text-white">
        <h5 class="fw-bold">${title} (${dayName})</h5>
        <img src="https:${icon}" alt="icon" class="mb-2" width="80">
        <h2 class="fw-bold text-info">${maxTemp}°C</h2>
        <p class="mb-1">Min: ${minTemp}°C</p>
        <p class="mb-0">${condition}</p>
      </div>
    `;
  };

  weatherBoxes[1].innerHTML = createBoxHTML(forecastDays[1], "Tomorrow");
  weatherBoxes[2].innerHTML = createBoxHTML(forecastDays[2], "After Tomorrow");
}

findBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});

getWeather("Cairo");
