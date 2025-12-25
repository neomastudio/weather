import { useContext } from "react";
import { LanguageContext } from "../contexts/LanguageContext";
import { MoodContext } from "../contexts/MoodContext";

export default function Navbar() {
  const { lang, setLang } = useContext(LanguageContext);
  const { mood,setMood } = useContext(MoodContext);

  return (
    <>
      <div id="nav">
        <select
        value={mood}
        onChange={(e)=>{
          setMood(e.target.value);
        }}
        >
          <option value="dark">Dark-Mood</option>
          <option value="light">Light-Mood</option>
        </select>

        <select
          value={lang}
          onChange={(e) => {
            setLang(e.target.value);
          }}
        >
          <option value="en">English</option>
          <option value="fa">فارسی</option>
        </select>
      </div>
    </>
  );
}
