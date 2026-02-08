const images = [
  'img/1.jpg', 'img/2.jpg', 'img/3.jpg', 'img/4.jpg', 'img/5.jpg',
  'img/6.jpg', 'img/7.jpg', 'img/8.jpg', 'img/9.jpg', 'img/10.jpg'
];

let currentImageIndex = 0;
let shuffledImages = [];

// Fisher-Yates shuffle algorithm
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function setNextImage() {
    if (currentImageIndex >= shuffledImages.length) {
        const lastImage = shuffledImages[shuffledImages.length - 1];
        shuffleArray(shuffledImages);
        if (shuffledImages.length > 1 && shuffledImages[0] === lastImage) {
            [shuffledImages[0], shuffledImages[1]] = [shuffledImages[1], shuffledImages[0]];
        }
        currentImageIndex = 0;
    }
    const imageUrl = shuffledImages[currentImageIndex];
    document.body.style.backgroundImage = `url('${imageUrl}')`;
    currentImageIndex++;
}

shuffledImages = [...images];
shuffleArray(shuffledImages);
setNextImage();
setInterval(setNextImage, 5 * 60 * 1000);

const timeElement = document.getElementById('time');
const weatherElement = document.getElementById('weather');

function updateTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  timeElement.textContent = `${hours}:${minutes}`;
}

setInterval(updateTime, 1000);
updateTime();

function getWeatherIcon(weatherCode) {
    const iconMap = {
        0: 'soleado.svg', 1: 'parcial.svg', 2: 'nublado.svg', 3: 'nublado.svg',
        45: 'nublado.svg', 48: 'nublado.svg', 51: 'lluvia.svg', 53: 'lluvia.svg',
        55: 'lluvia.svg', 61: 'lluvia.svg', 63: 'lluvia.svg', 65: 'lluvia.svg',
        66: 'nieve.svg', 67: 'nieve.svg', 71: 'nieve.svg', 73: 'nieve.svg',
        75: 'nieve.svg', 77: 'nieve.svg', 80: 'lluvia.svg', 81: 'lluvia.svg',
        82: 'tormenta.svg', 85: 'nieve.svg', 86: 'nieve.svg', 95: 'tormenta.svg',
        96: 'tormenta.svg', 99: 'tormenta.svg'
    };
    return `img/icon/${iconMap[weatherCode] || 'soleado.svg'}`;
}

async function fetchWeather(lat, lon, unit) {
  const tempUnit = unit.toLowerCase();
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=${tempUnit}&timezone=auto`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    const temp = Math.round(data.current_weather.temperature);
    const weatherCode = data.current_weather.weathercode;
    const iconUrl = getWeatherIcon(weatherCode);
    const finalUnitSymbol = tempUnit === 'fahrenheit' ? '°F' : '°C';
    weatherElement.innerHTML = `<span>${temp}${finalUnitSymbol}</span><img src="${iconUrl}" alt="Weather icon">`;
  } catch (error) {
    console.error('Error fetching weather:', error);
    weatherElement.textContent = '';
  }
}

const fahrenheitCountries = ['US', 'BS', 'KY', 'LR', 'PW', 'FM', 'MH'];

async function fetchWeatherFromIp(preciseCoords = null) {
    try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        const unit = fahrenheitCountries.includes(data.country_code) ? 'fahrenheit' : 'celsius';
        
        const lat = preciseCoords ? preciseCoords.latitude : data.latitude;
        const lon = preciseCoords ? preciseCoords.longitude : data.longitude;

        fetchWeather(lat, lon, unit);
    } catch (error) {
        console.error('Error fetching location/weather by IP:', error);
        weatherElement.textContent = 'Weather unavailable';
    }
}

function initializeLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                fetchWeatherFromIp(position.coords);
            },
            () => {
                fetchWeatherFromIp();
            }
        );
    } else {
        fetchWeatherFromIp();
    }
}

initializeLocation();
setInterval(initializeLocation, 30 * 60 * 1000);