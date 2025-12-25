import { useContext } from "react";
import DarkMood from "../pages/DarkMood";
import LightMood from "../pages/LightMood";
import Navbar from "./Navbar";
import { MoodContext } from "../contexts/MoodContext";

export default function Desktop() {
  const { mood } = useContext(MoodContext);
  return (
    <>
      <Navbar />
      {mood === "light" && <LightMood />}
      {mood === "dark" && <DarkMood />}
    </>
  );
}
