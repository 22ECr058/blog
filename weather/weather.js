const apiKey = 'YOUR_OPENWEATHERMAP_API_KEY';  // Replace with your actual API key
const baseWeatherUrl = 'https://api.openweathermap.org/data/2.5/weather';
const baseForecastUrl = 'https://api.openweathermap.org/data/2.5/forecast';

const cityInput = document.getElementById('cityInput');
const searchButton = document.getElementById('searchButton');
const currentWeatherDiv = document.getElementById('currentWeather');
const forecastContainer = document.getElementById('forecastContainer');

searchButton.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city !== '') {
    fetchWeather(city);
    fetchForecast(city);
  } else {
    currentWeatherDiv.innerHTML = `<p style="color:red;">Please enter a city name.</p>`;
    forecastContainer.innerHTML = '';
  }
});

async function fetchWeather(city) {
  try {
    const url = `${baseWeatherUrl}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    console.log(data); // Debug: see API response
    if (response.ok) {
      displayCurrentWeather(data);
    } else {
      currentWeatherDiv.innerHTML = `<p style="color:red;">City not found or invalid API key.</p>`;
    }
  } catch (err) {
    currentWeatherDiv.innerHTML = `<p style="color:red;">Error fetching weather.</p>`;
    console.error(err);
  }
}

async function fetchForecast(city) {
  try {
    const url = `${baseForecastUrl}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    console.log(data); // Debug: see forecast response
    if (response.ok) {
      displayForecast(data);
    } else {
      forecastContainer.innerHTML = `<p style="color:red;">Forecast data not available.</p>`;
    }
  } catch (err) {
    forecastContainer.innerHTML = `<p style="color:red;">Error fetching forecast.</p>`;
    console.error(err);
  }
}

function displayCurrentWeather(data) {
  const name = data.name;
  const temp = Math.round(data.main.temp);
  const desc = data.weather[0].description;
  const humidity = data.main.humidity;
  const windSpeed = data.wind.speed;

  currentWeatherDiv.innerHTML = `
    <div class="city-name">${name}</div>
    <div class="temp">${temp}°C</div>
    <div class="desc">${desc}</div>
    <div class="details">Humidity: ${humidity}% | Wind: ${windSpeed} m/s</div>
  `;
}

function displayForecast(data) {
  const list = data.list;
  const daily = list.filter(item => item.dt_txt.includes('12:00:00')); // pick 12:00 for each day

  forecastContainer.innerHTML = ''; // Clear previous

  daily.forEach(item => {
    const date = new Date(item.dt_txt);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' }); // e.g., "Mon"
    const temp = Math.round(item.main.temp);
    const desc = item.weather[0].description;
    const iconCode = item.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="day">${dayName}</div>
      <div class="icon"><img src="${iconUrl}" alt="${desc}" /></div>
      <div class="temp">${temp}°C</div>
      <div class="desc">${desc}</div>
    `;
    forecastContainer.appendChild(card);
  });
}
