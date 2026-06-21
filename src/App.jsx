import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiKey = "0c127e4445fc4209a7e192309262006";

  const getWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      setWeather(response.data);
    } catch {
      setError("City not found.");
      setWeather(null);
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <motion.div
        className="weather-box"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>Weather App</h1>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={getWeather}
          >
            Search
          </motion.button>
        </div>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        {weather && <WeatherCard weather={weather} />}
      </motion.div>
    </div>
  );
}

export default App;
