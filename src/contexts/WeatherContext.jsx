import { createContext, useState, useContext, useEffect } from "react";
import { CityContext } from "../contexts/CityContext";
import { LanguageContext } from "../contexts/LanguageContext";

export const WeatherContext = createContext();

export default function WeatherProvider({ children }) {
  const { city, module, setModule } = useContext(CityContext);
  const { lang } = useContext(LanguageContext);
  const [ error,setError] = useState(null);
  const [weather, setWeather] = useState(() => {
    const saved = localStorage.getItem("weather");
    return saved ? JSON.parse(saved) : null ;
  });

  useEffect(() => {
    if (!city) return;

    async function getWeather() {
      try {
        const geoRes = await fetch(
          `http://api.openweathermap.org/geo/1.0/direct?q=${city}&lang=${lang}&appid=f385c681c7206dddb52e3f77fc11e1bb`
        );
        const geoData = await geoRes.json();
        const lat = geoData[0]?.lat;
        const lon = geoData[0]?.lon;
        
        if (!lat && !lon) {
          throw new Error("City not found");
        }

        const weatherRes = await fetch(
          `http://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&lang=${lang}&appid=f385c681c7206dddb52e3f77fc11e1bb&units=metric`
        );
        const weatherData = await weatherRes.json();
        setWeather(weatherData);
        setModule(false);
        localStorage.setItem("weather",JSON.stringify(weatherData));
      } catch(err) {
        console.log(err);
        setError("notValid");
        setWeather(null);
        setModule(true);
      }
    }
    getWeather();
  }, [city, lang]);


  return (
    <WeatherContext.Provider value={{ weather,error }}>
      {children}
    </WeatherContext.Provider>
  );
}
