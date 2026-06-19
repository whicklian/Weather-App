const API_KEY = '5e55ad3db7d744018fa215653261303';
const BASE_URL = 'https://api.weatherapi.com/v1/current.json';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherIcon = document.querySelector('.weather-icon');
const tempEl = document.querySelector('.temp');
const cityEl = document.querySelector('.city');
const humidityEl = document.querySelector('.humidity');
const windEl = document.querySelector('.wind');
const errorEl = document.querySelector('.error');

async function fetchWeather(city) {
  if (!city) {
    setError('Please enter a city name.');
    return;
  }

  clearError();

  try {
    const response = await fetch(`${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      const message = errorData?.error?.message || `Unable to fetch weather for "${city}".`;
      throw new Error(message);
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    setError(error.message);
    console.error('Failed to fetch weather data:', error.message);
  }
}

function displayWeather(data) {
  const { location, current } = data;

  weatherIcon.src = `https:${current.condition.icon}`;
  weatherIcon.alt = current.condition.text;
  tempEl.textContent = `${current.temp_c}°C`;
  cityEl.textContent = `${location.name}, ${location.country}`;
  humidityEl.textContent = `${current.humidity}%`;
  windEl.textContent = `${current.wind_kph} km/h`;
}

function setError(message) {
  errorEl.textContent = message;
  errorEl.style.display = 'block';
}

function clearError() {
  errorEl.textContent = '';
  errorEl.style.display = 'none';
}

function searchCity() {
  const city = cityInput.value.trim();
  fetchWeather(city);
}

searchBtn.addEventListener('click', (event) => {
  event.preventDefault();
  searchCity();
});

cityInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    searchCity();
    
    document.querySelector('.weather').style.display = 'block';
  }
});

fetchWeather('Nairobi');
