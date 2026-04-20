const MainCard = ({ weatherData }) => {

    if(!weatherData) return null;

    return ( 
        <div className="main-card">
        <p className="location">
            <img src="/location.png" alt="location" />
            {weatherData.location.name}, {weatherData.location.country}
        </p>
        <p className="date">
            {new Date().toDateString()}
        </p>
        <img 
        className="weather-icon"
        src={`https:${weatherData.current.condition.icon}`} 
        alt="weather icon" 
        />
        <h1 className="temp">
            {weatherData.current.temp_c}°
        </h1>
        <p className="condition">
            {weatherData.current.condition.text}
        </p>
        <p className="wind">
            <img src="/gps-navigation.png" alt="navigation" />
            {weatherData.current.wind_kph} km/h
        </p>
        </div>
     );
}
 
export default MainCard;