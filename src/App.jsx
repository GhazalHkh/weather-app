
import { useEffect, useState, useCallback } from "react";
import "./App.css";
import Loading from "./components/Loading";

// Weather icon based on WMO weather codes
function getWeatherIcon(code) {
  const icons = {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    53: "🌦️",
    55: "🌧️",
    56: "🌧️",
    57: "🌧️",
    61: "🌧️",
    63: "🌧️",
    65: "⛈️",
    66: "🌧️",
    67: "🌧️",
    71: "🌨️",
    73: "❄️",
    75: "❄️",
    77: "🌨️",
    80: "🌦️",
    81: "🌧️",
    82: "⛈️",
    85: "🌨️",
    86: "❄️",
    95: "⛈️",
    96: "⛈️",
    99: "🌩️",
  };

  return icons[code] || "🌡️";
}

// Format API time into 12-hour format
function formatHour(time, index) {
  if (index === 0) return "Now";

  const hour = Number(time.split("T")[1]?.slice(0, 2));

  return `${hour % 12 || 12} ${hour >= 12 ? "PM" : "AM"}`;
}

function App() {
  const [city, setCity] = useState("Tehran");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch weather from backend
  const loadWeather = useCallback(async (cityName) => {
    if (!cityName.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/weather?name=${encodeURIComponent(cityName)}`
      );

      if (!response.ok) {
        throw new Error("Unable to find weather for this city.");
      }

      const data = await response.json();

      setWeather(data);
      setCity(cityName);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather("Tehran");
  }, [loadWeather]);

  // Search city
  const handleSearch = (event) => {
    event.preventDefault();
    loadWeather(city);
  };

  const current = weather?.weather?.current;
  const hourly = weather?.weather?.hourly;

  const today = new Date();

  const greeting =
    today.getHours() < 12
      ? "Good Morning!"
      : today.getHours() < 18
      ? "Good Afternoon!"
      : "Good Evening!";

  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="weather-app">

      {/* Header */}
      <header className="header">

        <div className="logo">
          <span className="logo-icon">☀</span>
          <h2>Weatherly</h2>
        </div>

        <form className="search-box" onSubmit={handleSearch}>
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search for a city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </form>

        <div className="header-right">
          {weather ? (
            <span className="location">
              📍{weather.city}, {weather.country}
            </span>
          ) : loading ? (
            <Loading message="Loading City..." />
          ) : null}

          <div className="profile">G</div>
        </div>

      </header>

      {/* Main Content */}
      <main className="main-content">

        <div className="page-heading">
          <div>
            <p className="subtitle">WEATHER OVERVIEW</p>
            <h1>{greeting}</h1>
            <p className="date">{formattedDate}</p>
          </div>

          <button className="unit-button">°C</button>
        </div>

        {error && (
          <p className="error-message">{error}</p>
        )}

        {/* Current Weather */}
        <section className="current-weather">

          {loading ? (
            <Loading message="Loading Weather..." />
          ) : weather && current ? (
            <>
              <div className="current-info">

                <p className="city-name">
                  {weather.city}, {weather.country}
                </p>

                <h2>
                  {Math.round(current.temperature_2m)}°
                </h2>

                <p className="weather-status">
                  {weather.weather_status}
                </p>

              </div>

              <div className="weather-illustration">
                <div className="sun">
                  {getWeatherIcon(current.weather_code)}
                </div>
              </div>

              <div className="feels-like">
                <p>Feels Like</p>

                <h3>
                  {Math.round(current.apparent_temperature)}°
                </h3>

                <span>Based on current weather conditions</span>
              </div>
            </>
          ) : null}

        </section>

        {/* Weather Details */}
        {weather && current && (
          <>
            <section className="section">

              <h2 className="section-title">
                Today's Highlights
              </h2>

              <div className="details-grid">

                <div className="detail-card">
                  <span className="detail-icon">💧</span>
                  <p>Humidity</p>
                  <h3>{current.relative_humidity_2m}%</h3>
                  <span>Current humidity</span>
                </div>

                <div className="detail-card">
                  <span className="detail-icon">💨</span>
                  <p>Wind Speed</p>
                  <h3>{current.wind_speed_10m} km/h</h3>
                  <span>Current wind speed</span>
                </div>

                <div className="detail-card">
                  <span className="detail-icon">🌧️</span>
                  <p>Rain Probability</p>
                  <h3>
                    {hourly?.precipitation_probability?.[0] ?? "--"}%
                  </h3>
                  <span>Current hourly forecast</span>
                </div>

              </div>
            </section>

            {/* Hourly Forecast */}
            <section className="section">

              <h2 className="section-title">
                Hourly Forecast
              </h2>

              <div className="hourly-grid">

                {hourly?.time?.slice(0, 6).map((time, index) => (
                  <div className="hour-card" key={time}>

                    <p>{formatHour(time, index)}</p>

                    <span>
                      {getWeatherIcon(
                        hourly.weather_code?.[index] ??
                        current.weather_code
                      )}
                    </span>

                    <h3>
                      {Math.round(hourly.temperature_2m[index])}°
                    </h3>

                  </div>
                ))}

              </div>
            </section>
          </>
        )}

      </main>
    </div>
  );
}

export default App;
