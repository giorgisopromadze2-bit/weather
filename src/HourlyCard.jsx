const HourlyCard = ({ weatherData }) => {

    if(!weatherData) return null;

    const todayHours = weatherData.forecast.forecastday[0].hour;
    const tomorrowHours = weatherData.forecast.forecastday[1].hour;
    const allHours = [...todayHours, ...tomorrowHours];

    const futureHours= allHours.filter(item => {
        const itemDate = new Date(item.time);
        const now  = new Date();
        return itemDate >= now;
    });

    const next12Hours = futureHours.slice(0, 12);

    return ( 
        <div className="hourly-container">
            <h3 className="hourly-title">HOURLY FORECAST</h3>
            <div className="hourly-scroll">
                {next12Hours.map((item, index) => (
                    <div key={index} className="hourly-item">
                        <span className="hour-text">
                            {index === 0 ? "Now" : `${new Date(item.time).getHours()}:00`}
                        </span>
                        <img src={item.condition.icon} alt="icon" className="hour-icon" />
                        <span className="hour-temp">{Math.round(item.temp_c)}°</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
 
export default HourlyCard;