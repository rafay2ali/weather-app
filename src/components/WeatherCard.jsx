import { motion } from "framer-motion";
import {
  WiHumidity,
  WiStrongWind,
} from "react-icons/wi";

function WeatherCard({ weather }) {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <h2>{weather.name}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
      />

      <h1>{Math.round(weather.main.temp)}°C</h1>

      <p>{weather.weather[0].main}</p>

      <div className="details">
        <div>
          <WiHumidity size={40} />
          <p>{weather.main.humidity}%</p>
        </div>

        <div>
          <WiStrongWind size={40} />
          <p>{weather.wind.speed} km/h</p>
        </div>
      </div>
    </motion.div>
  );
}

export default WeatherCard;