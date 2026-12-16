
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from weather_utils import get_weather_description

app = FastAPI()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Weather API is running"}


async def search_city_latlon(name: str):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            params={
                "name": name,
                "count": 5,
                "language": "en",
                "format": "json"
            }
        )

    response.raise_for_status()
    data = response.json()
    results = data.get("results", [])

    if not results:
        raise HTTPException(
            status_code=404,
            detail="The city was not found"
        )

    return results[0]


@app.get("/weather")
async def get_weather(name: str):

    city = await search_city_latlon(name)

    latitude = city["latitude"]
    longitude = city["longitude"]

    async with httpx.AsyncClient() as client:
        response = await client.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": latitude,
                "longitude": longitude,
                "current": "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
                "hourly": "temperature_2m,precipitation_probability,wind_speed_10m",
                "forecast_hours": 24,
                "timezone": "auto"
            }
        )

    response.raise_for_status()
    weather_data = response.json()

    return {
        "city": city["name"],
        "country": city.get("country"),
        "weather": weather_data,
        "weather_status":get_weather_description(weather_data["current"]["weather_code"])
    }


