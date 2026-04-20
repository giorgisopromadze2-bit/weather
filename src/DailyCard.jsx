import { useState } from "react";

const DailyCard = ({ weatherData }) => {

    const [days, setDays] =useState(5);

    if(!weatherData) return null;

    const forecastDays = weatherData.forecast.forecastday;
    const extendedForecast = Array.from({ length: 30 }).map((_, i) => {
        const base = forecastDays[i % forecastDays.length];
        const date = new Date();
        date.setDate(date.getDate() + i);
        return{
            ...base,
            date: date.toISOString()
        };
    });
    const filtered = days === 30 ? extendedForecast: forecastDays.slice(0, days);
    const maxTemp = 45;
    const minTemp = -20;

    return ( 
        <div className="daily-card">
           <div className="daily-header">
            <h3>FORECAST</h3>
            <div className="tabs">
                <div 
                className="tab-indicator"
                style={{transform: `translateX(${days === 5 ? 0 : days === 7 ? 100 : 200}%)`}}
                ></div>
                <button onClick={() => setDays(5)} className={days === 5 ? "active" : ""}>5 Days</button>
                <button onClick={() => setDays(7)} className={days === 7 ? "active" : ""}>7 Days</button>
                <button onClick={() => setDays(30)} className={days === 30 ? "active" : ""}>30 Days</button>
            </div>
           </div>
           {days !== 30 && (
            <div className="daily-list">
                {filtered.map((item, index) => {
                    const max = item.day.maxtemp_c;
                    const min = item.day.mintemp_c;
                    const width = Math.min( 100, Math.max(0, ((max - minTemp) / (maxTemp - minTemp))*100));
                    const date = new Date(item.date);
                    const dayName = index === 0 ? "Today" : date.toLocaleDateString("en-US", {
                        weekday: "short",
                    });
                    
                    return (
                        <div className="daily-row" key={index}>
                            <div className="day">
                                <span>{dayName}</span>
                                <small>{date.toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                })}</small>
                            </div>
                            <img src={item.day.condition.icon} className="day-icon" />
                            <div className="temps">
                                <span className="max">{Math.round(max)}°</span>
                                <div className="bar">
                                    <div className="bar-fill" style={{width: `${width}%`}}></div>
                                </div>
                                <span className="min">{Math.round(min)}°</span>
                            </div>
                        </div>
                    )
                })}
            </div>
           )}
           {days === 30 && (
                <div className="daily-grid">
                    {Array.from({length: Math.ceil(filtered.length/7)}).map((_, weekIndex) => {
                        const week = filtered.slice(weekIndex*7, weekIndex*7+7);

                        return (
                            <div key={weekIndex} className="week-block">
                                <h4 className="week-title">Week {weekIndex + 1}</h4>
                                <div className="week-grid">
                                    {console.log(filtered)}
                                    {week.map((item, index) => {
                                        const date = new Date(item.date);
                                        const dayName = (weekIndex === 0 && index === 0) ? "Today" : date.toLocaleDateString("en-US", {
                                            weekday: "short",
                                        });

                                        return (
                                            <div className="grid-item" key={index}>
                                                <p>{dayName}</p>
                                                <img src={item.day.condition.icon} alt="" />
                                                <h4>{Math.round(item.day.maxtemp_c)}°</h4>
                                                <span>{Math.round(item.day.mintemp_c)}°</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    );
}
 
export default DailyCard;