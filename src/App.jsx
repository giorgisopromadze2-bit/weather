import { useEffect, useState } from "react"
import Header from "./Header"
import MainCard from "./MainCard";
import HourlyCard from "./HourlyCard";
import DailyCard from "./DailyCard";
import DetailsCard from "./DetailsCard";
import FavoritesCard from "./FavoritesCard";


function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [theme, setTheme] = useState("dark");
  const [showFavorites, setShowFavorites] = useState(() => {
    return localStorage.getItem("showFavorites") === "true";
  });
   
  useEffect( () => {
    localStorage.setItem("showFavorites", showFavorites);
  }, [showFavorites]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);
  
  useEffect(() => {
    const savedCity = localStorage.getItem("city")||"New York";

    fetchWeather(savedCity);
  }, []);

  const fetchWeather = async (city) => {
    try{
      const API_KEY = "d8b8c36fc05d4c488ef93435263103";
      const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7`);
      const data = await response.json();

      if(data.error){
        alert("aseti qalaqi ar arsebobs");
        return;
      }

      setWeatherData(data);
      localStorage.setItem("city", city);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Header 
      onSearch={fetchWeather} 
      theme={theme}
      setTheme={setTheme}
      showFavorites={showFavorites}
      onToggleFavorites={() => setShowFavorites(prev => !prev)}
      />
      <div className="cards-container">
        {showFavorites && (
          <FavoritesCard weatherData={weatherData} onSearch={fetchWeather} />
        )}
        <div className="card">
          <MainCard weatherData={weatherData} />
        </div>
        <div className="card">
          <HourlyCard weatherData={weatherData} />
        </div>
        <div className="card">
          <DailyCard weatherData={weatherData} />
        </div>
        <div className="card"> 
          <DetailsCard weatherData={weatherData} />
        </div>
      </div>
    </>
  )
}

export default App;