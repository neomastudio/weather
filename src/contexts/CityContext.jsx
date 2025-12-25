import { useState } from "react";
import { createContext } from "react";

export const CityContext = createContext();

export function CityProvide({ children }) {
  const [city, setCity] = useState("");
  const [module, setModule] = useState(false);
  
  return (
    <CityContext.Provider value={{ city, setCity, module, setModule }}>
      {children}
    </CityContext.Provider>
  );
}
