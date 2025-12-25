import { useEffect, useState } from "react";
import { createContext } from "react";
import en from "../locales/en.json";
import fa from "../locales/fa.json";

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("lang") || "en";
  });

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;

    if (lang === "fa") {
      html.setAttribute("dir", "rtl");
      html.setAttribute("lang", "fa");
    } else {
      html.setAttribute("dir", "ltr");
      html.setAttribute("lang", "en");
    }
  });

  const translation = lang === "en" ? en : fa;

  return (
    <LanguageContext.Provider value={{ lang, setLang, translation }}>
      {children}
    </LanguageContext.Provider>
  );
}

//https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&lang={lang}&appid=f385c681c7206dddb52e3f77fc11e1bb

//http://api.openweathermap.org/geo/1.0/direct?q={city name}&appid=f385c681c7206dddb52e3f77fc11e1bb
