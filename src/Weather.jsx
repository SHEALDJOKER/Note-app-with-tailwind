import { useState, useEffect } from "react";
import TemperatureCard from "./components/weathercard";

const weatherData = [
  { city: "London", temperature: 12, condition: "Cloudy" },
  { city: "Dubai", temperature: 35, condition: "Sunny" },
  { city: "Tokyo", temperature: 18, condition: "Rainy" },
  { city: "Paris", temperature: 15, condition: "Windy" }
];

export default function Appweather() {

  const [selectedCity, setSelectedCity] = useState("London");
  const [weather, setWeather] = useState(weatherData[0]);

  useEffect(() => {
    const selectedWeather = weatherData.find(
      (item) => item.city === selectedCity
    );
    setWeather(selectedWeather);
     }, [selectedCity]);

  return (
    <div >
      <h1> Weather Monitor</h1>
      <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
        {weatherData.map((item) => (
          <option key={item.city} value={item.city}>{item.city}</option>
        ))}
      </select>
      <TemperatureCard city={weather.city} temperature={weather.temperature} condition={weather.condition}/>
    </div>
  );
}