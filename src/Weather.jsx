import axios from "axios";
import { useState } from "react";
function Weather() {
  const [city, setCity] = useState();
  const [weather, setWeather] = useState();
  const handleCityChange = (event) => {
    setCity(event.target.value);
  };
  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${"5a13818ca8ec3b29a22b245e4fca7b8a"}`
      );
      setWeather(response);
    } catch (error) {
      console.log("Error Fetching weather data", error);
    }
  };

  const handleClick = () => {
    fetchWeather();
  };
  return (
    <div className="weather-container">
      <input
        type="text"
        placeholder="Enter City Name"
        value={city}
        onChange={handleCityChange}
      />
      <button onClick={handleClick}>Get Weather</button>
      {weather && (
        <>
          <div className="weather-info">
            <h3>{weather.data.name}</h3>
            <p>Temp: {weather.data.main.temp} °C</p>
            <p>{weather.data.weather[0].description}</p>
          </div>
        </>
      )}
    </div>
  );
}
export default Weather;
