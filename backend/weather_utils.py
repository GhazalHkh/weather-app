def get_weather_description(code):
    weather_conditions = {
        0: "☀️ Sunny Day",
        1: "🌤️ Mainly Clear",
        2: "⛅ Partly Cloudy",
        3: "☁️ Cloudy",
        45: "🌫️ Foggy",
        48: "🌫️ Depositing Rime Fog",
        51: "🌦️ Light Drizzle",
        53: "🌦️ Moderate Drizzle",
        55: "🌧️ Dense Drizzle",
        56: "🌧️ Freezing Drizzle",
        57: "🌧️ Heavy Freezing Drizzle",
        61: "🌧️ Light Rain",
        63: "🌧️ Moderate Rain",
        65: "⛈️ Heavy Rain",
        66: "🌧️ Freezing Rain",
        67: "🌧️ Heavy Freezing Rain",
        71: "🌨️ Light Snow",
        73: "❄️ Moderate Snow",
        75: "❄️ Heavy Snow",
        77: "🌨️ Snow Grains",
        80: "🌦️ Light Rain Showers",
        81: "🌧️ Moderate Rain Showers",
        82: "⛈️ Violent Rain Showers",
        85: "🌨️ Light Snow Showers",
        86: "❄️ Heavy Snow Showers",
        95: "⛈️ Thunderstorm",
        96: "⛈️ Thunderstorm with Hail",
        99: "🌩️ Heavy Thunderstorm with Hail"
    }

    return weather_conditions.get(code, "❔ Unknown")