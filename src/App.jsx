import Desktop from "./components/Desktop";
import { CityProvide } from "./contexts/CityContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { MoodProvider } from "./contexts/MoodContext";
import WeatherProvider from "./contexts/WeatherContext";

function App() {
  return (
    <LanguageProvider>
      <CityProvide>
        <WeatherProvider>
          <MoodProvider>
            <Desktop />
          </MoodProvider>
        </WeatherProvider>
      </CityProvide>
    </LanguageProvider>
  );
}

export default App;
