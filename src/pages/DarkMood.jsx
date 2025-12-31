import { useContext } from "react";
import { LanguageContext } from "../contexts/LanguageContext";
import { useState, useEffect } from "react";
import { CityContext } from "../contexts/CityContext";
import { WeatherContext } from "../contexts/WeatherContext";
import darkVideo from '../assets/darkMovie-desk.mp4';

export default function DarkMood() {
  const { translation,lang } = useContext(LanguageContext);
  const { setCity,module, setModule } = useContext(CityContext);
  const { weather,error } = useContext(WeatherContext);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (module) {
      document.documentElement.style.overflowY = "hidden";
    } else {
      document.documentElement.style.overflowY = "auto";
    }
  }, [module]);

  const clicked = () => {
    setCity(input);
  };

  return (
    <>
      <div className="section-one-da">
        <div className="video-bg">
          <video className="dgVideo" autoPlay muted playsInline>
            <source src={darkVideo} />
          </video>
        </div>
        <div className="caption-bg">
          <div className="caption-bg__header">
            <h1 className={`typing ${lang==="en" ? "ltr" : "rtl" }`}>{translation.header}</h1>
          </div>
          <div className="caption-bg__button">
            <span className="biography">{translation.title}</span>
            <a href="#card-weather" className="scroll-btn">
              <span>{translation.button}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="section-two-da">
        <div className="card-weather" id="card-weather">
          <div className="card-weather__head">
            {!weather ? (
              <div>
                <div className="loader"></div>
              </div>
            ) : (
              <section>
                <div>
                  <h2>{weather?.name}</h2>
                </div>
                <div>
                  <h2>{weather?.weather?.[0]?.description}</h2>
                </div>
                <div>
                  <img
                    src={`https://openweathermap.org/img/wn/${weather?.weather?.[0]?.icon}@2x.png`}
                    alt="weather"
                  />
                </div>
              </section>
            )}
          </div>
          <div className="card-weather__body">
            <span>
              <h4>{translation.Temperature}</h4>
              <p>{weather?.main?.temp}</p>
            </span>
            <span>
              <h4>{translation.maxTemperature}</h4>
              <p>{weather?.main?.temp_max}</p>
            </span>
            <span>
              <h4>{translation.minTemperature}</h4>
              <p>{weather?.main?.temp_min}</p>
            </span>
          </div>
          <div className="card-weather__body">
            <span>
              <h4>{translation.wind}</h4>
              <p>{weather?.wind?.speed}</p>
            </span>
            <span>
              <h4>{translation.Pressure}</h4>
              <p>{weather?.main?.pressure}</p>
            </span>
          </div>
          <div className="card-weather__body">
            <span>
              <h4>{translation.Humidity}</h4>
              <p>{weather?.main?.humidity}</p>
            </span>
          </div>
          <div className="card-weather__body">
            <span>
              <h4>{translation.Longitude}</h4>
              <p>{weather?.coord?.lon}</p>
            </span>
            <span>
              <h4>{translation.Latitude}</h4>
              <p>{weather?.coord?.lat}</p>
            </span>
          </div>
          <div
            className="card-weather__btn"
            onClick={() => setModule((prev) => !prev)}
          >
            <span>{translation.change}</span>
          </div>
        </div>
      </div>

      {module && (
        <div className="box-da">
          <div className="cart">
            <div>
              <span>{translation.city}</span>
              <span className="close-btn" onClick={() => setModule(!module)}>
                +
              </span>
            </div>
            <div>
              <input
                type="text"
                onChange={(e) => setInput(e.target.value)}
              ></input>
            </div>
            <div>
              {!weather && <p className="error-para">{translation.errorMessage?.[error]}</p>}
            </div>
            <div>
              <button className="enter-btn" onClick={() => clicked()}>
                <span>{translation.enter}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

{
  /* <div>
              <h2>{weather?.name}</h2>
            </div>
            <div>
              <h2>{weather?.weather[0]?.description}</h2>
            </div>
            <div>
              <img src={`https://openweathermap.org/img/wn/${weather?.weather[0]?.icon}@2x.png`} alt="weather"/>
            </div> */
}
