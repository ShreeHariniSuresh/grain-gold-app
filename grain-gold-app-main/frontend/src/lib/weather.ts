const LOCATION_COORDS: Record<string, { lat: number; lon: number }> = {
  // Chennai Region
  chennai: { lat: 13.0827, lon: 80.2707 },
  tambaram: { lat: 12.9352, lon: 80.1281 },
  pallavaram: { lat: 12.9689, lon: 80.1490 },
  tiruvallur: { lat: 13.1439, lon: 79.9089 },
  kanchipuram: { lat: 12.8342, lon: 79.7036 },
  chengalpattu: { lat: 12.6819, lon: 79.9779 },

  // Central TN
  trichy: { lat: 10.7905, lon: 78.7047 },
  thanjavur: { lat: 10.7870, lon: 79.1378 },
  pudukkottai: { lat: 10.3797, lon: 78.8208 },
  perambalur: { lat: 11.2333, lon: 78.8833 },
  ariyalur: { lat: 11.1385, lon: 79.0756 },
  karur: { lat: 10.9601, lon: 78.0766 },

  // Western TN
  coimbatore: { lat: 11.0081, lon: 76.9955 },
  tiruppur: { lat: 11.1085, lon: 77.3411 },
  erode: { lat: 11.3411, lon: 77.7172 },
  salem: { lat: 11.6643, lon: 78.1460 },
  namakkal: { lat: 11.2194, lon: 78.1674 },
  dharmapuri: { lat: 12.1211, lon: 78.1582 },
  krishnagiri: { lat: 12.5186, lon: 78.2137 },
  nilgiris: { lat: 11.4064, lon: 76.6932 },

  // Southern TN
  madurai: { lat: 9.9252, lon: 78.1198 },
  dindigul: { lat: 10.3673, lon: 77.9803 },
  sivagangai: { lat: 9.8470, lon: 78.4836 },
  virudhunagar: { lat: 9.5680, lon: 77.9624 },
  theni: { lat: 10.0104, lon: 77.4768 },
  ramanathapuram: { lat: 9.3639, lon: 78.8393 },

  // Tirunelveli Region
  tirunelveli: { lat: 8.7139, lon: 77.7567 },
  thoothukudi: { lat: 8.7642, lon: 78.1348 },
  kanniyakumari: { lat: 8.0883, lon: 77.5385 },
  tenkasi: { lat: 8.9600, lon: 77.3150 },

  // Delta & East
  nagapattinam: { lat: 10.7656, lon: 79.8428 },
  mayiladuthurai: { lat: 11.1018, lon: 79.6526 },
  cuddalore: { lat: 11.7480, lon: 79.7714 },
  villupuram: { lat: 12.9689, lon: 79.8941 },

  // Northern TN
  vellore: { lat: 12.9165, lon: 79.1325 },
  ranipet: { lat: 12.9270, lon: 79.3321 },
  tirupattur: { lat: 12.4953, lon: 78.5670 },
  tiruvannamalai: { lat: 12.2253, lon: 79.0747 },

  // New Districts
  kallakurichi: { lat: 11.7400, lon: 78.9594 },
};

export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
}

/**
 * Fetch weather data for a given location
 * Uses Open-Meteo API (free, no API key required)
 */
export async function getWeatherByLocation(
  location: string
): Promise<WeatherData | null> {
  try {
    const normalizedLocation = location.split(",")[0].trim().toLowerCase();
const coords = LOCATION_COORDS[normalizedLocation];

    if (!coords) {
      console.warn(`Location not found: ${location}`);
      return null;
    }

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?` +
        `latitude=${coords.lat}&longitude=${coords.lon}` +
        `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,apparent_temperature` +
        `&timezone=Asia/Kolkata`
    );

    if (!response.ok) throw new Error("Weather API error");

    const data = await response.json();
    const current = data.current;

    return {
      location,
      temperature: Math.round(current.temperature_2m),
      condition: getWeatherCondition(current.weather_code),
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m * 10) / 10,
      feelsLike: Math.round(current.apparent_temperature),
    };
  } catch (error) {
    console.error("Failed to fetch weather:", error);
    return null;
  }
}

/**
 * Convert WMO weather code to readable condition
 */
function getWeatherCondition(code: number): string {
  const weatherCodes: Record<number, string> = {
    0: "weather.clearSky",
    1: "weather.mainlyClear",
    2: "weather.partlyCloudy",
    3: "weather.overcast",
    45: "weather.foggy",
    48: "weather.foggy",
    51: "weather.lightDrizzle",
    53: "weather.drizzle",
    55: "weather.heavyDrizzle",
    61: "weather.slightRain",
    63: "weather.rain",
    65: "weather.heavyRain",
    71: "weather.slightSnow",
    73: "weather.snow",
    75: "weather.heavySnow",
    80: "weather.slightRainShowers",
    81: "weather.rainShowers",
    82: "weather.heavyRainShowers",
    85: "weather.snowShowers",
    86: "weather.heavySnowShowers",
    95: "weather.thunderstorm",
    96: "weather.thunderstormHail",
    99: "weather.thunderstormHail",
  };

  return weatherCodes[code] || "weather.unknown";
}

/**
 * Get weather icon emoji based on condition
 */
export function getWeatherEmoji(conditionKey: string): string {
  const emojiMap: Record<string, string> = {
    "weather.clearSky": "☀️",
    "weather.mainlyClear": "🌤️",
    "weather.partlyCloudy": "⛅",
    "weather.overcast": "☁️",
    "weather.foggy": "🌫️",
    "weather.lightDrizzle": "🌦️",
    "weather.drizzle": "🌦️",
    "weather.heavyDrizzle": "🌧️",
    "weather.slightRain": "🌧️",
    "weather.rain": "🌧️",
    "weather.heavyRain": "⛈️",
    "weather.slightSnow": "❄️",
    "weather.snow": "❄️",
    "weather.heavySnow": "❄️",
    "weather.slightRainShowers": "🌦️",
    "weather.rainShowers": "🌧️",
    "weather.heavyRainShowers": "⛈️",
    "weather.snowShowers": "❄️",
    "weather.heavySnowShowers": "❄️",
    "weather.thunderstorm": "⚡",
    "weather.thunderstormHail": "⛈️",
  };

  return emojiMap[conditionKey] || "🌡️";
}